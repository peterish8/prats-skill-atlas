#!/usr/bin/env python3
"""Metadata-only Windows storage inventory; writes one new private JSON report, never deletes data.

Windows port of the macOS inventory helper:
  * allocated size comes from GetCompressedFileSizeW (size on disk, honours NTFS
    compression and sparse files) instead of st_blocks;
  * every reparse point (symlink, junction, mount point, OneDrive/cloud placeholder)
    is skipped and never followed;
  * hardlinks are deduplicated per root using the NTFS file index (only files whose
    link count is above one are tracked);
  * long paths are handled with the \\\\?\\ prefix.
"""

import argparse
import ctypes
from datetime import datetime, timezone
import heapq
import json
import os
from pathlib import Path
import shutil
import stat
import sys
import time

REPARSE = getattr(stat, 'FILE_ATTRIBUTE_REPARSE_POINT', 0x400)
OFFLINE = 0x1000          # FILE_ATTRIBUTE_OFFLINE
RECALL_ON_OPEN = 0x40000  # FILE_ATTRIBUTE_RECALL_ON_OPEN
RECALL_ON_DATA = 0x400000  # FILE_ATTRIBUTE_RECALL_ON_DATA_ACCESS
CLOUD_BITS = OFFLINE | RECALL_ON_OPEN | RECALL_ON_DATA
INVALID_SIZE = 0xFFFFFFFF

_get_compressed = None
if os.name == 'nt':
    _kernel = ctypes.WinDLL('kernel32', use_last_error=True)
    _get_compressed = _kernel.GetCompressedFileSizeW
    _get_compressed.argtypes = [ctypes.c_wchar_p, ctypes.POINTER(ctypes.c_ulong)]
    _get_compressed.restype = ctypes.c_ulong


def absolute(path):
    return Path(os.path.abspath(os.path.expanduser(os.path.expandvars(path))))


def long_path(path):
    """Extended-length form so paths over 260 characters can be read."""
    text = str(path)
    if os.name != 'nt' or text.startswith('\\\\?\\'):
        return text
    if text.startswith('\\\\'):
        return '\\\\?\\UNC\\' + text[2:]
    return '\\\\?\\' + text


def allocated(path, info):
    """Size on disk. Falls back to logical size when the call fails."""
    if _get_compressed is None:
        return getattr(info, 'st_blocks', 0) * 512
    high = ctypes.c_ulong(0)
    low = _get_compressed(long_path(path), ctypes.byref(high))
    if low == INVALID_SIZE and ctypes.get_last_error() != 0:
        return info.st_size
    return (high.value << 32) + low


def attrs(info):
    return getattr(info, 'st_file_attributes', 0)


def inventory(roots, max_depth, top, minimum_bytes, recent_days):
    now = time.time()
    directories, skipped, errors = [], [], []
    largest, recent = [], []
    sequence = 0

    def keep(heap, row):
        nonlocal sequence
        sequence += 1
        item = (row['allocated_bytes'], sequence, row)
        if len(heap) < top:
            heapq.heappush(heap, item)
        elif item[:2] > heap[0][:2]:
            heapq.heapreplace(heap, item)

    def walk(path, depth, seen):
        result = {'path': str(path), 'allocated_bytes': 0, 'logical_bytes': 0, 'unique_files': 0}
        try:
            with os.scandir(long_path(path)) as entries:
                for entry in entries:
                    child = path / entry.name
                    try:
                        info = entry.stat(follow_symlinks=False)
                        flags = attrs(info)
                        if flags & REPARSE or stat.S_ISLNK(info.st_mode):
                            reason = 'cloud placeholder or reparse point' if flags & CLOUD_BITS else 'reparse point (symlink, junction or mount)'
                            skipped.append({'path': str(child), 'reason': reason})
                            continue
                        if entry.is_dir(follow_symlinks=False):
                            nested = walk(child, depth + 1, seen)
                            for key in ('allocated_bytes', 'logical_bytes', 'unique_files'):
                                result[key] += nested[key]
                            continue
                        if not entry.is_file(follow_symlinks=False):
                            continue
                        # DirEntry.stat() leaves st_ino and st_nlink at zero on Windows.
                        # One real lstat tells us whether the file has other hard links.
                        full = os.lstat(long_path(child))
                        if full.st_nlink > 1:
                            identity = (full.st_dev, full.st_ino)
                            if identity in seen:
                                continue
                            seen.add(identity)
                        size = allocated(child, info)
                        result['allocated_bytes'] += size
                        result['logical_bytes'] += info.st_size
                        result['unique_files'] += 1
                        row = {'path': str(child), 'allocated_bytes': size,
                               'logical_bytes': info.st_size, 'mtime': info.st_mtime,
                               'created': getattr(info, 'st_birthtime', info.st_ctime)}
                        if flags & CLOUD_BITS:
                            row['cloud_flag'] = True
                        if info.st_size >= minimum_bytes:
                            keep(largest, row)
                            if info.st_mtime >= now - recent_days * 86400:
                                keep(recent, row)
                    except OSError as exc:
                        errors.append({'path': str(child), 'error': type(exc).__name__})
        except OSError as exc:
            errors.append({'path': str(path), 'error': type(exc).__name__})
        if depth <= max_depth:
            directories.append(result.copy())
        return result

    summaries = []
    for root in roots:
        error_start = len(errors)
        summary = walk(root, 0, set())
        summary['scan_complete'] = len(errors) == error_start
        summaries.append(summary)
    anchors = list(dict.fromkeys(Path(root.anchor) for root in roots))
    disks = []
    for anchor in anchors:
        usage = shutil.disk_usage(anchor)
        disks.append({'path': str(anchor), 'free_bytes': usage.free, 'total_bytes': usage.total})
    return {
        'captured_at': datetime.now(timezone.utc).isoformat(),
        'disk': disks[0],
        'disks': disks,
        'roots': summaries,
        'directories': sorted(directories, key=lambda row: row['allocated_bytes'], reverse=True),
        'largest_files': [item[2] for item in sorted(largest, reverse=True)],
        'recent_large_files': [item[2] for item in sorted(recent, reverse=True)],
        'skipped': skipped, 'errors': errors,
        'accounting': 'Size on disk (GetCompressedFileSizeW), deduplicated by NTFS file index for hard-linked '
                      'files within each root. Reparse points are skipped, so junction targets, mount points '
                      'and OneDrive placeholders are not counted. NTFS compression, sparse files, shadow '
                      'copies and overlapping roots can make totals differ from free-space change. '
                      'Do not sum root totals or treat them as reclaimable physical bytes.',
    }


