---
name: software-factory
description: Applies the 12-factor software factory method to production changes that need risk-aware planning, architecture preservation, and firsthand verification. Use for cross-module features, sensitive migrations, code-erosion reviews, prototype promotion, or recurring verification failures. Also use when explicitly invoked.
license: MIT
metadata:
  version: "1.0.0"
---

# Software Factory

Use one engineering loop to turn authorized work into a small, reviewable result that remains easy to extend. Preserve the product intent, existing contracts, and the user's control over consequential decisions.

## Choose the workflow

Read applicable repository and session instructions first. Establish what the user wants done and whether they asked for a plan, implementation, review, experiment, or process improvement. Select a planning mode independently of that intent.

| Mode | Typical work | Prepare before editing |
| --- | --- | --- |
| Quick | Clear local fix, copy or styling edit, easily reverted change | Inspect the affected behavior and choose its narrowest meaningful check. Keep the plan implicit. |
| Standard | Feature, nontrivial bug, change across cooperating modules | State acceptance criteria, trace the affected path, outline the change and verification. |
| Architecture | Data migration, authorization, public contract, cross-service change, high blast radius or costly reversal | Trace boundaries and data, compare viable approaches, cover compatibility, failure and recovery, and record important decisions. |

Use **expected pain = likelihood of rework × cost of rework** as a qualitative heuristic. Consider uncertainty, dependencies, consequence and reversibility. Raise the mode if inspection reveals wider effects. Read [expected pain](references/expected-pain.md) when the level of planning needs judgment.

### Load references by need

The entrypoint is sufficient for quick changes. Open the smallest set of modules that changes your next action.

| Situation | Read as needed |
| --- | --- |
| New to the methodology or explaining the twelve factors | [Principles](references/12-factor-principles.md) |
| Bug, repeated CI failure, or unreliable check | [Forward and back pressure](references/forward-back-pressure.md) and [verification](references/verification.md) |
| Structural review, cross-module feature, new dependency | [Architecture integrity](references/architecture-integrity.md) and [anti-slop rules](references/anti-slop-rules.md) |
| UI acceptance, competing designs, state or service boundaries | [Visual alignment](references/visual-alignment.md) and applicable [verification](references/verification.md) |
| Migration, access control, public contract, significant rollback risk | [Expected pain](references/expected-pain.md), [architecture integrity](references/architecture-integrity.md), and [human judgment](references/human-judgment.md) |
| Prototype, rollout, controlled experiment, or prototype promotion | [Experimentation](references/experimentation.md) and the applicable [verification](references/verification.md) |
| Durable decision, cross-session handoff, or reusable evidence | [Unified forge](references/unified-forge.md) |
| Repeat failure across changes, or a request to improve the workflow | [Continuous improvement](references/continuous-improvement.md) |

## Work the loop

### 1. Intake and baseline

Treat a request, issue, alert, or feedback item as a source of intent. Establish scope and authority before taking action on it. Preserve the user's existing edits.

- Find the normal entry point, callers, data or API contracts, repository conventions and existing tests.
- Discover the package manager, supported commands, available environments and domain invariants relevant to the change.
- Define what acceptance looks like in observable terms. Reuse existing requirements, tests and decision records.
- For significant changes, capture a baseline of relevant behavior and structural signals. Record the checkout and local edit state so inherited failures stay attributable.
- Resolve uncertainty from repository and project evidence first. Ask for human alignment when a consequential choice remains ambiguous and a wrong decision is costly.

### 2. Plan and align

Plan the smallest coherent change. Identify what callers depend on, which existing code owns the behavior, and which checks will catch likely regressions. Keep the plan in the conversation unless a durable record serves the work or project convention calls for one.

- For an architecture change, compare realistic options by compatibility, blast radius, operational burden, and recovery. When migrations matter, include rollout sequence, mixed-version behavior and recovery criteria.
- For visual or cross-boundary decisions, show the smallest representation that resolves the question. Match the medium to the decision and use the host's available preview tooling.
- For prototype work, define the question and the isolation boundary. Treat promotion as a separate change to the production contract.
- Use the [implementation plan](templates/implementation-plan.md) or [decision record](templates/architecture-decision.md) only if the task benefits from one.

