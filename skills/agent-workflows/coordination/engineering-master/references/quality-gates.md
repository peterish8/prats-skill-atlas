# Quality gates

## Contents
- Status vocabulary
- Gate checks
- Scaling gates to the task

## Status vocabulary

| Status | Meaning |
|---|---|
| PASS | The check ran in this session and you read output showing success |
| FAIL | The check ran and failed; include the relevant output lines |
| SKIPPED | Deliberately not run; give the reason ("no test runner in repo", "styling-only change") |
| UNVERIFIED | Could not be checked here; say what would verify it ("needs staging deploy", "needs the user's OAuth client") |

Never report PASS from memory, from a previous session, from a subagent's claim you did not check, or from a build that ran before your last edit.

## Gate checks

**G-scope**: The diff contains only changes the request needs. Unrelated user edits in the working tree are untouched (compare against intake's uncommitted-file count). No drive-by reformatting.

**G-acceptance**: Acceptance criteria existed before implementation (spec, issue or your stated definition of done) and each one is checked off with evidence: a test, a command output or a screenshot.

**G-checks**: Run the repository's own commands from `em intake`, narrowest first, then the full set for meaningful changes: typecheck, lint, tests, build. If a command does not exist, say so instead of inventing one. A failing pre-existing check is reported as pre-existing, with evidence that it failed before your change.

**G-tests**: New or changed behavior has a test that failed before the change and passes after. Bug fixes include a regression test. No test was weakened, skipped or deleted to get green; if a test was wrong, the report says why it changed.

**G-architecture**: New code follows module ownership and dependency direction. Compare affected callers and boundaries against the baseline on meaningful structural changes. Look for duplicated business rules, competing sources of truth, dead paths and needless wrappers. Justify any added abstraction or dependency by the concrete behavior, caller or invariant it serves. Use the project's cycle check where available when dependency structure changes.

**G-security**: Input validated at boundaries; authorization checked at the data layer including negative cases; no secrets in code, logs, URLs or client bundles; new dependencies justified and checked for known vulnerabilities; LLM tool access bounded (see ai-agent-security).

**G-performance**: Data access patterns inspected (no N+1, indexes for new queries); algorithmic cost reasonable for real input sizes; measured with a benchmark or profile when the task had a performance requirement.

**G-ai**: Structured outputs validated against schemas; tool permissions enforced server-side; the eval suite ran against the recorded baseline with trial counts; cost and latency per request recorded; failure modes (timeouts, refusals, malformed output) handled.

**G-design-record**: The decision, the options considered, the trade-offs and the assumptions are written down (design doc or ADR), with what would make you revisit it.

**G-release**: Configuration and environment variables documented; migrations follow expand and contract with a rollback path; the rollback procedure is known; deployment and post-deploy smoke checks happen only with the user's authorization, and the smoke check hits the deployed URL.

**G-honest-report**: The report lists only skills actually read, every gate with a status, every command actually run, and the remaining risks.

## Scaling gates to the task

- QUICK: G-scope, the narrowest G-checks command, G-honest-report. Two to four lines of report.
- Changes to auth, payments, data deletion, migrations or LLM tool access get G-security and G-tests regardless of mode.
- A gate can be SKIPPED when it truly does not apply; say why in a few words.
- Match each claim to its evidence. Record source inspection, automated checks, browser or device behavior, hosted CI and deployed behavior separately when relevant. If the required runtime is unavailable, mark that check UNVERIFIED and name what would verify it. Production readiness needs G-release plus evidence from the target environment.