def compare(report, previous):
    old = {row['path']: row for row in previous['roots']}
    rows = []
    for root in report['roots']:
        if root['path'] in old:
            rows.append({'path': root['path'],
                         'allocated_bytes_delta': root['allocated_bytes'] - old[root['path']]['allocated_bytes'],
                         'logical_bytes_delta': root['logical_bytes'] - old[root['path']]['logical_bytes']})
    result = {'previous_captured_at': previous['captured_at'], 'roots': rows}
    if report['disk']['path'] == previous['disk']['path']:
        result['free_bytes_delta'] = report['disk']['free_bytes'] - previous['disk']['free_bytes']
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('--root', action='append', required=True, help='Explicit directory to scan; repeat for additional roots (environment variables like %%USERPROFILE%% are expanded)')
    parser.add_argument('--output', required=True, help='New JSON file; parent must exist; existing files are never overwritten')
    parser.add_argument('--compare', help='Previous inventory JSON for growth comparison')
    parser.add_argument('--max-depth', type=int, default=3, help='Depth of directory summaries; the scan still visits all files (default: 3)')
    parser.add_argument('--top', type=int, default=50, help='Maximum files in each largest/recent list (default: 50)')
    parser.add_argument('--large-file-mib', type=float, default=100, help='Minimum logical MiB for file lists (default: 100)')
    parser.add_argument('--recent-days', type=float, default=7, help='Modification-time window for recent files (default: 7)')
    args = parser.parse_args()
    if args.top < 1 or args.max_depth < 0 or args.large_file_mib < 0 or args.recent_days < 0:
        parser.error('limits must be nonnegative and --top must be positive')
    roots = list(dict.fromkeys(absolute(value) for value in args.root))
    for root in roots:
        info = os.lstat(root) if root.exists() else None
        if info is None or not root.is_dir() or attrs(info) & REPARSE or stat.S_ISLNK(info.st_mode):
            parser.error('each root must be an existing directory, not a symlink or junction: ' + str(root))
    output = absolute(args.output)
    if os.path.lexists(output):
        parser.error('refusing to overwrite existing output: ' + str(output))
    if not output.parent.is_dir():
        parser.error('output parent must already exist: ' + str(output.parent))
    previous = None
    if args.compare:
        with open(absolute(args.compare), encoding='utf-8') as handle:
            previous = json.load(handle)
    report = inventory(roots, args.max_depth, args.top, args.large_file_mib * 1024 ** 2, args.recent_days)
    if previous is not None:
        report['comparison'] = compare(report, previous)
    descriptor = os.open(output, os.O_WRONLY | os.O_CREAT | os.O_EXCL | getattr(os, 'O_BINARY', 0), 0o600)
    with os.fdopen(descriptor, 'w', encoding='utf-8') as handle:
        json.dump(report, handle, indent=2)
        handle.write('\n')
    print(json.dumps({'output': str(output), 'free_GB': round(report['disk']['free_bytes'] / 1e9, 2),
                      'roots': len(roots), 'errors': len(report['errors']), 'skipped': len(report['skipped'])}))


if __name__ == '__main__':
    try:
        main()
    except (OSError, ValueError, KeyError) as exc:
        print('inventory failed: ' + str(exc), file=sys.stderr)
        sys.exit(1)
