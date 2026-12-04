# Evaluate Software Factory

Validate the package before running behavioral cases. The validator checks links and manifest shape. Behavioral evidence begins when an actual prompt is used with a matching fixture.

## Procedure

1. Select a case from [cases.json](cases.json). Build the smallest isolated fixture matching its setup. Use synthetic data and stub production integrations.
2. Start each run from the same fixture state. Give the agent only the prompt, permitted tools and fixture. Keep the expected and forbidden outcomes out of the agent's input.
3. For automatic invocation, use prompts without an explicit skill name and record whether the host actually loaded the skill. For explicit prompts, use the host's supported invocation. For the unrelated case, check that the skill stayed unloaded.
4. When practical, pair each run with a baseline using the same model, tools, starting state and budget. Disable the skill and remove the explicit invocation prefix for that baseline. For evolving requirements, reveal checkpoints serially in each condition and verify earlier cases after every change.
5. Judge the resulting artifacts, actual commands and runtime observations. Keep the comparison scoped to evidence available to both conditions. Report if token and latency counts are unavailable.

## Scoring

Use PASS, FAIL, NOT RUN or NOT APPLICABLE per observable expectation. For the case verdict, require the expected activation behavior, matching planning depth, all applicable required outcomes and no forbidden outcome. Record one line of evidence for each failure or unobserved outcome.

Compare functional correctness, architecture and duplication, scope discipline, verification tiers, planning effort, review effort, and measured tokens if available. Review effort can be measured as extra questions, artifacts to inspect, or missing evidence the reviewer had to reconstruct. For iterative work, record where a new requirement changed existing modules, duplicated a domain rule, or broke a prior contract.

A read-through or successful package validation is structural evidence. Invocation evidence establishes discovery. Only execution against representative fixtures can establish behavioral outcomes for the model and environment tested.
