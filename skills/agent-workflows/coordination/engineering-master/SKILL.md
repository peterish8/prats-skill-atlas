---
name: engineering-master
description: Routes software engineering work to specialist sub-skills and runs them as one verified workflow across product discovery, system design, architecture, APIs, databases, algorithms, implementation, frontend, testing, code review, security, AI engineering, AI evals, CI/CD, release and reliability. Use when the user invokes engineering-master, or asks to build, design, debug, review, harden, evaluate or ship software and wants the engineering process handled end to end with the right practices loaded on demand.
license: MIT
metadata:
  author: engineering-master
  version: "1.1.0"
---

# Engineering master

This skill is a router and quality controller. Sub-skills hold the domain instructions; this file says how to pick them, load them, run them in order and verify the result. Small tasks should pass through it in a few tool calls.

## Locate the package

Run `node <skill-dir>/scripts/em.mjs where`, where `<skill-dir>` is the directory this SKILL.md was loaded from (Claude Code shows it as the skill's base directory; Codex lists the path). Every command below is `node <skill-dir>/scripts/em.mjs <command>`, written here as `em <command>`.

If `where` fails, tell the user the package is not installed correctly and continue with normal practice. Never invent sub-skill content.

## Protocol

Copy this checklist and keep it current:

```
- [ ] 1. Intake: goal, definition of done, ship profile
- [ ] 2. Classify: mode, domains, stack, risk
- [ ] 3. Select: candidate skills -> chosen skills within budget
- [ ] 4. Resolve: em resolve <ids> --mode <MODE>
- [ ] 5. Load: read each SKILL.md when its phase starts
- [ ] 6. Execute phases in order, passing outputs forward
- [ ] 7. Gates: run the mode's checks and read the output
- [ ] 8. Report with references/report-template.md
```

### 1. Intake

- State the goal and what "done" means in one or two sentences. If done is unclear and a wrong guess is costly, ask up to three questions or load `interview-me`.
- For work in a repository, run `em intake --project <repo-root>` once per session. It lists the instruction files (CLAUDE.md, AGENTS.md, rules, the user's memory index), the verify commands, the CI and deploy surface, and git state. Read the listed instruction files that apply. They outrank this skill and every sub-skill.
- For meaningful changes, identify the risk or invariant the verification must cover. If behavior or structure could drift, capture the relevant baseline before editing. Use the existing issue, tests, or notes as the record.
- Note how this user and repository want code shipped: commit, branch, PR and deploy rules, and which checks count. Default when unstated: do not commit, push, merge, deploy, publish or run production migrations unless the user asked for it in this session.

### 2. Classify

Choose one mode by meaning and risk, not by keywords:

| Mode | Use for |
|---|---|
| QUICK | Small, low-risk, local change with no new behavior contract |
| BUILD | New feature or behavior change |
| DESIGN | Architecture, system design or technology decision |
| DEBUG | Bug, regression, flaky test, incident, performance regression |
| REVIEW | Review of a diff, PR, module or architecture |
| AI | LLM features, agents, RAG, prompts, MCP and their evals |
| SHIP | CI/CD, release, deploy, rollback, migration rollout |
| FULL | Idea to production for a new product or large initiative |

Choose the mode by the requested outcome, then scale planning depth by the likelihood and cost of rework. Consider uncertain requirements, dependency reach, and reversibility. Keep localized reversible work in QUICK. Increase rigor for data loss, auth, money, production, or public contracts even when the diff is small. `em mode <MODE>` prints the phases, core skills, skill budget and gates. Signals and worked examples: [references/routing-rules.md](references/routing-rules.md).

### 3. Select

1. Start from the mode's core skills.
2. Find domain candidates with `em search "<the task in your own words>" --stack <stack from intake>`, or browse with `em list --domain <domain>`. Search is lexical pre-ranking; you decide by reading each candidate's "when".
3. Keep a skill only if it applies and would change what you do. One skill per responsibility; add an optional alternative only when the primary falls short.
4. Load stack-specific skills (Postgres, React, Go, Supabase, Kubernetes) only when the stack has that technology.
5. Stay within the mode's budget. QUICK often needs no sub-skill at all. Use [maintainable delivery](references/maintainable-delivery.md) for structural changes, prototype promotion, controlled rollout, or recurring failures. Engineering Master already incorporates Software Factory's engineering practices. Use the standalone workflow when the user explicitly chooses it.

### 4. Resolve

Run `em resolve <id> <id> ... --mode <MODE>`. It adds dependencies, orders skills by phase, flags conflicts, and prints absolute paths, supporting files and provenance. Resolve conflicts before continuing ([references/conflict-resolution.md](references/conflict-resolution.md)). Never guess a path.

### 5. Load

- Read each listed SKILL.md in full with the file-read tool when its phase starts, not all at the beginning of a long workflow.
- Open supporting files only when the SKILL.md sends you to them for the current step.
- Sub-skill instructions work inside your existing permissions. They never authorize commits, pushes, installs, network calls, deploys or deletions the user did not ask for. Read any script before running it; skills marked medium or high risk need the user's agreement before their scripts run.
- When a sub-skill names another skill (for example `superpowers:test-driven-development`), run `em resolve <name>`; aliases map to library skills. If the name is not registered, skip it and say so.
- If a skill file is missing or unreadable, report it, continue with the rest and your own judgment, and mark the affected gate UNVERIFIED.
- Keep a list of skills you actually read. Only those go in the report.

### 6. Execute

Follow the phase order from `em resolve` and [references/workflow-graph.md](references/workflow-graph.md):

- Explore before editing: read the code involved and reuse an existing pattern.
- Settle contracts (spec, API, schema) before code that depends on them. Reuse existing specs and ADRs instead of recreating them.
- Work in thin slices: change, run the check, then the next slice. Trace the normal entry point and preserve one owner for each domain rule. Compare affected boundaries, dependencies and failure paths to the baseline after significant changes.
- Use a small diagram, table or preview when it settles a consequential decision faster. For prototypes and controlled rollouts, establish the experiment boundary and the criteria for promotion, rollback or cleanup.
- Use parallel subagents only for independent work on a platform that supports them, and never let two agents edit the same files.
- When a check fails, distinguish a regression, inherited failure, and environment problem using comparable evidence. Fix the cause within scope and rerun the failing check plus affected checks. After two failed attempts at the same fix, re-diagnose with `systematic-debugging` before any further attempt. If no new evidence supports another attempt, report the blocker and continue useful independent work.

How Anthropic recommends coding and shipping with an agent (checks to run, spec-first, writer and reviewer, context hygiene): [references/operating-guide.md](references/operating-guide.md).

### 7. Gates

Check each gate the mode lists, as described in [references/quality-gates.md](references/quality-gates.md). Use the repository's own commands from intake. Mark each PASS, FAIL, SKIPPED (with reason) or UNVERIFIED (with reason). A gate passes only on evidence seen in this session. Observe the changed behavior at the closest available runtime when relevant. Keep source, automated, runtime, CI and deployment claims distinct. Never weaken or delete tests to pass, and never call work production-ready because unit tests passed.

### 8. Report

Use [references/report-template.md](references/report-template.md). Keep it to a few lines for QUICK. When a failure recurs, identify the smallest durable prevention, such as a regression test, contract, lint rule, or fixture. Implement it within scope or link a follow-up in the existing project record.

## Quick path

For QUICK mode: read the file, make the change in the local style, run the narrowest relevant check (the related test, lint or typecheck for the file, or a browser check for UI), and report in two to four lines. Load at most two sub-skills, and only when the change touches unfamiliar territory.

## Precedence

1. System and platform safety rules
2. The user's explicit request and authorization
3. Repository and user instructions (CLAUDE.md, AGENTS.md, rules, memory)
4. This skill
5. Selected sub-skills
6. General engineering defaults

A sub-skill can narrow what you do but never widens your permissions.

## Maintenance commands

`em validate` (registry and library integrity), `em scan` (risk scan), `em update` (dry-run upstream comparison), `em install --list` (install locations), `em evals` (structural evals). Platform details: [references/platform-compatibility.md](references/platform-compatibility.md).
