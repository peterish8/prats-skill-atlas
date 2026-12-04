# Anti-slop rules

Classify a finding by evidence and consequence. An objective violation of a supported contract or required policy can block completion. An existing configurable lint warning is a signal. An abstraction or boundary concern requires judgment about callers, ownership and change history.

| Inspect | What to verify | Useful enforcement |
| --- | --- | --- |
| Type escapes | Unsupported input reaches a trusted path | Existing type checker, boundary schema, targeted lint |
| Silent failure | Catch or fallback hides a failed operation | Failure-path test, structured validation |
| Duplication | Two paths implement the same domain rule and can diverge | Contract test over both entry points, import/boundary checks |
| Dead paths and layers | Branch, hook, fallback or wrapper has no justified behavior | Usage search, compiler signal, coverage, semantic review |
| Missing boundary checks | Access or input is assumed before validation | Negative authorization and validation tests |
| Dependency or size growth | Added cost solves a real demand | Scoped diff, native complexity report, reviewer judgment |

Use repository ESLint, Oxlint, TypeScript, Ruff, or an equivalent configured analyzer. Compare reports using identical commands, versions and configuration. If adapters can emit a normalized finding list, [baseline-diff.py](../scripts/baseline-diff.py) identifies added and removed finding counts without counting line moves as new violations. It cannot attribute adjacent edits to a particular author or judge a finding's impact.

Assess suppressions individually. A documented narrow exception can be appropriate at a boundary with independently validated data. Broad suppression, junk comments, fake implementations and unnecessary defensive branches hide behavior. Replace them with direct design where the task applies.

Before proposing a permanent rule, identify repeated evidence, write passing and failing examples, and check false positives on representative code. Follow the project's normal workflow for changes to shared lint or CI policy.
