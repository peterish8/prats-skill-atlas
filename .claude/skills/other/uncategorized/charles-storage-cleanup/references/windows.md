# Windows cleanup notes

Read only the sections relevant to the candidates under consideration. Commands below are inspection examples, not authorization to mutate their targets. They are PowerShell unless noted.

## Reparse points: the rule that protects your files

Junctions, symlinks, mount points and OneDrive placeholders are all reparse points. Recursive deletion that follows one can wipe the target tree. This has happened: `git worktree remove --force` followed a `node_modules` junction and emptied the main checkout, then followed npm workspace links inside it.

- List them first: `Get-ChildItem -LiteralPath <root> -Recurse -Force -Attributes ReparsePoint -ErrorAction SilentlyContinue | Select FullName, LinkType, Target`.
- Remove only the link, never its contents: `cmd /c rmdir "<junction>"` (no `/s`) for a directory junction or directory symlink, `Remove-Item -LiteralPath <file symlink>` for a file link. Then delete the real folder.
- Run that before `git worktree remove`, `Remove-Item -Recurse`, `rd /s`, `rimraf` or any IDE "delete project". Windows PowerShell 5.1 `Remove-Item -Recurse` is not safe across junctions.
- Back up untracked `.env` and local config files first; ignored files do not come back from Git.
- The bundled inventory never follows reparse points, so its totals exclude junction targets. Measure those targets as their own roots.

## Space accounting and audit records

