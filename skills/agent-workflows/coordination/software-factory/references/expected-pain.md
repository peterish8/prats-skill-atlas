# Expected pain and planning

Estimate the likelihood and cost of rework qualitatively. Unclear requirements, unfamiliar dependencies, multiple write paths and unstable integrations raise likelihood. Data loss, public compatibility, downtime and multi-team coordination raise cost. A reversible experiment or compatible incremental rollout reduces cost.

| Signal | Low | Medium | High |
| --- | --- | --- | --- |
| Reach | One local behavior | Cooperating modules | Public, multi-tenant or cross-service |
| Undo | Straight revert | Coordinated revert or compatibility period | Data recovery, irreversible write or exposed change |
| Certainty | Clear behavior and verification | Some assumptions to confirm | Material uncertainty or a weak way to verify |

Choose Quick when risks stay local and low. Choose Standard for ordinary cross-module work with clear contracts. Choose Architecture for high-consequence failure even when the implementation is small. Revisit the mode if inspection reveals new risks.

For Architecture mode, name the invariants, realistic alternatives, trade-offs, failure detection and recovery. A migration plan should account for data shape, staged compatibility, backfill idempotency, safe retries and the point at which rollback becomes unsafe. Record a durable decision only when someone will need to understand it again.

Use an existing spec, issue, ADR or plan as the starting point. Choose the [plan template](../templates/implementation-plan.md) or [ADR template](../templates/architecture-decision.md) when useful.
