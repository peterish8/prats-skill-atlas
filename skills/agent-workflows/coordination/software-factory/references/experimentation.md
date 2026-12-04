# Prototypes and experiments

## Prototype

State the question, time or scope limit, isolation boundary, and what observation would answer it. Use a branch, local sandbox or clearly isolated component with synthetic data and scoped dependencies where appropriate. Record shortcuts that would affect a production user. Decide whether to discard, keep as a reference, or propose promotion.

For promotion, inspect prototype assumptions against real callers and data. Reuse the sound parts. Address authorization, failure behavior, quality checks, observability, dependency ownership and release safety through the normal production entry points. Retest with production-representative safe fixtures.

## Controlled experiment

Record the hypothesis, success metric and countermetrics, cohort or exposure conditions, observation window, owner, rollback threshold and cleanup condition. Use the project's existing flags or rollout controls. Collect only authorized telemetry. Establish how to compare observations and account for misleading changes in traffic or instrumentation.

Conclude with adopt, iterate or remove. Arrange flag removal and abandoned code cleanup through scoped, authorized work.
