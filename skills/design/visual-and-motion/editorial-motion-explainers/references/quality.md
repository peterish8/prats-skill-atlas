# Quality and acceptance for editorial motion websites

Use the checks that apply. This is a verification guide, not an automatic declaration of accessibility or production readiness.

## Visual acceptance

- Can the viewer identify the one question and primary object within a few seconds?
- Do headline, reading copy, metadata, and annotation have distinct roles?
- Does the composition resemble the user's chosen references without copying publisher identity?
- Are a clipping, chart, source, and formula visually connected for a reason?
- Is the new layout actually recomposed, rather than just recolored?
- Does texture stay under the content? Are rotated artifacts readable?
- Does the original style remain usable when a reversible mode was requested?

Capture screenshots at meaningful states: opening composition, evidence reveal, and conclusion. Inspect the rendered screenshot, not only source styles.

## Player behavior

| Case | Expected result |
|---|---|
| Play | Visual time advances; caption and artwork share the same beat |
| Pause | Visual time stops; narration stops/pauses; no hidden animation keeps running |
| Seek backward | Earlier composition is reconstructed, not just an earlier slider value |
| Seek forward | New caption/art state appears; obsolete speech is canceled |
| Replay | Time and beat reset; no old timer/utterance continues |
| Next beat | Moves to a meaningful step and pauses or follows documented behavior |
| End | Reaches final visible conclusion and stops; replay remains available |
| Scroll away | Clock and speech stop while offscreen |
| Switch mode | Old player cleans up speech, observers, and RAF |
| Start another frame | Only the intended frame speaks; page-wide queue remains coherent |
| Hide browser tab | Avoid a huge delta or queued burst on return |

A screenshot of a Play button is not proof that audio played. Observe speech `onstart`/`onend` through user-visible state where possible; distinguish those API events from independent listening/audio-quality proof.

## Narration failures

- Missing SpeechSynthesis: captions available, clear unavailable state.
- Empty initial voices: handle `voiceschanged`; default engine may still be usable.
- Voice fails to start: bounded timeout and captions fallback, not an infinite hold.
- User turns voice off: immediately cancel owned speech and release hold.
- Voice changes: current sentence restarts with the selected voice, never double-speaks.
- Natural sentence longer than the silent beat: hold until speech ends.
- Start event without end event: bounded recovery rather than endless hold.
- Canceled/interrupt errors from ordinary controls: don't display a frightening failure message.

For browser TTS, avoid promising studio voice quality, a named proprietary voice, offline delivery, or an exported audio track unless separately verified.

## Responsive/accessibility checks

Test a representative desktop width and a narrow viewport such as 390px. Check:

- Page has no unintended horizontal overflow; a deliberate horizontally scrollable data table is different.
- Headline, sample labels, and essential equations are legible.
- Captions and voice controls wrap without collisions.
- Timeline has an accessible name and keyboard operation.
- Play, pause, replay, and mode switch have clear accessible names.
- No automatic spoken content or surprise sound on scroll.
- Full explanation remains available as text when animation is reduced/unavailable.
- Decorative graphics are hidden from assistive technology, but meaningful conclusions and caption text are not.
- Reduced motion removes camera travel/parallax; discrete steps preserve learning.
- Global motion pause handles JS and speech as well as CSS.
- Focus remains usable after mode switch, chapter navigation, and voice-selection changes.
- Long animated content that begins automatically has appropriate stop/pause control; don't assume hover-only pause is sufficient.

Source: [WCAG Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html). This checklist is broader implementation guidance, not a compliance audit.

## Content integrity

For a financial/research explainer, fictional examples should remain visibly fictional. Keep planned services distinct from implemented behavior. A source support label is not audit assurance. An illustrative score is not a calibrated probability. A design treatment must not make claims more authoritative than their evidence.

Do not restate old source exaggerations merely because they were already on a page. When a narrow redesign reveals misleading instructional copy, make a focused correction or flag it explicitly without silently expanding into a full product rewrite.

## Code checks and delivery

Run the target's typecheck/build as appropriate. Record exact commands and results. Inspect browser console errors relevant to changed code. New dependencies and APIs require actual installed-version verification. Don't add tests that merely match CSS strings or duplicate implementation; test user-facing invariants where useful.

Deliver:

- A working preview with the new mode discoverable.
- Paths to main implementation and requested reusable skill.
- Research source register with access limitations.
- Verification evidence and honest non-claims.

If no Git repository exists, say so if commit tracking matters; do not initialize or create commits simply to make the report look complete.
