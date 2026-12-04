# Routing rules

## Contents
- Mode signals
- Selection heuristics
- Stack gating
- Worked examples

## Mode signals

Classify by what must be true when the work is done, not by the words used.

| Mode | Strong signals | Not this mode when |
|---|---|---|
| QUICK | One file or a few lines; copy, styling, config value, rename, obvious one-line fix; no new behavior contract | The "small" fix touches auth, money, data migration or shared contracts |
| BUILD | New capability, endpoint, screen, integration or behavior change in an existing codebase | No code will be written (DESIGN) or it starts from no product at all (FULL) |
| DESIGN | "Design", "architecture", "how should we", "scale to", technology choice, ADR; output is a document or decision | The user wants it built now and the design is small enough to settle inline (BUILD) |
| DEBUG | Something that worked is broken, an error, failing or flaky test, incident, unexpected result, slowdown | The behavior is missing rather than broken (BUILD) |
| REVIEW | Review, audit, assess, "what's wrong with", a PR link or diff; output is findings | The user asked for fixes as well (REVIEW first, then BUILD or DEBUG for agreed items) |
| AI | The deliverable involves an LLM call, agent, tool calling, RAG, prompts, MCP, or measuring model behavior | An LLM is only used to write the code (that is ordinary BUILD) |
| SHIP | CI/CD, deploy, release, rollback, environment config, production migration, launch checklist | Code changes are still being designed or built |
| FULL | New product or large initiative from idea to production across many domains | Any single phase is the real request |

Start with the smallest mode that fits the outcome. Increase planning depth when uncertainty, dependency reach, or the cost of reversal increases. A one-line access rule can require DESIGN followed by BUILD. A localized regression can stay in DEBUG with a focused reproducer. Say when you change mode.

## Selection heuristics

1. Core skills of the mode are the default; drop one only with a reason (for example no behavior change, so no TDD).
2. Add a domain skill when the task touches that domain's responsibility and the skill's `notApplicableWhen` does not match.
3. Prefer the primary skill for a responsibility. Use an optional alternative when the primary lacks something specific you need, never both by default.
4. Do not add a skill "to be safe". Each extra SKILL.md costs context and attention.
5. Respect `maxSkills` for the mode; if the task genuinely needs more, split it into phases and load per phase.
6. Load companions only when the current step needs them; `em resolve` lists them as "consider", not as required.
7. Security skills are not optional when the change touches authentication, authorization, user input handling, secrets, file upload, payments or LLM tool access.
8. AI mode always includes evaluation: at least `evals-start`, plus `agent-and-tool-evals` when there is a baseline to protect.

## Stack gating

Skills with a `stack` field apply only when intake or the code shows that technology:

| Stack signal | Skills it unlocks |
|---|---|
| Postgres (pg, Prisma or Drizzle with postgres, Supabase) | supabase-postgres-best-practices, sql-optimization-patterns |
| Supabase | supabase |
| React or Next.js | vercel-react-best-practices, vercel-composition-patterns, react-state-management, vercel-react-view-transitions |
| React Native or Expo | vercel-react-native-skills |
| TypeScript | typescript-advanced-types |
| Go / Python / Rust or C++ | go-concurrency-patterns / async-python-patterns / memory-safety-patterns |
| Docker / Kubernetes / GitHub Actions | docker-and-containers / k8s-manifest-generator / github-actions-templates |
| LangChain or LangGraph | langchain-architecture |
| promptfoo, or the user picks it | promptfoo-evals, promptfoo-provider-setup, promptfoo-redteam-setup, promptfoo-redteam-run |

For a datastore with no dedicated skill (Convex, MongoDB, DynamoDB, Firestore), use `database-design` plus the official docs (`source-driven-development`).

## Worked examples

**"Build a scalable authentication system for my SaaS app"** -> BUILD (DESIGN first if no auth approach exists yet).
Select: spec-driven-development, auth-implementation-patterns, tenant-isolation-and-authz, database-design, api-and-interface-design, security-and-hardening, plus core incremental-implementation, test-driven-development, verification-before-completion; code-review-and-quality at the review phase. Not: RAG, animation, Kubernetes, load testing.

**"Fix this button's padding"** -> QUICK. Select nothing, or frontend-ui-engineering if the styling system is unfamiliar. Check visually. Not: TDD, specs, security, reviews.

**"Design a system that handles one million users"** -> DESIGN. Select: system-design, capacity-estimation, distributed-systems-patterns, database-design, resilience-patterns, documentation-and-adrs.

**"Our checkout sometimes charges twice"** -> DEBUG. Select: systematic-debugging, concurrency-engineering, api-reliability (idempotency), verification-before-completion.

**"Review this PR"** -> REVIEW. Select: code-review-and-quality, plus security-and-hardening when the diff touches input, auth or secrets, plus the stack skill for the diff's main technology.

**"Improve my RAG pipeline's accuracy"** -> AI. Select: evals-start, error-discovery, evaluate-rag, rag-implementation, hybrid-search-implementation when retrieval is the weak part, agent-and-tool-evals for the baseline.

**"Set up CI/CD and deploy"** -> SHIP. Select: ci-cd-and-automation, shipping-and-launch, verification-before-completion, github-actions-templates on GitHub, secrets-management. Do not deploy without the user's go-ahead.

**"Build an AI notes app from scratch"** -> FULL. Phases load in order: mvp-scoping, spec-driven-development, system-design, database-design, api-and-interface-design, planning-and-task-breakdown, frontend-ui-engineering, agent-harness-design, agent-and-tool-evals, then core implementation, review and shipping skills. Load each phase's skills when that phase starts.
