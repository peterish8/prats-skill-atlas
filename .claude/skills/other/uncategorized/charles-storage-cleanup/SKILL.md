---
name: charles-storage-cleanup
description: Investigate Windows disk usage, find rarely used apps and overlooked storage, and clean authorized disposable caches, runtimes, emulators, WSL/Docker disks, build output, and development files while preserving active work. Windows port of Charles Liu's macOS storage-cleanup skill.
---

# Storage Cleanup (Windows)

Recover space from confirmed disposable artifacts, explain recent growth, and preserve active work. Measure success with free bytes on the actual drive (`C:` unless the data lives elsewhere).

## Scope and authorization

When the request authorizes removing unused files, delete confirmed disposable candidates without repeated confirmation. An inventory-only request stays read-only. Skill discovery alone grants no deletion permission. Carry forward the user's selected items, exclusions, age limits, and recent-use conditions across passes; a request to inspect more locations does not revoke a previous keep instruction.

Keep active apps, builds, Git writers, dev servers, Gradle daemons and emulators running. Do not cancel a job to turn its files into deletion candidates. Preserve source, uncommitted work, `.env` files, credentials, unique research/media, current releases, and persistent VM/container/WSL data unless their removal is explicitly authorized. A generic request to clear unused files does not supply that authorization. An old modification time, ignored Git status, or a file that is not currently locked does not establish disposability. Skip uncertain candidates and continue useful cleanup elsewhere.

Never change system settings to make room (hibernation, pagefile, System Restore size, Defender, UAC). Report them as user decisions with the space they hold.

## Choose the depth

- For a named deletion, inspect that selection and its dependencies, then complete the authorized cleanup. A whole-app uninstall includes its own services, scheduled tasks, startup entries and registry keys; cache-only cleanup does not.
- For general cleanup, unused-app reviews, "what else," or "search more extensively," use [the discovery checklist](references/discovery.md). Cover installed software, `%LOCALAPPDATA%`, `%APPDATA%`, `%PROGRAMDATA%`, hidden package stores, runtimes, developer/research output, emulators, WSL/Docker disks, media/downloads, and OS-managed storage. Do not stop at the largest project or `%TEMP%`.
- When explaining a large folder, break it into source, generated output, installed environments, Git history, and unique assets. Describe what the largest payloads actually contain and why they exist before recommending removal.

## Workflow

