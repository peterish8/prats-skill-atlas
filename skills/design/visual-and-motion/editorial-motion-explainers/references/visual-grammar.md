# Editorial visual grammar and storyboard recipes

This is a reusable design synthesis from the supplied reference images, creator/publisher descriptions, and the implementation case in `research.md`. Numeric ranges are starting points, not statements of a publisher's official system.

## Contents

Direction selection · typography · paper and texture · collage · annotations · data graphics · layouts · beat sheet · anti-patterns.

## Select a direction, not a pile of effects

| Direction | Best use | Main materials | Motion language |
|---|---|---|---|
| Evidence desk | Research, provenance, comparisons | Ivory paper, clipping, marker, red pencil | Reveal quote → isolate values → compare |
| Archival investigation | History, chronology, disputed accounts | Dated strips, monochrome cutouts, document fragments | Place artifact → connect → annotate date |
| Concept dissection | Science, cognition, software relationships | One central specimen/object, small labels, leader lines | Split → label → show causal relationship |
| Data editorial | Change over time, numerical comparison | Large chart, explicit units, annotated turning points | Establish axes → draw series → label a finding |
| Graphic intertitle | Reset pacing between dense sections | Large short type, one flat accent | One purposeful cut or wipe, then hold |

Avoid treating these as five interchangeable visual skins. Select the one that carries the story. A research app's marketing lesson may use an archival motif; its actual evidence table should still read like a table.

## Type hierarchy

- **Headline:** expressive serif or an editorial display family. Existing licensed local fonts are preferable when suitable. Start near 64–108px desktop, 48–72px mobile, with a short line length and tight but readable leading. Adapt to actual font metrics.
- **Reading copy:** a quiet sans/serif, typically 15–18px for article text. Do not set long paragraphs in microtype just because a reference frame contains tiny metadata.
- **Evidence/metadata:** mono or a restrained secondary face, around 10–12px for supportive desktop labels. Important facts/controls need larger text.
- **Annotations:** italic serif or a licensed handwriting face. Keep annotation text short. A crooked label should not force the reader to rotate their head.
- **Caption:** readable sans text outside or at the lower edge of the motion canvas; ensure readable contrast and enough vertical space for wrapping.

Do not retype an entire lesson as headlines. Headlines orient; body text teaches; captions explain the current beat.

## Paper, grid, and texture

Suggested palette for an ivory investigation direction:

```css
--paper: #f0eee5;
--sheet: #f8f6ef;
--ink: #24231f;
--muted: #68665b;
--rule: #cecabe;
--marker: #eadc4e;
--pencil: #b6352b;
```

Keep the graph grid near 20–28px and low opacity, underneath the composition. Add a static tiled grain at roughly 3–8% perceived opacity as a starting point. Contrast is determined in the rendered composition; opacity alone does not guarantee readability.

Use texture to unify materials, not to obscure them. One CSS/SVG noise tile can cover a large area. Repeated animated turbulence filters can be expensive. Prefer static background texture; reserve moving scan/print noise for a specifically justified small detail and provide a still version.

The marker should follow the emphasized words and wrap using `box-decoration-break: clone` where needed. A large rectangle behind several unrelated lines reduces precision. A progressive marker reveal can use a background sized from 0–100% without moving the text.

## Cutouts as narrative actors

Give each cutout a role: company, person, source, device, mechanism, or event. A cutout should introduce the subject or explain a relation. Avoid random statues, brains, or people as filler.

Asset options:

1. Original SVG/illustration: controllable layers, clear provenance, crisp scaling.
2. Properly licensed or public-domain raster/photo: record the specific license and source. Use an image-generation/editing capability for cutout transformations when required by the tool environment.
3. User-supplied usable artwork: follow their permitted scope; reference screenshots are not automatically reusable image assets.

For an architectural cutout, use recognizable silhouette, material detail, multiple window scales, ground/baseline, and a slight print border. This creates more specificity than an enlarged building icon. For a document, use an actual structured paper composition with masthead, date, headline, quote, and relevant figures; don't add illegible fake text pretending to be real evidence.

