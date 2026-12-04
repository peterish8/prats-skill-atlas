"""Compare diagnostic counts from two identically configured analyzer runs."""

import argparse
from collections import Counter
import json
from pathlib import Path, PurePosixPath


FIELDS = ("path", "rule", "message")


def read_findings(path):
    findings = json.loads(path.read_text(encoding="utf-8-sig"))
    if not isinstance(findings, list):
        raise ValueError(f"{path}: expected an array")

    counts = Counter()
    for index, finding in enumerate(findings, 1):
        if not isinstance(finding, dict) or any(
            not isinstance(finding.get(field), str) or not finding[field].strip()
            for field in FIELDS
        ):
            raise ValueError(f"{path}: finding {index} requires path, rule and message")
        file_path = finding["path"].strip().replace("\\", "/")
        relative_path = PurePosixPath(file_path)
        if (
            relative_path.is_absolute()
            or ":" in file_path
            or ".." in relative_path.parts
            or not relative_path.parts
        ):
            raise ValueError(f"{path}: finding {index} requires a repository-relative path")
        counts[(relative_path.as_posix(), finding["rule"].strip(), finding["message"].strip())] += 1
    return counts


def rows(counts):
    return [
        {"path": path, "rule": rule, "message": message, "count": count}
        for (path, rule, message), count in sorted(counts.items())
    ]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("before", type=Path)
    parser.add_argument("after", type=Path)
    args = parser.parse_args()
    try:
        before = read_findings(args.before)
        after = read_findings(args.after)
    except (OSError, ValueError) as error:
        parser.error(str(error))

    added = after - before
    print(json.dumps({"added": rows(added), "removed": rows(before - after)}, indent=2))
    return int(bool(added))


if __name__ == "__main__":
    raise SystemExit(main())
