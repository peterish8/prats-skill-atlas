---
name: editorial-motion-explainers
description: "Build editorial explainer websites with paper collage, annotated evidence, scroll storytelling, and narrated motion frames. Use for Vox-inspired documentary graphics, tactile research stories, or video-like educational web experiences."
---

# Editorial Motion Explainers

Create a readable editorial story whose graphics explain relationships. Treat “Vox-inspired” as a direction supplied by the user, not a fixed publisher template or permission to reproduce its identity/assets.

## Route to the relevant reference

- For art direction, typography, assets, composition, and storyboards: [visual-grammar.md](references/visual-grammar.md).
- For scroll, timed frames, motion recipes, browser speech, and lifecycle: [implementation.md](references/implementation.md).
- For acceptance and failure cases: [quality.md](references/quality.md).
- For research provenance and what was actually observed: [research.md](references/research.md).

Read the implementation reference before creating clocks, speech queues, or scroll-bound scenes. Read quality before calling the result complete.

## Establish the actual outcome

Inspect the named app, framework, styles, available fonts/assets, current interactions, and relevant local instructions. Preserve unrelated edits. If an indexed graph is available, use it only for the intended workspace; a tool falling back to an unrelated home-directory graph is not evidence about the app.

Distinguish the requested format:

- **Reading story:** normal scroll, strong typesetting, selective reveal.
- **Scrollytelling:** a short bounded graphic changes with scroll; normal reading surrounds it.
- **Motion frame:** an embedded player with timed beats and independent controls.
- **Rendered video:** an actual encoded media artifact, requiring a different export/render pipeline.

Combine these when useful. A user asking for “scrollable with video-like frames between” wants a reading site plus embedded sequences, not an unscrollable slideshow or a full-page animation that blocks reading. If retaining the existing look is requested, supply a real reversible mode switch and scope the new styles. Do not replace the original surface with a dark/light toggle masquerading as a second layout.

## Translate content into a visual argument

Before adding movement, give each sequence:

1. One question the viewer should understand.
2. One central object/metaphor and the relation to expose.
3. A beginning, evidence reveal, comparison/calculation, and conclusion or unresolved state.
4. Caption/narration text for each beat.
5. An honest source or sample-data label.

Choose a composition from the visual reference rather than wrapping every concept in a dashboard card. A house beside a document explains company → disclosure. An annotated quote plus formula explains assertion → evidence → result. A brain or portrait is justified only if the subject needs that metaphor; don't import it because a reference image contains one.

## Keep the style functional

Use the user's supplied references as the primary visual brief. For the paper-editorial direction, combine a quiet warm surface, editorial headline, restrained yellow highlight, fine print/mono metadata, original/licensed cutouts, and a red annotation layer. Keep reading text legible and largely still. Vary compositions; do not apply every effect in every frame.

Use a metaphor or artifact large enough to recognize on mobile. Keep texture under the typography. Illustrative chart data must be labeled; a hand-drawn style does not justify inaccurate axes or fabricated evidence. Keep machine outcomes, calculations, uncertainty, and human decisions separate when explaining research products.

## Implement motion with ownership

Assign an owner to each animation:

- Scroll owns progress for scroll-linked transformations.
- Viewport entry triggers a bounded reveal.
- A player owns one visual clock, caption beat, and any speech it starts.
- A global motion preference can stop decorative work across the app.

For a seekable frame, derive the image from current time, not from independent delays. Pause, replay, and seeking must work on the artwork as well as on the slider. Pause work when hidden/offscreen. Keep narration optional and explicit-start; discover voices dynamically, coordinate the page-wide speech queue, and keep captions available on failure. Never claim browser speech is universally offline or exported into a video file.

Honor reduced motion by removing parallax/camera travel and using discrete scene states or low-motion fades. A CSS pause class alone does not pause JavaScript clocks or speech.

## Research and delivery

When research is requested, prefer direct creator portfolios, publisher descriptions, official animation/browser APIs, and accessibility standards. Record URLs, dates, retrieval failures, and which statements are synthesis rather than source-backed facts. Web-page text about a video is not proof of watching its animation. Do not infer an asset license from public availability. Follow the active tool and paid-work permissions; this skill does not authorize spending, publication, or scraping beyond the user's scope.

Deliver working code, the requested reusable resources, and actual check results. Verify mode switching, scrolling, playback, pause/seek/replay, narration availability/error behavior, and small-screen layout. State what was not tested. Preserve a useful preview and link the source register. Do not claim an MP4, voice quality, measured smoothness, or full accessibility conformance from a local build.