Use small rotations (roughly 1–6 degrees) and a quiet offset shadow to imply placed paper. Give the main object a stable center. Constant bobbing weakens the documentary feeling.

Duplicate SVG instances require unique definition IDs. If generated IDs enter CSS URL fragments, keep the references consistent. A global pattern ID can unexpectedly select another instance's material.

## Annotation layer

An arrow means “look here,” a circle means “this matters,” an underline means emphasis, and a leader line means association. They are not decorative confetti.

Keep hand-drawn curves uneven through deliberate geometry rather than random per-frame jitter. Use SVG with `pathLength=1`, `stroke-dasharray=1`, and a time-derived dash offset for a seekable draw. Arrow heads should point to a precise operand/phrase/object.

One red annotation is often sufficient per beat. When a yellow highlight and red circle compete, pick the one that best expresses the action. Do not use red so extensively that contradiction and ordinary emphasis become indistinguishable in a financial product.

## Charts and numerical evidence

- Establish entity, period, unit, denominator, and comparison basis.
- Show compatible values only; explain exclusions or period mismatches.
- A growth percentage and a percentage-point change are different.
- Draw axes and units before the series. Reveal the point, then explain it.
- If the chart is ornamental, label it illustrative and don't cite it as measured evidence.
- Avoid scanning, zooming, or perspective transforms that make reading exact numbers difficult.
- A source quote is not independent corroboration merely because two sites host it.

## Reusable compositions

### Subject + chart + clipping

Place one architectural/person/object cutout on the left third, a chart near the middle, and a rotated source clipping to the right. Put the headline above the story, not in a competing card. Use a red arrow to move attention from chart finding to source. On mobile, stack the relation or simplify the secondary object rather than shrink all content below readability.

### Annotated document

Show the original claim, reveal the source beside it, highlight the relevant numbers, then reveal a calculation and verdict. Keep the asserted value visible enough that the comparison remains understandable. Use a strong conclusion such as “32%, not 41%” only with compatible operands and clear sample/live status.

### Object dissection

One central object, 2–3 labels with leader lines, optional split/explode for a relationship. Maintain a stable background so the split supplies the change. Don't confuse simultaneous labeling with sequential explanation.

### Three-location architecture

Browser → server → sources, then return arrow with stored results. Each box names a responsibility. This is more useful than a cloud of technology logos. Label planned infrastructure clearly.

### Typographic conclusion

Use a short line, one highlighted phrase, and one resolved graphic. Hold it long enough to read. A 300ms entrance followed immediately by a wipe is not a conclusion.

## Beat sheet

Write before coding:

| Beat | Viewer question | New information | Visual change | Caption | Accessible still |
|---|---|---|---|---|---|
| Establish | What are we looking at? | Subject/claim | Place main artifact | One sentence | Artifact and claim visible |
| Evidence | Where does it come from? | Dated source | Reveal quote/context | One sentence | Source context visible |
| Reason | How do we decide? | Formula/relation | Isolate operands/link | One sentence | Formula and units visible |
| Outcome | What does that mean? | Conclusion/uncertainty | Circle or label | One sentence | Explicit result and caveat |

Start with 4–7 seconds per silent beat, then measure reading length. TTS can require more time. When voice owns timing, hold the visual beat until the sentence finishes; don't truncate words to meet a hard duration.

## Avoid these failures

- Paper texture over an unchanged generic dashboard marketed as an editorial redesign.
- Identical rise/fade animation on every card.
- Overshooting springs on source text or serious numerical conclusions.
- Repeated camera zoom when nothing new is explained.
- Fake citations, charts, or aggregate trust gauges.
- Slowing the entire site to imitate a low-frame-rate video. If using stepped motion, confine it to a small decorative accent; keep scrolling and controls smooth.
- Copying publisher logos, identifiable layouts, or copyrighted footage instead of adopting the underlying storytelling principles.