1. **Baseline and map the machine.** Record local time, free bytes on each fixed drive, recent cleanup receipts, mounted/mapped volumes, and active work. Store audits privately outside repositories, under `%LOCALAPPDATA%\storage-cleanup\<timestamp>\`. Start with bounded directory sizes of the profile, `C:\Program Files*`, `C:\ProgramData` and the dev roots, including hidden directories; deepen large branches with bounded probes.
2. **Cover overlooked families.** In a broad audit, work through the discovery checklist and record each family as measured, absent, excluded, or not fully inspected. Follow configured cache/SDK locations and sibling or agent workspaces. Revisit newly exposed smaller contributors after large removals. Previously deleted paths and old measurements are not new opportunities.
3. **Establish disposability and inactivity.** Identify reconstruction inputs, an obsolete duplicate, or a documented cache purpose. Distinguish the eligible subset from an entire installation or cache pool. Independently inspect relevant processes, command lines, locked files, and running devices. Refresh checks before deletion. A failed or truncated usage probe leaves use unknown. Missing app-use metadata means unknown use.
4. **Remove in measured batches.** Log exact paths, sizes, reasons, reconstruction metadata, and methods. Prefer supported SDK/device/package-manager commands (`npm cache`, `pnpm store prune`, `avdmanager`, `winget`, `dism`). For direct removal, validate the specific path with `-LiteralPath`, **never recurse through a junction or symlink** (see the reparse-point rule in [the Windows notes](references/windows.md)), and preserve nonstandard data or local patches. Do not use blanket `git clean`. Finish all eligible user-level work and prepare one reviewable exact batch before requesting UAC elevation; verify the elevated job's result rather than only the launcher's exit code.
5. **Investigate recurrence.** If free space falls again, compare observations and trace writers. Repeated abandoned Git packs warrant checking background `git add` and generated payloads. Use a backed-up, scoped machine-local exclusion only for confirmed generated material; verify tracked files and useful new reports/scripts remain visible. Do not blindly copy another project's ignore patterns.
6. **Verify and report.** Check removed paths, retained active resources, unchanged dependency lockfiles, and readable Git commits where relevant. After runtime removal, verify retained dependent environments and the default executable. After an uninstall, check the app, its selected remnants, and its own services. Report current free space, measured recovery, concurrent growth, reinstall requirements, unresolved items, and coverage gaps. Folder sizes and deletion totals are not physical recovery estimates.

For an opportunity list, give stable numbers, exact paths or selectors, measured eligible sizes, contents/purpose, use evidence, and the condition for safe removal. Separate regenerable caches, optional installed software, and data needing a user decision. Do not inflate savings with overlapping parents/children, all versions when one must remain, empty device registrations, dynamic VHDX maximum capacity, OneDrive online-only placeholders, or personal artifacts labeled as cache. If fewer than the requested number of useful verified candidates remain, report that and the uninspected areas instead of padding the list.

| Candidate | Evidence needed in addition to inactivity |
| --- | --- |
| Dependencies/builds | Known generated installation/output; retained lockfiles, build inputs, or environment metadata; no tracked/custom content lost; no junction or workspace link pointing outside the folder |
| APK/AAB/EXE/MSI installers | Obsolete or redundant artifact; retain current release/reviewer builds and any unique analysis evidence |
| Emulators (AVDs) | Known disposable QA device with no current task/data dependency; shutdown alone is insufficient |
| Git temporary packs | Git garbage classification, stable separate observations, no live writer/handle, valid history preserved |
| Model/package caches | Re-downloadable contents; preserve authentication, installed environments, active models, and persistent data |
| Rarely used apps/extensions | Product identity (registry key, winget/MSIX id), measured payload, current activity, and recorded last use or an explicit unknown; retained user data and shared components |
| Old/duplicate runtimes | Architecture, version, default selection (PATH, `py` launcher, `JAVA_HOME`), executable links, dependent environments, and embedded app runtimes; pool size is not all removable |
| Downloads/history/logs | The user's exact age and recent-use criteria, supported record timestamps where applicable, and no unique required content or live writer |

## Tools and conditional details

Use [the discovery checklist](references/discovery.md) for broad audits. Read the relevant sections of [Windows cleanup notes](references/windows.md) before app/runtime uninstalls, elevated cleanup, Git objects, emulators/SDKs, WSL/Docker disks, or compression. They also cover activity probes, NTFS accounting, and OneDrive placeholders.

The bundled helper inventories **metadata only**; it never decides what to delete or removes files. It reports size on disk (honours NTFS compression and sparse files), skips every reparse point (symlinks, junctions, mount points, OneDrive placeholders), deduplicates hardlinks per root, handles long paths, and compares earlier snapshots. Paths below assume the default personal skill location; resolve relative to this skill if installed elsewhere.

```powershell
$audit = Join-Path $env:LOCALAPPDATA ("storage-cleanup\" + (Get-Date -Format 'yyyyMMdd-HHmmss'))
New-Item -ItemType Directory -Path $audit | Out-Null
python "<this skill's folder>\scripts\inventory.py" `
  --root "C:\dev" --output "$audit\inventory.json"
```

Use `--help` for additional roots (environment variables like `%USERPROFILE%` expand), output limits, and `--compare`. `--max-depth` limits directory summaries, not traversal: scan selected roots progressively and bound expensive probes. Broad scans can take time; keep the user updated and inspect compact summaries rather than dumping inventories. A partial scan must remain labeled partial. In Git Bash, pass `C:\path` with the drive letter quoted, because MSYS rewrites some path arguments.
