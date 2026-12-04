# Twelve factors

This is the supplied brief's operational reconstruction of Dex Horthy's talk. See [source attribution](../SOURCES.md) for the distinction between source material and local workflow design.

| Factor | Practice | Observable outcome |
| --- | --- | --- |
| 1. Forward and back pressure | Turn authorized feedback into bounded work, then iterate against checks | Acceptance and a feedback loop exist for the change |
| 2. Know your enemy | Inspect erosion alongside correctness | Review catches duplication, dead paths and boundary drift even when tests pass |
| 3. Plan before building | Trace real callers and establish acceptance first | Changes fit the normal entry point and existing contracts |
| 4. Avoid overplanning | Allocate effort by likely cost of rework | Quick edits stay quick, consequential changes get recovery planning |
| 5. Align visually | Pick the representation that exposes the decision | Reviewers can see a proposed state flow, contract or interaction |
| 6. Give agents ways to test | Observe behavior directly in the best available environment | Claims name the exact check and its evidence tier |
| 7. Use deterministic enforcement | Encode recurring objective failures in native verification | Regressions are detected consistently with actionable feedback |
| 8. Use disposable prototypes | Isolate short-lived experiments and explicitly review promotion | Prototype assumptions and shortcuts stay visible |
| 9. Enable controlled experimentation | Define hypothesis, exposure, safety signals and rollback | Each experiment ends with an adopt, iterate or remove decision |
| 10. Compound improvements | Fix the mechanism behind repeat failures | The next change benefits from a stronger guard or clearer contract |
| 11. Unify the forge | Keep authoritative work and decisions in existing systems | Future maintainers can follow stable links and avoid conflicting records |
| 12. Own project verification | Identify domain invariants and choose matching checks | Evidence addresses the product's actual definition of correctness |

Human judgment applies across all factors. Bring forward unresolved product choices or consequential trade-offs when the human can change the outcome.