- Start with free bytes: `Get-PSDrive -PSProvider FileSystem` or `Get-Volume`. Record before and after every batch with `shutil.disk_usage` or equivalent. The system drive at 90%+ full slows Windows Update, builds and paging; treat free bytes on that drive as the success measure.
- Allocated size, logical size and free-space change are three different numbers. NTFS compression, sparse files, hardlinks (WinSxS, pnpm stores), OneDrive Files On-Demand placeholders and VSS shadow copies all break the sum. Overlapping scan roots must not be summed.
- A dynamic `.vhdx` (WSL, Docker Desktop, Hyper-V) reports its current file size, not its maximum capacity. Deleting data inside the guest does not shrink the file until it is compacted.
- Windows has no reliable per-file "last opened" date. LastAccessTime updates are disabled by default on modern Windows. Creation and modification times support attribution, not an exact ledger. Compare prior inventories and free-space readings. Concurrent jobs can consume gains during cleanup.
- Use a new private audit directory under `%LOCALAPPDATA%\storage-cleanup\`, with manifests and lockfile hashes outside Git repositories. Avoid collecting file contents, secrets, full process environments, or unredacted command lines.

## System-owned space (report, do not hand-delete)

Identify the owner before calling anything junk. These are measured and reported, and cleaned only through the supported route.

| Item | Inspect (read-only) | Supported cleanup |
| --- | --- | --- |
| Component store `C:\Windows\WinSxS` | `DISM /Online /Cleanup-Image /AnalyzeComponentStore` (elevated) | `DISM /Online /Cleanup-Image /StartComponentCleanup`. Never delete files in WinSxS by hand; most are hardlinks and sizes in Explorer are inflated. |
| Windows Update downloads `C:\Windows\SoftwareDistribution\Download` | size only | Storage Sense or Disk Cleanup. Stopping `wuauserv` to delete by hand is a system change. |
| `C:\Windows.old` | size | Disk Cleanup "Previous Windows installation(s)". Removes the rollback; user decision. |
| Installer cache `C:\Windows\Installer` | size | Never delete. MSI repair and uninstall depend on it. |
| Visual Studio installer cache `C:\ProgramData\Package Cache`, `C:\ProgramData\Microsoft\VisualStudio\Packages` | size | Visual Studio Installer settings or an uninstall. Needed for repair/modify when offline. |
| Hibernation `hiberfil.sys`, `pagefile.sys`, `swapfile.sys` | `powercfg /a`, `Get-CimInstance Win32_PageFileUsage` | System settings. Report size and the trade-off; do not change. |
| System Restore and VSS shadow copies | `vssadmin list shadowstorage` (elevated) | User decision; changes the restore capacity. |
| Crash dumps | `C:\Windows\MEMORY.DMP`, `C:\Windows\Minidump`, `%LOCALAPPDATA%\CrashDumps`, `C:\ProgramData\Microsoft\Windows\WER` | Disk Cleanup "System error memory dump files", or delete closed dumps older than the investigation window. |
| Delivery Optimization, thumbnails, DirectX shader cache | Storage Sense categories | Storage Sense or Disk Cleanup. |
| Search index `C:\ProgramData\Microsoft\Search\Data\Applications\Windows\Windows.edb` | size | Rebuild through Indexing Options is a user action. |
| Recycle Bin `C:\$Recycle.Bin` | `Get-ChildItem 'C:\$Recycle.Bin' -Force` may be denied | Emptying deletes its unique contents; needs matching scope. |

`cleanmgr /sageset:N` then `/sagerun:N` and Settings > System > Storage > Cleanup recommendations are the supported surfaces for the rest. A Defender scan of cleanup tooling is not a reason to add exclusions.

## Active-use checks

Inspect processes first: `Get-Process | Select Id, ProcessName, Path`. When needed, read arguments privately with `Get-CimInstance Win32_Process | Select ProcessId, Name, ExecutablePath, CommandLine` and filter for candidate paths and operation types; command lines can contain secrets. Include native apps, IDEs, language/build processes (`node`, `java`, `gradle`, `dotnet`, `cargo`, `git`), automation/test runners, emulators (`qemu-system-*`, `emulator`), and processes launched from candidate/cache paths. Include services (`Get-CimInstance Win32_Service | Select Name, State, PathName`) and scheduled tasks (`Get-ScheduledTask`).

Windows has no `lsof`. For open handles use one of these, with a bounded timeout:

- Sysinternals `handle64.exe -accepteula -nobanner <path-fragment>` if installed.
- A non-destructive lock test on a single file: open it with `[System.IO.File]::Open($p, 'Open', 'Read', 'None')` and dispose immediately. A sharing violation means a live writer; success means only that nothing holds it right now.
- Resource Monitor > CPU > Associated Handles for a human check.

A timeout, access denied, or failed query is not evidence of zero use. Re-query an appropriate process set. Use fresh evidence before deletion; keep live writers running and skip their data. Windows refusing to delete an open file is a backstop, not proof a file is unused. Do not stop an emulator, build, Gradle daemon, app or Git operation solely to make cleanup possible.

Distinguish use from metadata readers such as Explorer previewing a folder, the search indexer, or Defender scanning. Verify the actual reader executable and path, and record the narrow exception. Never treat every handle held by `SearchIndexer.exe`, `MsMpEng.exe` or `System` as harmless for other paths.

## Applications and complete uninstalls

- Enumerate installs from all of: registry `HKLM:\Software\Microsoft\Windows\CurrentVersion\Uninstall\*`, `HKLM:\Software\WOW6432Node\...\Uninstall\*`, `HKCU:\Software\Microsoft\Windows\CurrentVersion\Uninstall\*` (fields `DisplayName`, `DisplayVersion`, `InstallLocation`, `EstimatedSize`, `QuietUninstallString`), `winget list`, and Store/MSIX packages via `Get-AppxPackage`. Portable apps in `%LOCALAPPDATA%\Programs`, `C:\Tools`, `~\scoop\apps` and Downloads appear in none of these.
- Last-use evidence is weak. Useful signals: `Get-ItemProperty` on UserAssist (ROT13 names, run count and last-run time), Background Activity Moderator under `HKLM:\SYSTEM\CurrentControlSet\Services\bam\State\UserSettings\<SID>` (elevated), Prefetch `C:\Windows\Prefetch\*.pf` (elevated, often disabled on SSD), Jump Lists and `%APPDATA%\Microsoft\Windows\Recent`, plus process history in Task Manager's App history. Missing dates are not evidence of non-use. Install/update dates are not launch dates.
- Explain size by `InstallLocation` subfolders: bundled runtimes (Electron `resources`, Chromium Embedded, `jre`), locales, model files, caches written next to the program.
- For a full selected uninstall, inspect `%PROGRAMFILES%`, `%PROGRAMFILES(X86)%`, `%PROGRAMDATA%`, `%APPDATA%`, `%LOCALAPPDATA%`, `%LOCALAPPDATA%\Packages\<family>`, shared vendor folders, services, scheduled tasks (`Get-ScheduledTask | Where TaskPath -like '*Vendor*'`), startup entries (Run keys under HKCU/HKLM, `shell:startup`, `Get-CimInstance Win32_StartupCommand`), drivers (`pnputil /enum-drivers`), firewall rules, and context-menu shell extensions. Map each service name to its executable path. Absence of a window or tray icon does not establish a complete uninstall.
- Prefer the supported route after confirming product identity and arguments: `winget uninstall --id <id> --silent`, the vendor's `QuietUninstallString`, `Remove-AppxPackage -Package <full name>` for a per-user MSIX, or Settings > Apps. An uninstaller failure does not prove removal; log it, inspect the state, and complete only documented, authorized leftovers.
- Remove only the selected product's services and keys. Shared runtimes (Visual C++ Redistributables, .NET, WebView2, Windows App SDK) and sibling vendor products need their own dependency review. A whole vendor directory is not an exact product target.
- Registry edits are scoped to the exact selected keys, after `reg export "<key>" "<audit>\<name>.reg"`. No broad "registry cleaners".
- Preserve unique mail/notebooks, project databases, presets, licenses and account state unless their deletion is selected. Back up small settings privately when useful.
- Inspect permissions and attributes before a large removal. Protected `WindowsApps` folders and TrustedInstaller-owned paths must go through their package manager; do not `takeown` or `icacls`-grant yourself access to force it. If deletion becomes partial, record what remains and stop that item.
- Verify the main app and selected helpers are absent, own services are not registered, and retained sibling products and data still exist. Distinguish full uninstall, cache-only cleanup, and retained user data in the receipt.

## Package stores and runtime retirement

1. Inventory versions, architecture, current defaults, version-manager aliases, command shims, global tools and project requirements. Include embedded app runtimes. The newest version is not necessarily the current one: an older Node executable can host live MCP workers or be the default on PATH.
2. Resolve dependents before removing a runtime. For Python, check `py -0p`, registered and unregistered environments, `pyvenv.cfg`, `Scripts\*.exe` launchers (which embed the interpreter path), script shebangs, `.pth`/editable links, and native-library dependencies; uv-managed interpreters live under `%APPDATA%\uv\python` and are referenced by venvs. For Java, inspect `JAVA_HOME`, `Program Files\Java`, `Eclipse Adoptium`, Microsoft OpenJDK, and project toolchain config; preserve Android Studio's embedded JBR when required. For Node, check nvm-windows (`%APPDATA%\nvm`), fnm, Volta (`%LOCALAPPDATA%\Volta`) and the global `%APPDATA%\npm` tools bound to a version.
3. Treat a cache as its own selection. Ask the tool where it is: `npm config get cache`, `pnpm store path`, `yarn cache dir`, `uv cache dir`, `pip cache dir`, `go env GOCACHE GOMODCACHE`, `dotnet nuget locals all --list`. Use native prune commands and dry-runs where supported. Preserve global tool installations and package authentication (`.npmrc`, `.nuget\NuGet.Config`, `.cargo\credentials`). Hardlinked installed files (pnpm, uv) survive removal of the cache name, and links into a removed store can break environments.
4. If a compatible retained interpreter can safely support an environment during an authorized runtime retirement, save its configuration and package inventory (`pip freeze`) before rebinding it. Confirm architecture and ABI compatibility and representative native imports. Otherwise keep the runtime and report the dependency. Do not silently rebuild or discard the environment.
5. Remove only the selected installation and its exact obsolete PATH, shim and registry registrations. Do not remove an entire version pool when a version must remain. Verify the default executable (`where.exe node`, `py -0p`) and retained environments after removal; report reinstall requirements.

## Elevated (UAC) batches and reliable completion

Complete eligible user-level cleanup first. Before requesting elevation, prepare the exact remaining path manifest, preflight checks and one reviewable script. Validate path identity, reparse-point status and active use before and inside the elevated job. Keep paths within the selected scope; do not widen the batch to an entire `Program Files` or `Windows` directory.

Use the normal UAC prompt (for example `Start-Process powershell -Verb RunAs -ArgumentList '-File', '<script>'`). Do not request or store an administrator password in chat, disable UAC, Defender, or SmartScreen, or work around a blocked prompt. Distinguish a cancelled prompt from a denial; do not automatically repeat a cancelled request without a new user request.

Record script and manifest identity, the elevated process's user, start and completion events, per-target failures and a final remaining-path list, written to a file the normal user can read in the private audit directory (including early/preflight failures). A successful `Start-Process` is not the cleanup result: wait for the child, read its log and verify the filesystem and services before claiming completion. If a batch is deferred, report the exact pending items; after completion, remove any temporary launcher.

## Generated dependencies, builds, and caches

- Search projects and nested/managed worktrees (`git worktree list --porcelain`) for `node_modules`, `.next`, `.expo`, `dist`, `build`, `target`, `bin`/`obj`, `.gradle`, `Pods`, virtual environments, and platform build output. Names are leads: a directory called `build`, `dist`, or `dotnet` can contain actual source.
- Within Git, check ignore status and `git ls-files -- <candidate>`; preserve tracked material. Require real project/build markers and reconstruction inputs. Keep pinned lockfiles and workspace files. Save Python environment metadata before removing an idle environment when useful.
- Preserve active checkout dependencies and linked/custom package data. An inactive disposable installation can be removed without deleting its checkout, branch, worktree registration, or uncommitted source. State that dependencies must be reinstalled before reuse. In npm workspaces a single root `node_modules` serves every app: removing it affects all of them.
- When an obsolete worktree itself is selected, apply the reparse-point rule above, then inspect tracked changes, untracked and ignored files (`.env*`), configuration and nested repositories before native `git worktree remove`. Preserve unique work privately and record its location. Do not delete the worktree's branch or refs as an incidental step.
- Gradle: `%USERPROFILE%\.gradle\caches`, `\wrapper\dists`, `\daemon` logs, plus per-project `.gradle` and `android\build`, `android\app\.cxx`, `android\app\build`. Run `gradlew --stop` only when the user owns no live build; never stop a daemon another worktree is using. React Native/Metro caches in `%TEMP%` (`metro-*`, `haste-map-*`, `react-*`) are disposable when no Metro server is running.
- Visual Studio and .NET: `bin`/`obj`, `.vs`, `%LOCALAPPDATA%\Microsoft\VisualStudio\*\ComponentModelCache`, `%USERPROFILE%\.nuget\packages` (re-downloadable, but check offline needs), `%LOCALAPPDATA%\NuGet`, `%LOCALAPPDATA%\Temp\VSTelemetry`.
- Playwright and Cypress browsers (`%LOCALAPPDATA%\ms-playwright`, `%LOCALAPPDATA%\Cypress\Cache`) are re-downloadable, but match installed versions to the project's lockfile and active workers before removal.
- Use native package-manager cache cleanup where possible. Never force-remove a Conda `pkgs` directory that environments link to.
- Preserve credentials, auth caches, active runtime distributions, container volumes, Docker disks, VM images, app databases, chat history, and offline content with unconfirmed disposability. A re-downloadable model cache differs from a custom trained model or active model installation.

## WSL, Docker Desktop and Hyper-V disks

- Locate the disks: `wsl -l -v`; distro disks under `%LOCALAPPDATA%\Packages\<distro package>\LocalState\ext4.vhdx` or `%LOCALAPPDATA%\wsl\<guid>\ext4.vhdx`; Docker Desktop under `%LOCALAPPDATA%\Docker\wsl\disk\docker_data.vhdx` (older: `...\wsl\data\ext4.vhdx`). `Get-Item <vhdx> | Select Length` gives the current size on disk.
- Free space inside the guest first, with the guest's own tools (`docker system df` read-only; `docker builder prune` and `docker image prune` are removals needing authorization). Volumes and named containers hold app state; do not prune them without selection.
- The `.vhdx` does not shrink by itself. Compaction needs the VM stopped (`wsl --shutdown`, which ends every running distro and Docker Desktop) and `Optimize-VHD -Path <vhdx> -Mode Full` (Hyper-V module, elevated) or `diskpart` `compact vdisk`. Both are disruptive: do them only when the user selects them and nothing is running. Do not interrupt a live distro to compact it.

## Android, emulators, and downloaded builds

Discover the configured SDK, AVD homes, and custom emulator directories: `$env:ANDROID_SDK_ROOT`, `$env:ANDROID_HOME`, default `%LOCALAPPDATA%\Android\Sdk`, AVDs under `%USERPROFILE%\.android\avd` or `$env:ANDROID_AVD_HOME`, and any project output tree. Read-only starting points:

```powershell
& "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe" devices -l
& "$env:LOCALAPPDATA\Android\Sdk\emulator\emulator.exe" -list-avds
& "$env:LOCALAPPDATA\Android\Sdk\cmdline-tools\latest\bin\sdkmanager.bat" --list_installed
```

- Map running emulators with `adb emu avd name`, the `qemu-system-*` process command line (`-avd`), configs and open disk images. Preserve all profiles and data for active multi-profile investigations, even profiles not currently booted.
- Delete only verified obsolete or disposable devices. Prefer `avdmanager delete avd -n <name>` for registered idle AVDs. Inspect custom or unregistered AVD configs before direct removal. Save small `config.ini` files; do not imply that configs back up application data. AVDs commonly use hundreds of MB to several GB of `userdata-qemu.img` and snapshots.
- Uninstall system images with `sdkmanager --uninstall` only after checking retained AVD configurations and current SDK needs. Keep the platforms, build-tools and NDK versions that `apps/mobile` and Gradle require.
- Current booted devices and their images remain. Dormant devices can still hold unique app state. Keep device-support files required by the paired physical phone.
- For APK/AAB/APKS/XAPK/installers, combine dates, version metadata, current task/release use, and duplicates (`Get-FileHash`). A matching hash with a retained artifact is strong duplicate evidence. Keep the latest required reviewer/distribution formats; different formats or ABI splits are not automatically equivalent.

## Git temporary pack recurrence

1. Read `git count-objects -vH` in the affected repository. A `tmp_pack_*` name alone does not establish garbage. Preserve valid `.pack`, `.idx`, `.rev`, `.keep`, `.bitmap`, and related metadata under `.git\objects\pack`.
2. Identify the writer and parent application: `Get-CimInstance Win32_Process -Filter "Name='git.exe'"`. A `git add` can create large temporary packs while ingesting generated files; an unchanged LastWriteTime does not make a pack abandoned while its process exists.
3. For an orphan candidate, take separate size and LastWriteTime observations while doing independent work. Require stability, no live writer or handle, and Git's garbage classification before removing the exact temporary file. Never cancel a live operation merely to satisfy those checks.
4. Record and check readable HEAD, retained pack metadata, and final garbage counts. `git prune-packed` can remove loose duplicates only after verifying the corresponding valid packs. Avoid aggressive GC, repacks, pruning unique objects, or history rewrites as a casual cleanup tactic.
5. If large generated exports are being added repeatedly, inspect tracked versus untracked contents. Back up the repository's actual local exclude file (`.git\info\exclude`, accounting for linked-worktree common-dir layout). Add narrow patterns for confirmed generated payloads and test `git check-ignore` against both payloads and useful source/report paths. Existing tracked files are not untracked by exclusions. Check `git diff --cached --name-only` for build artifacts such as `.so` files before any commit.
6. State the effect and recovery path for local exclusions. Do not blanket-ignore all output, hide useful new source/reports, edit the Git index, or change global Git settings without appropriate scope.

To explain a large object database, inspect dominant pack and index sizes and use read-only Git object/path metadata to identify large retained blobs. Keep reachable history, reflog and unique unreachable content unless their removal has separate informed authorization. An old downloaded package embedded in a valid pack cannot be removed by deleting that pack without losing its other objects. Separate a history-rewrite proposal from routine cache cleanup.

## OneDrive and other cloud placeholders

OneDrive Files On-Demand files are reparse points with recall attributes and near-zero size on disk. Do not count them as local space. To free locally cached copies, use the provider's own "Free up space" (`attrib +U -P "<path>"` marks a file online-only) after confirming sync is healthy and the path is not excluded. Deleting a synced path deletes the cloud copy. A general storage cleanup is not authorization to erase remote data. Known-folder redirection (Desktop, Documents, Pictures) means those folders live in OneDrive.

## Optional NTFS compression

Consider native compression only for old, inactive, compressible data that should keep its path. Preservation is preferable to deleting unique evidence; no savings is also a valid outcome.

`compact /c /i /exe:lzx "<file>"` (LZX applies to executables and large static files; `/exe:xpress4k|8k|16k` is lighter) compresses in place. `compact /q "<file>"` reports the result. Pilot one file and verify a meaningful reduction in size on disk before considering a batch; media, archives and many already-compressed formats yield no benefit. `compact /u` reverses it.

Reject symlinks and junctions, shared hardlinks, recently modified files, open writers, and files with the offline/recall attribute. Do not compress live databases (SQLite, LevelDB, IndexedDB), current logs, Git objects, `.vhdx` files or active emulator disks, `node_modules` of a project in active use, or anything an installer verifies by hash. Compressed files rewrite slower and can slow builds. Retain receipts with before and after size on disk.

Never report compression as deletion or add apparent compression savings to physical recovery without checking free space.
