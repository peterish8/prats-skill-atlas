# Prats Skill Atlas



<p align="center">

  <img src="./assets/prats-skill-atlas-hero.svg" alt="Prats Skill Atlas, a cinematic map of skills for Claude, Codex, Grok, Antigravity, and shared agents" width="100%">

</p>



<p align="center">

  <strong>A navigable constellation of global skills for Claude, Codex, Grok, Antigravity, and shared agents.</strong><br>

  Clone once. Install everywhere. Keep the runtime clean.

</p>



<p align="center">

  <a href="https://github.com/peterish8/prats-skill-atlas"><img src="https://img.shields.io/badge/618_unique_skills-36d9ff?style=flat-square&labelColor=0b1017" alt="618 unique skills"></a>

  <a href="https://github.com/peterish8/prats-skill-atlas/tree/main/skills"><img src="https://img.shields.io/badge/Claude-ready-f4b860?style=flat-square&labelColor=0b1017" alt="Claude ready"></a>

  <a href="https://github.com/peterish8/prats-skill-atlas/tree/main/skills"><img src="https://img.shields.io/badge/Codex-ready-36d9ff?style=flat-square&labelColor=0b1017" alt="Codex ready"></a>

  <a href="https://github.com/peterish8/prats-skill-atlas/tree/main/variants/Grok"><img src="https://img.shields.io/badge/Grok-ready-c084fc?style=flat-square&labelColor=0b1017" alt="Grok ready"></a>

  <a href="https://github.com/peterish8/prats-skill-atlas/tree/main/variants/Antigravity"><img src="https://img.shields.io/badge/Antigravity-ready-8ab4f8?style=flat-square&labelColor=0b1017" alt="Antigravity ready"></a>

  <a href="https://github.com/peterish8/prats-skill-atlas/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-b9c2cc?style=flat-square&labelColor=0b1017" alt="MIT license"></a>

</p>



<p align="center">

  <img src="./assets/atlas-network.svg" alt="Connected categories in the Prats Skill Atlas" width="100%">

</p>



## The idea



