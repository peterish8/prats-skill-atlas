# Atlas design review

Reviewed locally on 2026-10-15 with `frontend-design-fidelity`, `frontend-design`, and `website-design-unslop`.

## Brief

Prats' personal library of 558 agent skills. Help visitors find a relevant package, read its real guide and supporting files, then choose an installation route. Preserve the light blue palette, dimensional materials, Next.js App Router, and organized folder browser. Offer spatial discovery on `/experimental` only.

This is a focused repair using applicable items from the 150-check framework, not a claim that all 150 checks passed. The website reads repository content; no accounts, purchases, or hosted backend were added.

## Findings and fixes

| Observation | Checks | Change | Evidence |
| --- | --- | --- | --- |
| All folders preceded search and results on a phone. | 87, 89, 101 | Collapsible folder panel; choosing a folder closes it and returns focus to the trigger. | Browser task: Design yields 31 results and `aria-expanded=false`. |
| Grid children exceeded their available column at approximately 322 CSS pixels. | 88, 90 | Explicit `minmax(0, 1fr)` content columns and shrinkable search field. | DOM: page width 328 before, 309 after, with viewport 322. Grid/list/source views checked. |
| Long package names and metadata competed in list rows. | 22, 26, 90 | Bounded metadata column, wrapping titles, separate phone metadata row. | Rendered grid and list inspection. |
| Large contents navigation delayed reaching a guide on a phone. | 20, 87 | Collapsible contents and package controls on narrow screens; runtime selector remains available. | Browser task: expand contents, open and close package browser, switch to raw source. |
| Navigation needed more room after adding Lab. | 82, 87 | Collapse the header below 960px; preserve labeled menu controls. | Source and phone browser inspection. |
| Landing copy described possibilities without clearly naming the collection. | 11, 51, 55 | Product-specific headline, actual skill count, supported agents, and installation intent. | Source and rendered landing page. |
| Repeated eyebrows, decorative status dots, and heavy small-control shadows diluted hierarchy. | 5, 6, 24, 25 | Remove redundant labels and dots; lighten low-elevation shadows and use consistent surface radii. | Shared CSS and rendered library/landing. |
| Arc scrolling did not provide the requested rotatable world. | 50, 63, 64 | Separate 3D globe route with real catalog points, search, folder filters, guide links, zoom, reset, and optional rotation. | Browser: drag changes yaw; keyboard changes yaw; search selects a real guide. |
| A transparent globe made front/back selection ambiguous. | 35, 65, 110 | Solid shaded surface; perspective-aware front-face hit testing; fewer labels; eased focus and drag inertia. | Browser rendering and projection/picking tests. |
| Spatial arcs could imply invented relationships. | 47, 91, 121 | Connect only packages sharing a catalog folder and explain this meaning beside the scene. | Source: category equality determines neighbors. |
| Compact globe inspector could clip its main action. | 89, 90 | Minimum scene height and safe inspector overflow. | DOM: inspector height and scroll height both 580 in the checked desktop state. |
| Ordinary browsing should not require a spatial interface. | 75, 77, 141 | Library remains grid/list; world code belongs to its own route; searchable buttons provide an alternative to canvas picking. | DOM: no `.world-canvas` on `/library`; browser keyboard and search task. |

## Globe references

- [COBE](https://cobe.vercel.app/): scraped the official docs and opened its live examples. Adopted the light shaded surface, restrained markers and labels, and deliberate rotation/focus controls. The Atlas renderer uses its own catalog positions; it does not assign geographic meaning to skills.
- [Aceternity GitHub Globe](https://ui.aceternity.com/components/github-globe): scraped the component documentation and opened its [live preview](https://ui.aceternity.com/live-preview/globe-demo). Studied globe occlusion and arcs, retaining the Atlas's light theme. No source code or assets from these sites were copied.

## Verification

- Nine Node tests cover catalog filtering, heading indexes, every generated runtime guide/package, sphere coordinates, rotation, bounded zoom, front-face picking, and raised arc endpoints.
- TypeScript and formatting checks pass.
- Next.js production export builds the landing, library, glossary, install, experiment, 404, and all 558 skill routes.
- In-app browser: desktop and narrow layouts, folder/list/empty states, package/source viewing, world search, drag and keyboard rotation, optional rotation controls, and a selected skill's full guide.

Phone observations use a browser viewport override, not a physical phone. Current rendering checks do not establish complete WCAG conformance. Full contrast measurement, text-spacing overrides, 200% text resizing, native mobile touch/pinch, reduced-motion OS switching, and slow-device/network profiling remain unverified. Source includes reduced-motion and offscreen/tab visibility handling. This review does not claim a new production deployment.
