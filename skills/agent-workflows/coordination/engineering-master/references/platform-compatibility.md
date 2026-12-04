# Platform compatibility

Verified against each platform's documentation and issue tracker in November 2026. Re-check after major client updates.

## Layout and why

```
~/.agents/engineering-master/      canonical package (not a discovery root)
  skill/                           the only skill entry point; exactly one SKILL.md
  library/<domain>/<id>/SKILL.md   sub-skills, read by path through the resolver
  registry/ scripts/ evals/ licenses/ UPSTREAM.lock.json
```

Only `skill/` is installed into discovery directories. The library lives outside every discovery root because Codex scans skill roots recursively and follows symlinks, registering every nested SKILL.md as a separate skill (openai/codex issue 22275), and Cursor documents nested skill folders as discoverable. Keeping the sub-skills out of discovery roots avoids duplicate names, routing ambiguity and listing-budget overflow.

## Claude Code

- Discovery: `~/.claude/skills/<name>/SKILL.md` (personal), `.claude/skills/<name>/SKILL.md` (project), nested `.claude/skills` in subdirectories, `--add-dir` directories, plugins. One level per skill folder; symlinked folders are followed.
- Install: user scope links `~/.claude/skills/engineering-master` to `skill/` (a junction on Windows). Project scope copies `skill/` into `.claude/skills/engineering-master` and the package into `.agents/engineering-master`.
- Invoke: `/engineering-master <task>`, or describe the task and let Claude select it from the description.
- Changes to SKILL.md are picked up live; run `/reload-skills` if a new skill does not appear.
- Descriptions are shortened when many skills are installed; the front of this description carries the trigger words.

## Codex (CLI, IDE extension, ChatGPT desktop app)

- Discovery: `$CWD/.agents/skills` up to the repository root, `$HOME/.agents/skills` (user), `/etc/codex/skills` (admin), bundled system skills. Scanning is recursive and follows symlinks.
- Install: user scope copies `skill/` to `~/.agents/skills/engineering-master` with an `em-home.json` pointer (`~/.agents/engineering-master`). Copies are used because Windows junction support in Codex has had gaps. Re-run `em install --refresh` after updating the package.
- Invoke: `$engineering-master <task>`, or pick it from `/skills`; implicit selection works from the description.
- Disable without deleting: `[[skills.config]]` with `path` and `enabled = false` in `~/.codex/config.toml`.

## Cursor

- Discovery: `.cursor/skills/` and `.agents/skills/` in the project or home directory, and it also reads `.claude/skills/` and `.codex/skills/`. Nested skill folders are discovered.
- Install: usually unnecessary; a Claude Code or Codex user install is already visible to Cursor. The installer skips Cursor when one exists to avoid a duplicate entry.
- Invoke: type `/` and choose engineering-master, or let the agent select it.

## Other Agent Skills clients

Any client that implements the Agent Skills specification can load `skill/SKILL.md`. The master needs a shell with Node.js 18 or newer to run `scripts/em.mjs`; without one, read `registry/skill-registry.json` and the library files directly by path.

## Requirements

- Node.js 18 or newer (no npm dependencies).
- git, only for `em update --fetch`.
- Network, only for `em update --fetch`.
