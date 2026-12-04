# planning/project-planning

Skills in this category: 14

| Skill | Available in | Description |
| --- | --- | --- |
| `plan-day` | Claude, Codex | Plans the user's day into today's Obsidian daily note so the tasks show up live in the Notch app (their Dynamic-Island-style notch). Reads the notch settings in %APPDATA%\Notch\todo.json, finds or creates today's daily note, and writes a timed task list under the "## Plan" heading in the exact markdown the notch parses. Use when the user says "plan my day", "plan today", "schedule my day", "/plan-day", "put my day in the notch", or asks for a to-do list for today. |
| `planning-and-task-breakdown` | Claude, Codex, Agents | Breaks work into ordered tasks. Use when you have a spec or clear requirements and need to break work into implementable tasks. Use when a task feels too large to start, when you need to estimate scope, or when parallel work is possible. |
| `precision-plan` | Claude, Codex, Agents | Write an implementation plan so exact that a small or cheap coding agent (Codex mini, Haiku, a "luna" worker) can build it with the precision of a top model. Grounds every instruction in the real code, settles decisions with reasons, simulates any formula before committing to it, and writes GSD-format phases and plans with files, signatures, tests and done-checks. Asks one question first: Less, Medium or More detail. Use when the user says "precision plan", "detailed plan any agent can code", "plan so a normal agent codes like Opus", "GSD-style plan", "hardened implementation plan", or invokes /precision-plan. |
| `product-manager` | Claude, Codex, Agents | Use this agent when you need to make product strategy decisions, prioritize features, or define roadmap plans based on user needs and business goals. |
| `product-to-launch` | Claude, Codex, Agents | Run a product from canonical scope through architecture, implementation, verification, deployment, marketing, and sales. |
| `request-refactor-plan` | Claude, Codex, Agents | Create a detailed refactor plan with tiny commits via user interview, then file it as a GitHub issue. Use when user wants to plan a refactor, create a refactoring RFC, or break a refactor into safe incremental steps. |
| `scaffold-exercises` | Claude, Codex, Agents | Create exercise directory structures with sections, problems, solutions, and explainers that pass linting. Use when user wants to scaffold exercises, create exercise stubs, or set up a new course section. |
| `seo-plan` | Claude, Codex, Agents | > |
| `to-issues` | Claude, Codex, Agents | Break a plan, spec, or PRD into independently-grabbable issues on the project issue tracker using tracer-bullet vertical slices. Use when user wants to convert a plan into issues, create implementation tickets, or break down work into issues. |
| `to-prd` | Claude, Codex, Agents | Turn the current conversation context into a PRD and publish it to the project issue tracker. Use when user wants to create a PRD from the current context. |
| `to-questionnaire` | Claude, Codex, Agents | Turn a decision you can't fully answer into a questionnaire for someone else to fill in. |
| `to-spec` | Claude, Codex, Agents | Turn the current conversation into a spec and publish it to the project issue tracker: no interview, just synthesis of what you've already discussed. |
| `to-tickets` | Claude, Codex, Agents | Break a plan, spec, or the current conversation into a set of tracer-bullet tickets, each declaring its blocking edges, published to the configured tracker (edges as text in one file per ticket locally, or native blocking links on a real tracker). |
| `writing-plans` | Claude, Codex, Agents | Use before Toolcraft code changes once the product behavior or approved spec is clear. |
