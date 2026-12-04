# Verify at the level of the claim

Map acceptance to observable behavior. Use existing project commands and safe fixtures. Preserve the distinction between source inspection, automated checks, local runtime, hosted CI, and deployed behavior.

| Change | Focused verification | Additional evidence when in scope |
| --- | --- | --- |
| Bug fix | Reproduce, run focused regression after correction, check adjacent behavior | Independent runtime path if the failure depends on environment |
| Backend | Exercise actual API contract, input, authorization and error cases | Integration or test database consistency, concurrency and retry |
| UI | Check build or component tests and actual changed interaction in a browser | Loading, empty and errors, responsive layouts, keyboard and accessibility |
| Mobile | Build and run relevant module or smoke checks | Emulator and physical-device observations reported separately |
| Migration | Rehearse against disposable representative data and mixed versions | Rollback drill, interrupted backfill resume and pre/post invariant checks |
| Review | Trace changed callers and corroborate findings | Run targeted checks where requested or necessary |
| CI or release | Read current result and failure logs for the exact target | Separate artifact, install, rollout and production evidence |

Name the command or action, checkout or target, environment, outcome and noteworthy gaps. Record applicable items as PASS, FAIL, NOT RUN, or NOT APPLICABLE. If a desired environment is missing, complete the available checks and mark the missing tier NOT RUN.

Using an inherited baseline failure requires comparable commands and evidence. Do not use a green build to infer runtime interaction, successful CI to infer deployment, or a passing test to infer an unchanged architecture.

Use the [verification report](../templates/verification-report.md) when evidence needs to outlive the session.
