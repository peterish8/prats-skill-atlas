# Workflow graph

## Contents
- Phase graph
- Per-mode workflows
- Hand-offs between phases
- Parallel work

## Phase graph

```
intake -> discover -> specify -> estimate -> design -> decide -> plan -> algorithm
       -> implement <-> test -> evaluate -> secure -> review -> verify -> release -> operate -> report
debug sits before implement in DEBUG mode (reproduce and find the cause first).
```

Each registry skill has a `phase`. `em resolve` orders the selected skills by the mode's phase list, then puts dependencies before dependents. A phase may have no skills; it still happens if the mode lists it (for example `implement` in QUICK).

Dependency rules that must hold:
- No implementation against an API, schema or interface that has not been written down (spec, OpenAPI, schema file or typed interface).
- No migration before the target schema and rollback plan exist.
- No release before verify passes or the user explicitly accepts the open risks.
- No AI feature "done" before its evals ran against a baseline.

## Per-mode workflows

| Mode | Phases |
|---|---|
| QUICK | intake -> implement -> verify -> report |
| BUILD | intake -> specify -> design -> plan -> algorithm -> implement <-> test -> secure -> review -> verify -> report |
| DESIGN | intake -> discover -> specify -> estimate -> design -> decide -> report |
| DEBUG | intake -> debug (reproduce, isolate, root cause) -> test (failing regression test) -> implement (fix) -> verify -> report |
| REVIEW | intake -> review -> secure -> report |
| AI | intake -> specify (success metrics) -> design -> implement <-> evaluate -> secure -> review -> verify -> report |
| SHIP | intake -> test -> secure -> release -> operate -> verify -> report |
| FULL | every phase in order; revisit design when implementation disproves an assumption |

Skip a phase only when it has nothing to do for this task, and say so in the report (for example "specify: skipped, existing SPEC.md covers it").

## Hand-offs between phases

Pass artifacts, not memories. Each phase leaves something the next one reads:

| Phase | Leaves behind |
|---|---|
| discover / specify | SPEC.md or issue text with acceptance criteria and non-goals |
| estimate | Assumption table and numbers |
| design / decide | Design doc, interface definitions, ADRs |
| plan | Ordered task list with dependencies and the check for each task |
| algorithm | Chosen approach with complexity and rejected options |
| implement / test | Code, tests, and the command output that shows them passing |
| evaluate | Eval results against the baseline |
| secure / review | Findings list with severity and status |
| release / operate | Release notes, rollback steps, dashboards or alerts touched |

For long work that spans sessions, keep a short progress file (task list with status and next step) so a fresh context can resume without re-deriving decisions.

## Parallel work

- Run independent investigations (reading several modules, comparing options) in parallel subagents when the platform supports them, and ask each for a short summary.
- Run an independent reviewer in a fresh context against the spec after implementation (`requesting-code-review`). Ask it to report gaps that affect correctness and to skip style.
- Never let two agents edit overlapping files. Split by file ownership or use separate git worktrees (`using-git-worktrees`), and merge deliberately.
- Do not use subagents to make an answer smarter or only to save context; use them for parallelism, noisy exploration, and independent review.
