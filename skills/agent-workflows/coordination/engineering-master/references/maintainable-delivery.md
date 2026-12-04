# Maintainable delivery

Use this guide for significant structural work, promotion, rollout, or repeat failures.

## Establish and compare a baseline

Use the normal entry point to trace callers, write paths and the source of truth. Record check results and any existing local edits that could affect comparison. Keep the record in the current issue, plan or review when practical.

After the change, compare ownership, affected callers, dependencies and failure behavior. Verify that earlier requirements still work. For recurring objective issues, reuse the project's deterministic analyzer or add a focused check when the task calls for it. Treat diagnostic counts as review signals and inspect the code behind them.

## Verify at the level of the claim

Choose evidence by the failure mode. A regression needs a reproducer where practical. A UI or mobile interaction needs an observation in a suitable runtime when accessible. A migration needs disposable representative data, mixed-version checks, safe retry and a recovery decision. Report gaps against the specific acceptance criterion.

Use a compact diagram, table, mockup or preview when it can settle a design or review question. Label proposed behavior and observed behavior clearly.

## Isolate experiments and plan promotion

Define the question, scope, and observable result before building a disposable prototype. Isolate it from production callers and data. Record shortcuts a promotion would need to address.

When promoting, exercise real entry points, access control, error paths and persistence with safe fixtures. For an authorized staged rollout, use existing flags and define exposure, success and safety signals, rollback criteria, and cleanup ownership. Close with a decision to adopt, iterate or remove.

## Prevent repeated failures

Capture the first actionable symptom and identify why the existing process missed it. Choose the smallest reliable prevention, such as a regression test, type or schema contract, focused lint rule, or documented fixture. Check that the prevention catches the original case. Record durable findings where maintainers already look.

This guide adapts practices from Software Factory and Dexter Horthy's [AI Engineer talk](https://ai.engineer/code/2026/talks/dexter-horthy).
