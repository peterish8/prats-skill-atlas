# Report templates

List only skills you actually read, and only commands you actually ran.

## QUICK

```
Done: <what changed, file:line>
Check: <command or visual check> -> PASS | FAIL | SKIPPED (<why>)
```

## All other modes

```
Task: <one line>
Mode: <MODE> (<why, if not obvious>)

Skills loaded: <id>, <id>, ...
Skipped phases: <phase: reason>, or none

Changes:
- <behavior change, with file links>
Decisions:
- <decision and the trade-off, or ADR link>

Verification:
- Typecheck: PASS (<command>)
- Lint: PASS (<command>)
- Tests: FAIL (<command>; failing test and cause)
- Build: SKIPPED (<reason>)
- Browser/device: PASS (<interaction, environment>) or UNVERIFIED (<missing runtime>)
- Hosted CI / deployment: <status and exact revision or target when relevant>
- Security: UNVERIFIED (<what would verify it>)
- Evals: PASS (<suite, trials, baseline vs candidate>)   # AI mode

Not done / remaining risks:
- <open item, owner or next step>
```

Keep the report as long as the work warrants: a few lines for a contained BUILD, more for FULL. Put details in files (spec, ADR, eval results) and link them instead of pasting them.
