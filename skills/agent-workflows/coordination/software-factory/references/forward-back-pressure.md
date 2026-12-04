# Forward and back pressure

Forward pressure is a meaningful work source such as a request, authorized backlog, alert or a failing check. Translate it into scope and an observable outcome. A signal alone grants no authority to start monitors, create jobs or ship changes.

Back pressure is feedback capable of correcting work. Choose project-native tests, checks, review or human approval according to failure mode and risk. Favor a fast, reliable signal near the implementation boundary. Reserve broader verification for meaningful affected paths.

For a failure, capture the first useful symptom. Determine whether it is attributable to the change, a known baseline, environment setup or an external service. Use the evidence to select the next correction. Rerun the relevant check after each correction and the affected verification after the fix. Stop repeating indistinguishable attempts. After the bounded loop, report the latest evidence and the remaining condition for completion.

For recurring cross-task failures, use [continuous improvement](continuous-improvement.md).
