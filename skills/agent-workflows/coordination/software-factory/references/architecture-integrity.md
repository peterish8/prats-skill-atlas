# Architecture integrity

Follow the behavior from its normal entry point through the owning module to any durable effect. Identify callers, source of truth, invariants, compatibility obligations and who owns validation. Consider retries, overlapping operations, partial failures and legacy data if the change crosses these boundaries.

For a significant change, capture the relevant baseline.

- Name the existing ownership boundaries and point to a canonical implementation.
- Record affected callers, contracts, dependencies and the worktree state.
- Note current known failures and objective metrics when available. Keep the scope small enough that before-and-after comparisons are meaningful.

Review after implementation.

- Does the feature extend the existing rule or create a competing rule?
- Has one side effect gained two owners?
- Is new indirection serving a real caller, simplifying an invariant or isolating a real boundary?
- Can retry or rollback repeat or undo side effects incorrectly?
- Does older data still reach the normal entry point correctly?
- Could the next plausible requirement be handled locally?

In review, show the specific evidence and likely impact. Treat line counts and complexity as signals. Prefer repairing the changed path over broad refactors. For slow-moving architectural decisions, use the [decision record](../templates/architecture-decision.md).
