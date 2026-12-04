---
name: orca-coordinator
description: Run a supervised Orca multi-agent build on ANY codebase with Claude as the non-coding coordinator, coding workers (e.g. Codex gpt-6-luna high) and a separate tester/reviewer agent (e.g. Claude Sonnet) that only reports bugs. Event-driven: a background `orca orchestration check --wait` listener wakes the coordinator the moment a worker finishes or asks, and a 5-minute stall watchdog nudges stuck workers and flags dead ones. Includes the build→review→sharper-fix-spec loop, file-ownership lanes and the known worker quirks. Use when the user says "orchestrate this with Orca", "coordinate codex workers", "tester agent that finds bugs", "message me when a worker is done", "watch the agents", or invokes /orca-coordinator.
---

# Orca coordinator (any codebase)

You coordinate; you do not write product code. Workers code, a tester reviews, and you turn reviews into sharper fix specs, looping until the reviews pass.

## 0. Before anything
1. Load the version-matched guide: `orca skills get orchestration` (and `--reference references/coordinator-loop.md`). Follow it.
2. Learn the repo: AGENTS.md/CLAUDE.md, the build and test commands, and the hot files several tasks will touch.
3. Confirm the worker models the user named. Read `launch.effective` on every worker-start; never substitute a model. If a Codex model is missing, update Codex (`npm i -g @openai/codex@latest` in **every** npm prefix on PATH; check with `codex --version`).
4. Check that worker agents start cleanly: run one tiny `codex exec "reply OK"` and look for hook, config or MCP errors (see §6) before launching a run.

## 1. Run setup
- `orca orchestration run-create --objective "<objective>" --json`, then remember the run id.
- **Lanes = file ownership.** Without git worktrees, workers share one folder, so ownership is the lock. Give each lane its own build/output dir (`CARGO_TARGET_DIR`, `dist-a`, `.next-b`, …). Never give two active tasks the same file.
- Create tasks with `scripts/task.cjs`. It passes specs without a shell, so quotes never break:
  `node ~/.claude/skills/orca-coordinator/scripts/task.cjs --run <run> --title t1 --spec t1.md --rules ~/.claude/skills/orca-coordinator/templates/worker-rules.md --lane "Worker A. Build dir: target-a" [--deps task_x] --start --agent codex --model <model> --effort high`
- Every spec names **Target, Change, Owns, Acceptance**, and gives exact file:line anchors you found with a code index (graft/grep). Small, concrete specs beat big ones.

## 2. Event-driven loop (no fixed polling)
Run both of these as **background tasks** (`run_in_background: true`):
- **Push listener**, which wakes you the moment a worker finishes, asks, escalates or reports status:
  `orca orchestration check --run <run> --wait --types "worker_done,escalation,question,status,merge_ready,handoff,decision_gate" --timeout-ms 7000000 --json`
  (Every type except `heartbeat`, which is noise, and `dispatch`. Workers must send `worker_done` when they finish, and a `--type status --subject progress` message before ending any other turn; the worker rules require it.)
  When it completes: read the inbox (`check --json`), handle every message, `--ack <delivery>`, then **re-arm the listener**.
- **Stall watchdog**, every 5 minutes: nudges workers that are active but idle, and exits (waking you) if a worker's process died without worker_done:
  `node ~/.claude/skills/orca-coordinator/scripts/watchdog.cjs --run <run> --every-min 5 --idle-min 5`
  When it exits with DEAD: load `references/recovery-and-cleanup.md`, then `worker-start --task <t> --retry-of <dispatch>`, then restart the watchdog.
Orca also posts "You have N orchestration messages" into your session when you are idle; treat it the same way.

## 3. The tester loop
1. A worker sends `worker_done succeeded`. Release it (`worker-release`); structured chat sessions can't be reused with `--terminal`.
2. Create `review-<title>` from `templates/review-spec.md`: fill in {TITLE}, {REPORT}, {FILES} and {TEST_CMD} (with the tester's own build dir), and append the original spec. Start it on the tester model, e.g. `--agent claude --model claude-sonnet-5-5 --effort high`.
3. **VERDICT FIX:** read the whole review and write `<title>-fixN`. Turn each finding into an ordered, concrete step (file:line plus the exact change), make the product decisions the review raises and write them into the spec, and repeat the worker rules. Queue it in the owning lane.
4. **VERDICT PASS:** accept the task. Only then integrate (swap binaries, deploy, push), and only within what the user approved.
5. The run is done when every task has PASS and `worker-list --terminal-state reclaimable` returns none.

## 4. Answering workers
- Reply fast. Slow replies make workers quit.
- A `reply` to a question that has already returned does NOT wake the worker. Use `orchestration send --to dispatch:<id>` with one concrete action ("edit X now: …").
- A cross-lane build break (a worker's half-done edit breaks another lane's build): tell the owner to make it compile first ("send status 'compiles'"), and relay that status to the blocked lane.
- Grant ownership explicitly when a fix must touch another file ("you may edit only test X in file Y").

## 5. Known worker quirks (Codex fast models such as gpt-6-luna)
- They end their turn after a short burst, often right after reading a message ("acknowledged"). Every nudge must demand action: "do not reply with status; edit code now; continue until worker_done".
- Shell calls time out on long builds. Tell them to use `timeout_ms 1200000` or run in the background with a log they poll.
- They may delete a file to rewrite it and then stop. Tell them to recreate it immediately.
- They may edit through shell scripts and corrupt files (e.g. a literal `` `r`n ``). Require their editing tool only.

## 6. Agent environment health (Windows)
- Hook commands run through PowerShell/cmd: bare `bash` may be WSL (`System32\bash.exe`), and single-quoted paths fail. Use `C:/PROGRA~1/Git/bin/bash.exe "C:/…"` and `node "C:/…"`.
- Failing PreToolUse hooks on Write/Edit silently **block every edit**, so workers read but never write.
- Claude-format plugins (`${CLAUDE_PLUGIN_ROOT}` + bash) don't run in Codex: disable them there (`[plugins."x"] enabled=false`).
- Orca's per-account Codex home is re-synced from `~/.codex/config.toml`, so fix things there.
- `[mcp_servers.x] enabled=false` needs the url/command too. Disable un-logged-in MCP servers or log in (`codex mcp login <name>`).
- Changing hooks or plugin files triggers a "hooks need review / approval required" prompt at the next launch: trust once in a Codex TUI.
- On PowerShell 5.1, never pass JSON or quoted text to native exes directly: use `scripts/task.cjs`, or `-replace '"','\"'`.

## 7. Report to the user
Per task: the outcome, the evidence (test counts and the review verdict), what needs their eyes or ears, and any blocker. Tell them what to look at after each accepted, user-visible change.
