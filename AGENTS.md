# Prats Skill Atlas agent contract

This repository is an installable skill atlas, not a request to load every skill into the current context.

## Find and read skills

- Treat `skills/<category>/<subcategory>/<skill>/` as the canonical shared source.
- Read `catalog/skills.json` for exact skill names, descriptions, and runtime availability. Read only a selected package's `SKILL.md` and resources, resolving relative links from that package directory.
- `variants/<Runtime>/<category>/<subcategory>/<skill>/` contains sparse runtime-specific overrides. Build the runtime view before opening a path from the catalog: `python scripts/build_atlas.py build`.
- Generated `.generated/runtimes/<Runtime>/skills/` folders are disposable views. Do not edit them as the source of truth; use the shared source and `variants/`.
- Runtime install roots are selected by the shared installer: Claude `~/.claude/skills`, Codex `~/.codex/skills`, shared Agents `~/.agents/skills`, Grok `~/.grok/skills`, and Antigravity `~/.gemini/config/skills`.

## `pratsusedskill` quick install

When the user says `pratsusedskill` or asks to import Prats’s commonly useful skills, treat that exact keyword as a request to install only the curated `profiles/pratsusedskill.json` bundle. Infer the target from the active agent runtime when clear; otherwise ask which runtime. Do not restart the general onboarding interview for this explicit bundle request.

Preview, then install into the active runtime (Codex shown):

```powershell
.\install.ps1 -Preset pratsusedskill -Runtime Codex -DryRun
.\install.ps1 -Preset pratsusedskill -Runtime Codex
```

```bash
./install.sh preset pratsusedskill Codex --dry-run
./install.sh preset pratsusedskill Codex
```

The profile contains 37 exact skill names. Installation is additive, skips existing same-name skills, and does not copy the full Atlas. Use `-Force` or `--force` only when the user explicitly requests replacing existing skills.

## Import a different selection

Create a schema-version-1 JSON manifest with exact skill names and target runtimes, preview it, and install it using `install.ps1 -Manifest <path> -DryRun` then `install.ps1 -Manifest <path>` on Windows, or `./install.sh selection <path> --dry-run` then `./install.sh selection <path>` on Unix-like systems. By default, existing skill directories are skipped; preserve user files and never overwrite a same-name skill unless explicitly asked.

## Maintain the Atlas

- Add or edit shared packages under `skills/`; add only actual runtime differences under `variants/<Runtime>/`.
- Build views and the catalog with `python scripts/build_atlas.py build`; verify with `python scripts/build_atlas.py validate`.
- `scripts/sync-local-skills.py` runs the reviewed copy-only local sync workflow. Review source packages and its report before importing local skills.
- Preserve package licenses and attribution. Exclude credentials, personal data, machine-specific configuration, private materials, dependency caches, and unsafe offensive tooling from public skill packages.
- Do not push or publish unless the user explicitly asks.
