# Operating guide: coding and shipping with an agent

Distilled from Anthropic's published guidance (sources at the end). Where the repository or the user says otherwise, they win.

## Contents
- Code: the loop
- Give yourself a check to run
- Specs and reviews
- Context and steering
- Rules that cannot have exceptions
- Shipping
- Unattended and parallel runs
- Building skills, tools and agents

## Code: the loop

1. **Explore.** Read the files involved and the nearest existing example of the same kind of change. Find out what you cannot see from the code: ask, or read CLAUDE.md, AGENTS.md and ADRs.
2. **Plan.** For anything beyond a small change, write the plan (files, steps, checks) before editing. Skip planning when the diff is obvious and small.
3. **Implement** in thin slices that each end in a passing check.
4. **Verify** with the project's own commands and, for UI, the running app.
5. **Commit and ship** only as the user and repository allow.

Prompt yourself the way the docs advise users to prompt: name the files, the symptom, and what "fixed" looks like. State your chosen approach when several are reasonable.

## Give yourself a check to run

- Every task needs something that returns pass or fail: a test, the build's exit code, a linter, a diff against a fixture, a screenshot compared against the design.
- Use the exact verification commands the repository documents. If none exist, find them (package scripts, Makefile, CI config) and say which you used.
- Show evidence (command output, screenshots) instead of asserting "all tests pass".

## Specs and reviews

- When requirements are unclear, interview the user until a spec can be written, then write it to a file (SPEC.md or the repo's convention). Build from the spec with a clean context when the session is long.
- Review the diff against the spec with a fresh-context reviewer: check every requirement is implemented and listed edge cases have tests; report correctness gaps and skip style. Dropping "skip style" invites needless abstraction.

## Context and steering

- Keep context focused: load skills and files when the current step needs them.
- Between unrelated tasks, start clean. When compacting, say what to keep (for example "the API changes and the test commands").
- Watch the first steps of a task and correct course early.
- After two failed corrections of the same problem, stop and restate the problem with what you have learned instead of trying a third variation.
- Write plain instructions. Emphasis in capitals or "think hard" filler does not make instructions stronger; hooks and permission rules do.

## Rules that cannot have exceptions

Guidance in a markdown file can be ignored; enforcement belongs in deterministic controls:
- Hooks (for example a Stop hook that runs the typecheck, a PreToolUse hook that blocks edits to protected paths, a PostToolUse formatter).
- Permission deny rules for sensitive reads such as `.env` files and secrets directories.
- Sandboxing for filesystem and network containment.
Suggest these to the user when a rule keeps being broken; do not install them silently.

## Shipping

- Commit focused changes with messages that describe the behavior changed; match the repository's commit style (intake shows recent subjects).
- Do not push, open PRs, merge, deploy or publish without the user's request in this session. Protected branches and branch rules apply to agents too.
- Before calling a release done: run the full checks, confirm migrations and rollback, deploy only when authorized, and smoke-test the deployed URL rather than trusting the build log.

## Unattended and parallel runs

An unattended run needs: a written definition of done, self-checks it can run, permission rules or a sandbox, turn and spend limits, and a clear sign-off step. Headless runs (`claude -p` with `--output-format json`, `--max-turns`, `--allowedTools`, `--permission-mode`) should be tried on a small batch first. For parallel sessions use separate git worktrees, and let one session review another's work.

## Building skills, tools and agents

- Skills: concise SKILL.md under 500 lines, a specific third-person description saying what and when, references one level deep, checklists and feedback loops for fragile steps, a default with an escape hatch rather than many options, no time-sensitive facts, forward-slash paths, and at least three evaluation scenarios run before and after.
- Tools for agents: a few high-value tools rather than one per endpoint, namespaced names, descriptions written for a new teammate, unambiguous parameter names, token-efficient results with human-readable identifiers, pagination and truncation defaults, and actionable error messages. Evaluate tools on realistic tasks and read the transcripts.
- Agents: use the simplest pattern that works (single call, chain, router, parallel, orchestrator-workers, evaluator-optimizer, then autonomous agent); ground every step in environment feedback; set stopping conditions; sandbox; show the plan.
- Context: treat context as a limited attention budget; retrieve just in time; use compaction, structured notes or sub-agents for long horizons.
- Evals: start with 20-50 tasks from real failures, grade outcomes rather than paths, use code graders first and calibrated model graders for subjective criteria, run several trials, keep capability and regression suites separate, and read transcripts.

## Sources

- https://code.claude.com/docs/en/best-practices
- https://code.claude.com/docs/en/skills
- https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices
- https://www.anthropic.com/engineering/building-effective-agents
- https://www.anthropic.com/engineering/writing-tools-for-agents
- https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
- https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents
