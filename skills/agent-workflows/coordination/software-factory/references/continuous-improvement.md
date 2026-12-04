# Improve the next change

After a significant repeat failure, identify the first signal that would have caught it and the underlying condition that permitted it. Choose the least costly durable mechanism that addresses both.

- Wrong response shape becomes an executable contract or schema check.
- Repeated misuse at a boundary becomes a clearer API or a targeted native lint rule.
- An environment-dependent gap becomes a documented fixture or CI lane.
- Repeated inconsistent decisions call for an ADR or clarified ownership.
- A flaky check calls for an investigation of determinism before any retries are normalized.

Assess recurrence, false positives, maintenance cost and what evidence would prove the change works. Implement within the authorized scope or capture a concise follow-up. Do not rewrite global skill rules from one incident. Use the [session learning](../templates/session-learning.md) template if the record has a durable audience.