### 3. Implement or review

Implement in small slices through the normal entry point. Reuse the existing source of truth and keep unrelated edits out of scope. Follow established module boundaries and interface conventions. Prefer direct code and remove obsolete paths when callers and scope allow it.

For review requests, inspect the diff and affected callers and return prioritized, actionable findings. Include file locations, impact and the evidence for each finding. Make edits when the request authorizes them.

Review the result for correctness and evolution. Look for duplicated business rules, gratuitous wrappers, dead branches, unsafe types, swallowed errors, hidden fallback behavior, and dependencies that add little value. Subtract a workaround when a scoped fix can address the cause.

### 4. Verify and correct

Choose checks that observe the failure modes in the acceptance criteria. Prefer native project commands and existing fixtures.

- Run relevant deterministic tests, type checks, lint, builds or contract checks and inspect their results.
- Reproduce bugs where feasible. Use a focused regression check when existing coverage would miss the failure.
- Inspect runtime behavior when it is available and in scope. A build, browser run, device run, CI check and production smoke test each support different claims.
- Compare the affected code to the baseline. Use automated signals as evidence for investigation. Judge duplication, abstraction and boundaries in context.
- Preserve test intent. Inspect unexpected failures before changing tests, suppressions, or assertions.

When an actionable check fails, identify whether the cause is your change, inherited behavior, tooling or the environment. Correct the root cause in scope, rerun the failing check, then repeat affected downstream checks. The default is three evidence-driven correction cycles for the same unresolved problem. Reassess sooner if results repeat or the approach stops yielding new evidence. A task-specific budget can override that default. Escalate the unresolved bit with the failed check, diagnostic evidence, and what would unblock it. Continue independent work that is still useful.

### 5. Close the loop

For significant work, assess each applicable gate against evidence. Apply a compact check for simple changes.

| Gate | What to establish |
| --- | --- |
| Intent | Acceptance criteria and scope are satisfied. |
| Architecture | Boundaries and canonical rules hold. Compatibility risks are accounted for. |
| Correctness | Changed behavior and relevant failure cases are covered. |
| Maintainability | New complexity, duplication and dependencies have a reason. |
| Security | Relevant access, input, secrets and data-handling constraints hold. |
| Evidence | Actual checks, environments, failures and gaps are clear. |
| Human review | Material choices and open risks are easy to inspect. |

Use **PASS**, **FAIL**, **NOT RUN**, or **NOT APPLICABLE** for reported gates and checks. Attach concrete evidence to PASS. State why a meaningful check could not run or why a gate does not apply. Report limitations where they affect the user's decision. For substantial work, use the [verification report](templates/verification-report.md). For an authorized PR, adapt the [PR template](templates/pull-request.md) to the repository's own convention.

If a repeat failure exposes a durable improvement, identify the mechanism that would prevent it and implement it only within scope. Keep the authoritative record in the existing project system. Use a [session learning](templates/session-learning.md) when it has a clear future reader.

## Apply the workflow to the requested outcome

### Local changes and regressions

Use Quick when you can trace the effect locally. Read the edited component or function and the nearest relevant caller or test. A copy change may affect an accessible name, snapshot, or translation key. Update the expected behavior only when the change intentionally alters it.

For a regression, capture the input, normal entry point, and observable failure. Use a focused failing check if existing coverage cannot reproduce it. Fix the behavior at its owner and check that the same path succeeds afterward. Preserve related behavior that already works.

### Cross-module features

Follow the user action or external request to its result. State what the caller should see on success and on relevant failure. Choose the source of truth before adding a second entry point. Extend the existing integration when practical and keep test fixtures representative of real calls.

