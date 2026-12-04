# agent-workflows/gsd

Skills in this category: 88

| Skill | Available in | Description |
| --- | --- | --- |
| `gsd-add-backlog` | Claude, Codex, Agents | Add an idea to the backlog parking lot (999.x numbering) |
| `gsd-add-phase` | Claude, Codex, Agents | Add phase to end of current milestone in roadmap |
| `gsd-add-tests` | Claude, Codex, Agents | Generate tests for a completed phase based on UAT criteria and implementation |
| `gsd-add-todo` | Claude, Codex, Agents | Capture idea or task as todo from current conversation context |
| `gsd-ai-integration-phase` | Claude, Codex, Agents | Generate an AI-SPEC.md design contract for phases that involve building AI systems. |
| `gsd-analyze-dependencies` | Claude, Codex, Agents | Analyze phase dependencies and suggest Depends on entries for ROADMAP.md |
| `gsd-audit-fix` | Claude, Codex, Agents | Autonomous audit-to-fix pipeline — find issues, classify, fix, test, commit |
| `gsd-audit-milestone` | Claude, Codex, Agents | Audit milestone completion against original intent before archiving |
| `gsd-audit-uat` | Claude, Codex, Agents | Cross-phase audit of all outstanding UAT and verification items |
| `gsd-autonomous` | Claude, Codex, Agents | Run all remaining phases autonomously — discuss→plan→execute per phase |
| `gsd-capture` | Claude, Codex, Agents | Capture ideas, tasks, notes, and seeds to their destination |
| `gsd-check-todos` | Claude, Codex, Agents | List pending todos and select one to work on |
| `gsd-cleanup` | Claude, Codex, Agents | Archive accumulated phase directories from completed milestones |
| `gsd-code-review` | Claude, Codex, Agents | Review source files changed during a phase for bugs, security issues, and code quality problems |
| `gsd-complete-milestone` | Claude, Codex, Agents | Archive completed milestone and prepare for next version |
| `gsd-config` | Claude, Codex, Agents | Configure GSD settings — workflow toggles, advanced knobs, integrations, and model profile |
| `gsd-debug` | Claude, Codex, Agents | Systematic debugging with persistent state across context resets |
| `gsd-discuss-phase` | Claude, Codex, Agents | Gather phase context through adaptive questioning before planning. |
| `gsd-do` | Claude, Codex, Agents | Route freeform text to the right GSD command automatically |
| `gsd-docs-update` | Claude, Codex, Agents | Generate or update project documentation verified against the codebase |
| `gsd-eval-review` | Claude, Codex, Agents | Audit an executed AI phase's evaluation coverage and produce an EVAL-REVIEW.md remediation plan. |
| `gsd-execute-phase` | Claude, Codex, Agents | Execute all plans in a phase with wave-based parallelization |
| `gsd-explore` | Claude, Codex, Agents | Socratic ideation and idea routing — think through ideas before committing to plans |
| `gsd-extract-learnings` | Claude, Codex, Agents | Extract decisions, lessons, patterns, and surprises from completed phase artifacts |
| `gsd-fast` | Claude, Codex, Agents | Execute a trivial task inline — no subagents, no planning overhead |
| `gsd-forensics` | Claude, Codex, Agents | Post-mortem investigation for failed GSD workflows — diagnoses what went wrong. |
| `gsd-graphify` | Claude, Codex, Agents | Build, query, and inspect the project knowledge graph in .planning/graphs/ |
| `gsd-health` | Claude, Codex, Agents | Diagnose planning directory health and optionally repair issues |
| `gsd-help` | Claude, Codex, Agents | Show available GSD commands and usage guide |
| `gsd-import` | Claude, Codex, Agents | Ingest external plans with conflict detection against project decisions before writing anything. |
| `gsd-inbox` | Claude, Codex, Agents | Triage and review open GitHub issues and PRs against project templates and contribution guidelines. |
| `gsd-ingest-docs` | Claude, Codex, Agents | Bootstrap or merge a .planning/ setup from existing ADRs, PRDs, SPECs, and docs in a repo. |
| `gsd-insert-phase` | Claude, Codex, Agents | Insert urgent work as decimal phase (e.g., 72.1) between existing phases |
| `gsd-join-discord` | Claude, Codex, Agents | Join the GSD Discord community |
| `gsd-list-phase-assumptions` | Claude, Codex, Agents | Surface the agent's assumptions about a phase approach before planning |
| `gsd-list-workspaces` | Claude, Codex, Agents | List active GSD workspaces and their status |
| `gsd-manager` | Claude, Codex, Agents | Interactive command center for managing multiple phases from one terminal |
| `gsd-map-codebase` | Claude, Codex, Agents | Analyze codebase with parallel mapper agents to produce .planning/codebase/ documents |
| `gsd-milestone-summary` | Claude, Codex, Agents | Generate a comprehensive project summary from milestone artifacts for team onboarding and review |
| `gsd-mvp-phase` | Claude, Codex, Agents | Plan a phase as a vertical MVP slice — user story, SPIDR splitting, then plan-phase |
| `gsd-new-milestone` | Claude, Codex, Agents | Start a new milestone cycle — update PROJECT.md and route to requirements |
| `gsd-new-project` | Claude, Codex, Agents | Initialize a new project with deep context gathering and PROJECT.md |
| `gsd-new-workspace` | Claude, Codex, Agents | Create an isolated workspace with repo copies and independent .planning/ |
| `gsd-next` | Claude, Codex, Agents | Automatically advance to the next logical step in the GSD workflow |
| `gsd-note` | Claude, Codex, Agents | Zero-friction idea capture. Append, list, or promote notes to todos. |
| `gsd-ns-context` | Claude, Codex, Agents | codebase intelligence \| map graphify docs learnings |
| `gsd-ns-ideate` | Claude, Codex, Agents | exploration capture \| explore sketch spike spec capture |
| `gsd-ns-manage` | Claude, Codex, Agents | config workspace \| workstreams thread update ship inbox |
| `gsd-ns-project` | Claude, Codex, Agents | project lifecycle \| milestones audits summary |
| `gsd-ns-review` | Claude, Codex, Agents | quality gates \| code review debug audit security eval ui |
| `gsd-ns-workflow` | Claude, Codex, Agents | workflow \| discuss plan execute verify phase progress |
| `gsd-pause-work` | Claude, Codex, Agents | Create context handoff when pausing work mid-phase |
| `gsd-phase` | Claude, Codex, Agents | CRUD for phases in ROADMAP.md — add, insert, remove, or edit phases |
| `gsd-plan-milestone-gaps` | Claude, Codex, Agents | Create phases to close all gaps identified by milestone audit |
| `gsd-plan-phase` | Claude, Codex, Agents | Create detailed phase plan (PLAN.md) with verification loop |
| `gsd-plan-review-convergence` | Claude, Codex, Agents | Cross-AI plan convergence loop — replan with review feedback until no HIGH concerns remain. |
| `gsd-plant-seed` | Claude, Codex, Agents | Capture a forward-looking idea with trigger conditions — surfaces automatically at the right milestone |
| `gsd-pr-branch` | Claude, Codex, Agents | Create a clean PR branch by filtering out .planning/ commits — ready for code review |
| `gsd-profile-user` | Claude, Codex, Agents | Generate developer behavioral profile and create Claude-discoverable artifacts |
| `gsd-progress` | Claude, Codex, Agents | Check progress, advance workflow, or dispatch freeform intent — the unified GSD situational command |
| `gsd-quick` | Claude, Codex, Agents | Execute a quick task with GSD guarantees (atomic commits, state tracking) but skip optional agents |
| `gsd-reapply-patches` | Claude, Codex, Agents | Reapply local modifications after a GSD update |
| `gsd-remove-phase` | Claude, Codex, Agents | Remove a future phase from roadmap and renumber subsequent phases |
| `gsd-remove-workspace` | Claude, Codex, Agents | Remove a GSD workspace and clean up worktrees |
| `gsd-research-phase` | Claude, Codex, Agents | Research how to implement a phase (standalone - usually use /gsd-plan-phase instead) |
| `gsd-resume-work` | Claude, Codex, Agents | Resume work from previous session with full context restoration |
| `gsd-review` | Claude, Codex, Agents | Request cross-AI peer review of phase plans from external AI CLIs |
| `gsd-review-backlog` | Claude, Codex, Agents | Review and promote backlog items to active milestone |
| `gsd-secure-phase` | Claude, Codex, Agents | Retroactively verify threat mitigations for a completed phase |
| `gsd-session-report` | Claude, Codex, Agents | Generate a session report with token usage estimates, work summary, and outcomes |
| `gsd-set-profile` | Claude, Codex, Agents | Switch model profile for GSD agents (quality/balanced/budget/inherit) |
| `gsd-settings` | Claude, Codex, Agents | Configure GSD workflow toggles and model profile |
| `gsd-ship` | Claude, Codex, Agents | Create PR, run review, and prepare for merge after verification passes |
| `gsd-sketch` | Claude, Codex, Agents | Sketch UI/design ideas with throwaway HTML mockups, or propose what to sketch next (frontier mode) |
| `gsd-spec-phase` | Claude, Codex, Agents | Clarify WHAT a phase delivers with ambiguity scoring; produces a SPEC.md before discuss-phase. |
| `gsd-spike` | Claude, Codex, Agents | Spike an idea through experiential exploration, or propose what to spike next (frontier mode) |
| `gsd-stats` | Claude, Codex, Agents | Display project statistics — phases, plans, requirements, git metrics, and timeline |
| `gsd-surface` | Claude, Codex, Agents | Toggle which skills are surfaced — apply a profile, list, or disable a cluster without reinstall |
| `gsd-thread` | Claude, Codex, Agents | Manage persistent context threads for cross-session work |
| `gsd-ui-phase` | Claude, Codex, Agents | Generate UI design contract (UI-SPEC.md) for frontend phases |
| `gsd-ui-review` | Claude, Codex, Agents | Retroactive 6-pillar visual audit of implemented frontend code |
| `gsd-ultraplan-phase` | Claude, Codex, Agents | [BETA] Offload plan phase to Claude Code's ultraplan cloud; review in browser and import back. |
| `gsd-undo` | Claude, Codex, Agents | Safe git revert. Roll back phase or plan commits using the phase manifest with dependency checks. |
| `gsd-update` | Claude, Codex, Agents | Update GSD to latest version with changelog display |
| `gsd-validate-phase` | Claude, Codex, Agents | Retroactively audit and fill Nyquist validation gaps for a completed phase |
| `gsd-verify-work` | Claude, Codex, Agents | Validate built features through conversational UAT |
| `gsd-workspace` | Claude, Codex, Agents | Manage GSD workspaces — create, list, or remove isolated workspace environments |
| `gsd-workstreams` | Claude, Codex, Agents | Manage parallel workstreams — list, create, switch, status, progress, complete, and resume |
