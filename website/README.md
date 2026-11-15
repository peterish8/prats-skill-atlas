# Skill Atlas website

A Next.js (App Router) + React + TypeScript static site generated from the repository's real skill packages.

Routes: `/` landing page, `/library` workspace (search, category/subfolder tree, runtime filters, grid/list and an experimental Arc view), `/glossary` A–Z index, `/install` selective-install guide, and `/skill/<name>` for every skill (full guide, runtime versions, section index, source view, supporting references, package files).

The site presents the three instruction trees: Claude, Codex and shared Agents (Grok and Antigravity read the shared Agents packages).

## Development

```sh
npm ci
npm run dev        # regenerates content, serves http://127.0.0.1:3000
```

## Checks

```sh
npm run build      # content generation + Next static export to out/
npm test           # catalog search/filter/heading/export integrity tests
npm run preview    # serve out/ locally (trailing-slash routes, real 404s)
```

`scripts/generate-content.mjs` reads `../catalog/skills.json` and each package's `SKILL.md`, validates entrypoint casing, and writes git-ignored JSON under `src/generated/` and `public/data/`. Imported skill content is rendered as data and never executed.

## Deploy

The site is a static export. Deploy the prepared output with the Vercel CLI from this directory:

```sh
npm run build
node scripts/prepare-vercel.mjs
vercel deploy --prebuilt --prod
```

A Git push alone does not redeploy a prebuilt local output; rebuild and redeploy after collection changes.

## Design and licenses

Light periwinkle palette (alice-blue `#edf2fb` → baby-blue-ice `#abc4ff`, with deeper derived accents), raised white planes, curved horizons and soft directional shadows, drawn in original CSS/SVG. A WebGL flow shader (`src/FlowShader.tsx`) paints the hero and the cursor-reactive footer; every ambient loop pauses offscreen, in hidden tabs, from the landing page's Pause control, and under reduced motion. Reference screenshots are not shipped.

Skill discs (`src/SkillDisc.tsx`, `scripts/skill-art.mjs`) show a product icon for skills named after a real product, otherwise a topic glyph on a pattern seeded by the skill name. Product icons are fetched once with `node scripts/fetch-brand-icons.mjs` into `public/brand/`, so visitors never request a third-party image service; they remain their owners' marks.

Fonts Inter, Inter Tight and Instrument Serif are self-hosted via Fontsource under the SIL Open Font License; copies are in `public/licenses/`.