When a feature adds a control or state transition, inspect the actual interaction when available. Verify the user gets useful feedback under slow or failing conditions when those conditions matter to the feature. Keep the acceptance criteria and verification artifacts scoped to the paths the change affects.

### Migrations and sensitive contracts

Map old and new readers and writers, persisted data, access boundaries and the application order. Decide how mixed versions coexist. Look for a safe way to identify completion, retry partially applied work, and detect invariant violations before changing exposure.

Use a disposable environment for rehearsal. Explain when reverting application code is safe, when data recovery is needed, and when a roll-forward is preferable. Consult the project security or migration expertise where it adds material evidence. Ask about an unresolved consequential choice before the dependent action, then continue unrelated preparation.

### Structural and PR review

Identify what changed and what previously owned it. Follow callers before suggesting an abstraction, deletion or reuse. Separate a demonstrated divergence from a suspected future maintenance cost. Prioritize findings by impact and confidence, and cite code or observation a maintainer can inspect.

Use passing functional tests to corroborate behavior and compare the diff against project architectural rules separately. Review claims and verification gaps belong beside the finding they affect.

### Repeated failures and experiments

For repeated CI or verification failures, compare command, environment, target revision and first actionable error across attempts. A retry makes sense when conditions changed or the failure is demonstrably transient. Record a durable improvement when one concrete check or contract would prevent recurrence.

For a prototype, isolate the question under test and observe the result. For an experiment that changes exposure, establish success, rollback and cleanup before release. For promotion, reassess the prototype at the real production boundary, including data, access, user-facing errors and operational ownership.

## Evidence examples

Use a brief summary for simple work. When significant work has multiple evidence tiers, surface them independently.

| Outcome | Appropriate evidence |
| --- | --- |
| Copy edit complete | Affected component or accessibility check passed on the edited path |
| Regression corrected | The same reproducer failed before and passed after, where reproducible |
| Runtime behavior verified | Named interaction observed on the stated browser, emulator or physical device |
| Migration verified in rehearsal | The stated mixed-version, retry or recovery scenarios passed on disposable data |
| Hosted checks green | The relevant jobs succeeded on the exact revision |
| Deployment verified | The released target served the checked behavior or artifact |

A concise report starts with the result, then the checks and any gap that affects acceptance. Use the full evidence template when future reviewers will need to reconstruct the decision or verify a rollout.

## Compose with local skills

Find specialists in the current harness inventory, resolve their actual paths using local discovery, and read only the ones needed for this task. Load at most one per responsibility unless there is a concrete coverage gap.

| Responsibility | Installed examples to resolve if available |
| --- | --- |
| Structural discovery | codebase-memory or repository-specific tooling |
| Architecture, API contracts, decisions | architect, api-and-interface-design, documentation-and-adrs |
| Implementation | frontend-ui-engineering, backend-developer, or the relevant stack specialist |
| Debugging and regression tests | systematic-debugging, debugging-and-error-recovery, test-driven-development |
| Review and security | code-review-and-quality, application-security, security-auditor |
| Visual explanations and UI verification | show-me-your-work, browser-testing-with-devtools, accessibility-tester |
| PR delivery and monitoring | create-pr, babysit-pr |

Software Factory owns planning proportionality, code-erosion checks and the verification loop. A specialist supplies focused technique. Engineering Master can surface Software Factory as a selectable methodology. When it already owns the workflow, apply the relevant planning and evidence guidance in the active phase using its selected specialists. Keep one task plan and one verification record. Use the current host's delegation and authorization rules.

## Permissions and evidence

Work within the user's requested scope and current session permissions. Start integrations, collect telemetry, store durable memory, publish, merge, deploy or run destructive operations only when authorized. Existing tools and safe test environments are the default. A missing tool changes the verification you can honestly claim.

Passing tests supports the checked behavior. Sustainable delivery also requires a codebase that a future maintainer can change and checks that catch the next regression. Optimize review for the few decisions and facts the human needs.

For source attribution and test instructions, see the [package guide](README.md).