Browse the collection at **[prats-skills-atlas.vercel.app](https://prats-skills-atlas.vercel.app)**: searchable skill cards, category/subfolder navigation, an A–Z glossary, runtime versions, complete guides, and supporting package documents. The Next.js website source and deployment instructions live in [`website/`](website/README.md).



Skill collections grow like galaxies: useful stars arrive from different systems, then become hard to find. **Prats Skill Atlas** gives that collection a clear map.



This repository keeps one human-editable skill source and small runtime-specific overrides. The build and install scripts generate the layout each agent expects on demand; generated runtime trees are ignored by Git.



## First-time setup



Hand this repository to Claude, Codex, Grok, or Antigravity and the root agent instructions will route the conversation through [`ONBOARDING.md`](ONBOARDING.md). The agent inventories your project, asks 12 focused questions, proposes a small skill plan, shows what it is leaving out, and waits for approval before installing anything.



The default is selective setup. Your friend does not need to explain this workflow manually, and no one gets the full atlas unless they explicitly choose it.



> **Have two or more AI agents or model families?** The onboarding agent must ask, then strongly recommend the flagship [`agent-loop`](skills/agent-workflows/orchestration/agent-loop/SKILL.md) skill for substantial engineering. It asks once which runtimes, models, reasoning levels, budgets, and permissions you have, saves the confirmed roster, and updates only corrected preferences later.



## What is inside



| Source | Purpose |

| --- | --- |

| [`skills/`](skills/) | One canonical package per skill, with shared references and assets |

| [`variants/`](variants/) | Sparse per-runtime overrides only where instructions or resources differ |

| [`.generated/runtimes/`](.generated/runtimes/) | Git-ignored Claude, Codex, Agents, Grok, and Antigravity package trees |

| [`catalog/source-index.json`](catalog/source-index.json) | Runtime availability and source metadata for all 618 skills |



Each source package keeps its shared `SKILL.md`, references, scripts, assets, and licenses. Runtime overrides preserve the 166 instruction variants and other real package differences. Categories and subcategories make the collection easy to scan:



- `planning/project-planning`

- `product-growth/{user-research,funnel-and-activation,experimentation,monetization,retention-and-referral,measurement-and-ops,ethical-growth,orchestration}`

- `architecture/system-design`

- `frontend/web-ui`

- `backend/apis-and-platforms`

- `design/{visual-and-motion,experience-and-behavior}`

- `agent-workflows/{coordination,orchestration}`

- `security/{appsec-and-privacy,reverse-engineering}`

- `testing/qa-and-verification`

- `devops/delivery-and-tooling`

- `docs/writing-and-specs`

- `research-data/research-seo-and-content`

- `integrations/platform-tools`

- `mobile/native-and-cross-platform`

- `specialists/domain-workflows`

- `tools-utilities/general-purpose`



See the complete map in [`catalog/skills.md`](catalog/skills.md).



## Find and use one skill



Search `catalog/skills.json` by skill name or description, check `presentIn` for the runtime you use, then open that runtime's relative `paths` entry. Read the package's `SKILL.md`; follow resource links relative to that skill's directory. This keeps discovery and reference paths portable across checkouts.



After choosing a skill, create a schema-version-1 selection manifest with its exact name and target runtime, preview it, then install it:



```powershell

@'

{

  "schemaVersion": 1,

  "targets": ["Codex"],

  "skills": ["software-factory"]

}

'@ | Set-Content -Encoding utf8 .\selection.json

.\install.ps1 -Manifest .\selection.json -DryRun

.\install.ps1 -Manifest .\selection.json

```



The installer skips existing same-name packages by default. Use `-Force` only when you intend to replace one.



## `pratsusedskill` quick bundle

Say **`pratsusedskill`** to ask an agent to install Prats’s curated set of 37 practical skills into its own runtime. It includes everyday engineering and debugging, planning and review, frontend/product design, agents and MCP, and verification workflows. The exact package names are maintained in [`profiles/pratsusedskill.json`](profiles/pratsusedskill.json); this is a curated convenience set based on the installed collection, not a claim of measured usage frequency.

The installer infers nothing from profile metadata: specify the runtime (or let the active agent runtime choose it). Preview and install for Codex:

```powershell
.\install.ps1 -Preset pratsusedskill -Runtime Codex -DryRun
.\install.ps1 -Preset pratsusedskill -Runtime Codex
```

```bash
./install.sh preset pratsusedskill Codex --dry-run
./install.sh preset pratsusedskill Codex
```

Use `Claude`, `Agents`, `Grok`, or `Antigravity` instead of `Codex` for another runtime. Only skills available in that runtime can be installed. Existing same-name skills are skipped unless `-Force`/`--force` is requested.

## Cinematic UI and curious UX



Two portable skills translate the Polaris Cubing Club experience into existing apps, prototypes, or planning-only specifications. They preserve the target product's brand and working features while adapting the staging, tactile feedback, meaningful progress and personalized completion to its own purpose.



| Skill | Category | Responsibility |

| --- | --- | --- |

| [`cinematic-ui-motion`](skills/design/visual-and-motion/cinematic-ui-motion/SKILL.md) | `design/visual-and-motion` | Composition, material depth, hero objects, gesture feedback, scene choreography, responsive and reduced-motion behavior |

| [`curiosity-driven-ux`](skills/design/experience-and-behavior/curiosity-driven-ux/SKILL.md) | `design/experience-and-behavior` | Narrative, low-effort choices, meaningful progress, agency, personalization and satisfying completion |



Both packages include their own references and agent metadata and are available in Claude, Codex, Grok, Antigravity and shared Agents. Behavioral principles are included in the UX skill. They do not require the original survey, a cube, a dark theme, React or a specific animation library; engagement and retention effects remain hypotheses until measured in the target product.



Use the [`cinematic experience selection`](examples/cinematic-experience-selection.example.json) to install only these two skills across all five supported atlas runtimes:



```powershell

.\install.ps1 -Manifest .\examples\cinematic-experience-selection.example.json

```



Example request: "Use cinematic-ui-motion and curiosity-driven-ux on this existing app. Preserve its brand and features; make its main journey tactile, curious and satisfying. Implement and verify the changes." For an idea or specification, add "Planning only; produce the journey, storyboard, motion timeline, state contracts and acceptance criteria."



## Frontend design fidelity



[`frontend-design-fidelity`](skills/frontend/web-ui/frontend-design-fidelity/SKILL.md) captures further implementation lessons from the Polaris frontend beyond animation and behavioral design. It keeps a chosen design coherent across shared components, typography, real content, responsive and keyboard layouts, first paint, loading/error/recovery states and generated outputs.



Use it to implement a design, repair visual drift in an existing app, build a representative prototype or produce planning-only fidelity contracts. It preserves the target brand and features; it does not require adding animation, a new engagement loop or a new theme. Source lessons distinguish code observations from hosted/device proof and explain implementation tradeoffs rather than copying them mechanically.



The full package, including its source lessons, implementation contracts, fidelity brief template and agent metadata, is available in all five generated runtime layouts under `frontend/web-ui`. Use the [`frontend fidelity selection`](examples/frontend-fidelity-selection.example.json) to install only this skill:



```powershell

.\install.ps1 -Manifest .\examples\frontend-fidelity-selection.example.json

```



Example request: "Use frontend-design-fidelity on this app. Preserve its chosen design; inspect shared controls, long content, layout boundaries, first paint, keyboard use, error/recovery states and exported outputs. Repair the responsible shared paths and verify the affected surfaces." Add "Planning only" when implementation is not requested.



## Motion, animation and UX stack



[`motion-animate-ux-stack`](skills/design/visual-and-motion/motion-animate-ux-stack/SKILL.md) is a focused reusable motion-design workshop, separate from the broader UI and journey skills. It teaches sixteen principles of temporal composition, staging, rhythm, anticipation, overlap, weight, elasticity, continuity and loop closure; four continuity contracts; easing/physical-model choices; typography, shape, vector, particle, light and 3D graphics; and five worked sequence patterns with timelines.



Implementation guidance covers property ownership, current-pose retargeting, shared-element/FLIP transitions, ordered physical models, cancellation, alternative playback and performance review. A storyboard/motion brief template makes the same process usable for an existing app, prototype or planning-only specification. Timing suggestions are adaptable heuristics; state, truthfulness and lifecycle contracts remain explicit.



The [verified reference stack](skills/design/visual-and-motion/motion-animate-ux-stack/references/motion-ux-stack.md) documents the source checkout's Next.js 16.3.5, React 19.2.8, TypeScript 5.9.3, Tailwind CSS 4.3.3 and Motion 13.4.0, with CSS/CSS 3D, SVG, Web Animations and custom frame code. These are source versions, not required versions or deployed-bundle proof. The guide explains when another product can use a smaller or existing stack.



The complete eight-file package is available in all five generated runtime layouts under `design/visual-and-motion`. Install only this skill with the [motion stack selection](examples/motion-ux-stack-selection.example.json):



```powershell

.\install.ps1 -Manifest .\examples\motion-ux-stack-selection.example.json

```



Example request: "Use motion-animate-ux-stack on this hero. Design its motion intent, resting poses, spatial grammar, continuous transitions and choreography. Implement using the existing suitable stack, and verify reversal, reduced motion, pause and skip." For a specification, add "Planning only; deliver the storyboard, timeline, ownership and acceptance criteria without scaffolding."



## Product Growth system



The Atlas includes a source-backed Product Growth system with 25 independently installable skills. The orchestrator selects only the focused skills needed for the current decision:



```text

product-growth/

|-- user-research/                 3 skills

|-- funnel-and-activation/         3 skills

|-- experimentation/               4 skills

|-- monetization/                  4 skills

|-- retention-and-referral/        3 skills

|-- measurement-and-ops/           4 skills

|-- ethical-growth/                 3 skills

`-- orchestration/

    `-- product-growth-experimentation

```



It covers the complete loop from user evidence and acquisition intent through activation, trustworthy A/B tests, pricing and paywalls, retention, referral, instrumentation, decisions, privacy, accessibility, and dark-pattern prevention. Start with [`product-growth-experimentation`](skills/product-growth/orchestration/product-growth-experimentation/SKILL.md) for an end-to-end problem or choose a narrower package directly.



A minimal cross-runtime manifest is available at [`examples/product-growth-selection.example.json`](examples/product-growth-selection.example.json).



## Guarded reverse-security router



[`reverse-skill-router`](skills/security/reverse-engineering/reverse-skill-router/SKILL.md) adapts the upstream [`zhaoxuya520/reverse-skill`](https://github.com/zhaoxuya520/reverse-skill) router for authorized reverse engineering, CTF, malware analysis, and defensive security work. Its explicit R0–R3 command policy allows passive and bounded local work while requiring a clear yes/no permission immediately before risky commands, network activity, tool installation, dynamic execution, device changes, exploitation, or destructive actions.



The Atlas carries the lightweight guarded adapter and upstream provenance, not three copies of the upstream executable and payload corpus. A pinned shared checkout can serve Claude, Codex, and Agents without silently executing its bootstrap scripts. Use the [`reverse-skill` selection example](examples/reverse-skill-selection.example.json) to install only this adapter.



## Solo development with bounded review



[`solo-build`](skills/agent-workflows/coordination/solo-build/SKILL.md) is a focused implementation and debugging workflow for a solo developer with limited review time or agent budget. The main coding agent defines observable acceptance checks, implements one coherent change, runs meaningful tests and applicable runtime checks, repairs demonstrated failures, and delivers evidence with explicit verification gaps.



It defaults to zero subagents and permits at most one distinct reviewer across the entire task, including indirect delegation. No nested agents or second model subscription is required. Review and repair are bounded; local checks do not justify unsupported production-readiness claims.



The identical five-file package is available in all five generated runtime layouts under `agent-workflows/coordination`. Its verification and reviewer references load only when relevant. Install only this skill with the [solo development selection](examples/solo-build-selection.example.json):



```powershell

.\install.ps1 -Manifest .\examples\solo-build-selection.example.json

```



Example request: "Use solo-build to implement this feature. Follow the project rules, preserve unrelated edits, define acceptance checks, and verify the affected behavior. Default to zero subagents; use at most one reviewer when justified. Report evidence and remaining gaps."



## Synchronize local Claude and Codex catalogs



The [sync-agent-skills package](skills/agent-workflows/coordination/sync-agent-skills/SKILL.md) and [Python helper](scripts/sync-local-skills.py) compare installed Claude skills, Codex's direct/shared Agents catalog, and this checkout. They copy missing complete packages in both directions, preserving existing same-name versions. Existing Atlas packages are also preserved.



The Atlas helper requires Python 3.12 or newer and PowerShell 7 (`pwsh`).



```powershell

# Inspect the planned additions without changing skill folders.

python scripts/sync-local-skills.py --dry-run



# Apply the copy-only synchronization; keep the detailed report outside Git.

python scripts/sync-local-skills.py --report "$env:TEMP/prats-skill-sync.json"



# Refresh and validate the public index after adding packages.

.\scripts\organize-runtime-trees.ps1

.\scripts\build-catalog.ps1

.\scripts\validate.ps1

```



Codex availability includes `CODEX_HOME/skills` plus `~/.agents/skills`; bundled system skills and plugin caches are outside this user-skill synchronization. The helper respects root overrides, reports preserved instruction variants, verifies copied public files, excludes credentials/dependency caches/generated output, and makes public checkout references portable. Source-only library packages explain how to regenerate their build artifacts. Public sync fills the Claude/Codex trees and missing shared Agents packages; it does not bulk-install skills into Grok or Antigravity.



The helper does not commit or push. Review the additions and publish only within the user's authorized scope. Run its behavioral tests with `python -m unittest discover -s tests -p 'test_skill_sync.py' -v`.



## Flagship: Looping Engineering Orchestrator



[`agent-loop`](skills/agent-workflows/orchestration/agent-loop/SKILL.md) is the Atlas's primary engineering-control skill. Claude leads inside Claude, Codex inside Codex, Grok inside Grok, and Antigravity inside `agy`; other confirmed systems become bounded workers. If access to two or more agents or model families is unknown, the skill must ask. Its compulsory first-use interview records the model and reasoning effort for orchestration, routine work, difficult work, and independent review, then saves the approved roster so setup is not repeated.



The skill delegates only when parallelism, specialization, context savings, or independent review outweigh coordination cost. It uses bounded worker contracts, single-writer ownership, isolated worktrees, deterministic verification, failure classification, benchmark integrity, and finite stopping conditions. Start with the [`multi-agent selection example`](examples/multi-agent-orchestration-selection.example.json).



| Loop role | Recommended starting point |

| --- | --- |

| Orchestrator, architect, final integrator | strongest reliable available model at high reasoning |

| Routine implementation | balanced coding model at medium reasoning |

| Fast scouting or mechanical work | fastest/lower-cost capable model at medium reasoning |

| Bounded difficult worker | fast/lower-cost model at high reasoning, then escalate only with evidence |

| Independent reviewer | a different capable model family at high reasoning when risk warrants it |



These defaults are recommendations, not permanent rankings. The skill must inspect the user's actual `Claude`, `Codex`, `Grok`, `agy`, local-model, or API inventory and accept corrections once. For Antigravity, it refreshes `agy models` and `agy agents`, keeps `--sandbox` on for bounded headless workers, and never uses `--dangerously-skip-permissions` as a shortcut.



## Install the atlas



### Windows PowerShell



```powershell

git clone https://github.com/peterish8/prats-skill-atlas.git

cd prats-skill-atlas

.\install.ps1 -All

```



Install the shared skills into the runtime you use:



```powershell

.\install.ps1 -Claude

.\install.ps1 -Codex

.\install.ps1 -Grok

.\install.ps1 -Antigravity

.\install.ps1 -Agents

```



### macOS, Linux, or WSL



```bash

git clone https://github.com/peterish8/prats-skill-atlas.git

cd prats-skill-atlas

./install.sh all

```



The installers are copy-only. They create missing directories and overwrite same-named packages, but never delete unrelated local skills.



## The repository map



```text

prats-skill-atlas/

|-- skills/<category>/<subcategory>/<skill-name>/SKILL.md

|-- variants/<Runtime>/<category>/<subcategory>/<skill-name>/  (sparse overrides)

|-- .generated/runtimes/<Runtime>/skills/  (built, ignored)

|-- assets/

|   |-- prats-skill-atlas-hero.svg

|   `-- atlas-network.svg

|-- catalog/

|   |-- skills.json

|   |-- skills.md

|   `-- categories/<category>--<subcategory>.md

|-- scripts/

|   |-- build-catalog.ps1

|   |-- organize-runtime-trees.ps1

|   `-- validate.ps1

|-- install.ps1

|-- install.sh

`-- NOTICE.md

```



The category folders are the browsing layer. `install.ps1` and `install.sh` intentionally flatten packages into the user runtime roots, so Claude, Codex, Grok, Antigravity, and shared agents continue to discover skills by package name.



For an approved selection, the agent creates a reviewable `.prats/selection.json` manifest and installs only those exact package names:



```powershell

.\install.ps1 -Manifest .\.prats\selection.json

```



## Catalog and maintenance



- [`catalog/skills.md`](catalog/skills.md): human-readable index of every package

- [`catalog/skills.json`](catalog/skills.json): machine-readable package metadata

- [`catalog/categories/`](catalog/categories/): focused pages for each category

- [`catalog/README.md`](catalog/README.md): category rules and source notes

- [`ONBOARDING.md`](ONBOARDING.md): the 12-question interview and selection contract



After adding or syncing packages:



```powershell

.\scripts\organize-runtime-trees.ps1

.\scripts\build-catalog.ps1

.\scripts\validate.ps1

```



The organizer applies deterministic name-based rules to new flat packages. The catalog records the actual category path. Validation checks all five generated runtime layouts and every required `SKILL.md`.



## Motion, with a quiet fallback



The atlas artwork is built as inline-friendly SVG, not a screenshot. Orbit lines, signal pulses, and constellation points animate in browsers that support SVG motion. The moving layers are marked with `.motion` and disappear when `prefers-reduced-motion: reduce` is enabled. The labels and hierarchy remain readable in the still frame.



## Source and license notes



This is a local skill mirror and packaging project. Generated dependencies and machine-specific artifacts are intentionally excluded, including `node_modules`, `.venv`, Playwright browser binaries, `dist`, `.git`, bytecode, native binaries, and similar build output.



Individual skill packages may have their own authorship and license terms. Read [`NOTICE.md`](NOTICE.md) before redistributing or modifying a specific package.



## Make it yours



Fork the atlas, add your own skill constellation, regenerate the catalog, and keep the runtime roots clean. If you build a useful category or compatibility improvement, open a pull request with the validation output included.

