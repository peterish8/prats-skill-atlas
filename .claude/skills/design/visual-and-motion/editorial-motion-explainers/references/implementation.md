# Implementation: scroll, frames, narration

Use existing project tooling. The recipes below describe ownership and state; adapt to React, Svelte, or vanilla code. Recheck current library documentation for the actual installed version.

## Contents

Page composition · scroll ownership · frame clock · seekable recipes · speech · lifecycle · performance · integration case.

## Page composition and reversible direction

A reading experience usually needs:

```text
Shared navigation and mode switch
Editorial opening with one visual argument
Reading chapter
Embedded motion frame
Reading chapters / existing interactive demonstrations
Another motion frame
Practice / source register / conclusion
```

When the old style must survive, use a presentation state and scope new tokens/selectors under one root. Existing chapter components can be recomposed under the alternate direction if their behavior/content remains useful. Do not overwrite base CSS tokens globally just to skin the alternate mode. CSS is not unloaded when a React subtree unmounts.

Both modes should expose the other mode. Keep stable, unique chapter IDs for navigation; observer setup must rerun when the rendered mode changes. Decide whether mode switching preserves interaction state. If subtrees remount and reset unsaved choices, say so; persist only what the user expects.

## Three separate motion modes

### Viewport-triggered

Use IntersectionObserver or Motion `whileInView` for a one-time bounded entrance. Good for a clipping entering the reading flow. Keep reading content available when JavaScript is delayed, animations are disabled, or the element never crosses the configured threshold.

### Scroll-linked

Use Motion `useScroll` and `useTransform` for small parallax, chart progress, or a short sticky scene. Its target ref must refer to a positioned, measurable element. Define offsets based on scene entry/exit, not guessed page pixel values.

```tsx
const ref = useRef<HTMLElement>(null);
const { scrollYProgress } = useScroll({
  target: ref,
  offset: ['start start', 'end start'],
});
const y = useTransform(scrollYProgress, [0, 1], [0, -48]);
// Use y on an inner art layer; the section itself keeps its natural dimensions.
```

Reduced motion or explicit pause should remove that parallax. A fixed value supplied to the style is simpler than trying to freeze the reader's scroll. Avoid converting every scroll event into React state.

### Timed motion frame

A local player owns time, play intent, and selected voice. Compute `effectivePlaying` from user play intent, global motion state, viewport visibility, page visibility, and end state. This prevents a scrolled-away frame consuming CPU or speaking over another chapter.

```text
effectivePlaying = requestedPlay && !globalPause && inView && documentVisible
renderedFrame = composition(currentTime, content, reducedMotion)
caption = captions[currentBeat]
```

Use one requestAnimationFrame loop and elapsed-time deltas, with a bounded delta after stalls. Cancel it on cleanup. For small DOM frames, limiting state updates to roughly 30fps may suffice; profile complex graphics. Large canvases should not rerender a whole article per frame.

## Single timeline, deterministic output

Define beats as data. An illustrative schema:

```ts
type Beat = {
  id: string;
  start: number;
  end: number;
  caption: string;
  narration: string;
  visualState: 'claim' | 'source' | 'calculation' | 'result';
};
```

For seekable visuals, each rendered property is a function of time:

```ts
const unit = (v: number) => Math.max(0, Math.min(1, v));
const progress = unit((time - start) / duration);
const opacity = progress;
const translateY = 16 * (1 - progress);
const lineDashOffset = 1 - progress;
```

This is preferable to a stack of independent CSS delays: dragging to the last beat must show the last beat immediately. Changing only the progress slider while old delayed effects continue is broken seeking. Pause must freeze transforms, paths, and captions together.

With speech enabled, describe a fixed silent visual track separately from variable real playback duration. Hold at the end of a beat while the current utterance is unfinished. Don't label a narrated sequence “exactly 20 seconds” when a selected voice can take 35 seconds.

## Motion recipes

| Recipe | Time-driven property | Important constraint |
|---|---|---|
| Marker swipe | Background width 0 → 100% | Text itself stays still |
| Red circle | SVG dash offset 1 → 0 | Fit a precise target, not the whole page |
| Cutout placement | Translate 12–24px and opacity | Settle and hold; avoid perpetual bobbing |
| Source comparison | Reveal source after claim | Preserve entity/period/unit labels |
| Chart reveal | Path draw, then label | Axes/units already visible |
| Diagram dependency | Value change, connector, output | Don't fake a performance benchmark |
| Camera emphasis | Small inner-layer scale/pan | Disable under reduced motion; never move controls |

Starting ranges: 300–700ms entrance, 400–1000ms line/marker reveal, 600–1200ms chart reveal, then a readable hold. These are defaults to tune to narration, not a universal style formula.

## Browser TTS: lifecycle and limitations

Use `window.speechSynthesis` and `SpeechSynthesisUtterance` if the user requests browser/web TTS. No API key is needed for that API, but installed voices vary and some services may be remote. If a cloud TTS model or a particular voice was requested instead, follow that specific integration and its credential/cost rules.

### Discovery

- Feature-detect in a browser lifecycle, not during SSR.
- Call `getVoices()` initially and listen for `voiceschanged`; the first list may be empty.
- Store/select by `voiceURI` when possible. Explain default selection and language.
- Keep an unavailable/error/captions-only state. A dropdown alone is not proof audio worked.

### Explicit playback

Start from a user Play action. Create the utterance with the current sentence; set voice, language, and a modest rate. Do not add silent automatic narration on page load or scroll.

Pronunciation can differ for code and symbols. Provide a spoken form when needed: `$derived` → “derived”, `₹` → “rupees”, `×` → “times”. Decimal values should retain meaning. Don't read decorative metadata or every changing clock tick.

### Ownership and exclusivity

The browser speech queue is page-wide. Give each frame an owner token. When a frame starts, stop another active frame through shared state or a narrowly scoped event. Cleanup may cancel speech only if that frame still owns the current utterance. A newly mounted inactive frame must not cancel another frame's narration.

Use a disposed/generation guard for `onstart`, `onend`, `onerror`, and watchdogs. Cancel on unmount, switching modes, changing voice, replay, and seeking to a new sentence. Ignore intentional canceled/interrupted errors as normal control flow.

### Pause and timing

Native `pause()`/`resume()` can preserve an utterance, but actual behavior varies by engine. A deliberate fallback is cancel and restart the current sentence on resume; tell the user. If you choose that strategy, the scene must not skip a beat while voice restarts.

Use `onend` to release a beat hold. Use `onerror` and a bounded start watchdog to fall back to captions. Consider a bounded completion watchdog for engines that start but never end; avoid an infinite hold. Speech events are not sample-accurate word timestamps. Do not claim lip sync, exact word highlighting, or exportable audio from ordinary browser TTS.

### Narration and exports

This renders an interactive web sequence. Browser speech is not automatically recorded into a downloadable video. An MP4 with embedded narration needs a separate permitted render/audio pipeline. Keep a transcript or captions independently accessible.

## Responsive composition

Use an aspect-ratio canvas for desktop frames. A 4:3 frame may better fit mobile, but resize/rearrange its actors rather than scale every label to 5px. Put the full readable explanation in captions outside the visual canvas. If an internal label carries indispensable information, enlarge or reflow it on small screens.

Give sliders accessible names and keyboard operation. Keep play/replay/voice controls large enough to use. Do not put focusable controls inside `aria-hidden` art. Keep unique SVG definition IDs for repeated illustrations.

## Performance and cleanup

- Keep only the active, visible player's clock running.
- Use transforms/opacity for layer movement; minimize layout reads during animation.
- Keep texture static unless movement communicates something necessary.
- Remove event listeners, timers, observers, and RAFs on cleanup.
- On reduced motion, display discrete states for a manually controlled beat.
- A global pause class only affects CSS animations; explicitly gate RAF, Motion-driven changes, and speech too.
- Verify in a real browser. TypeScript/build success does not demonstrate audio delivery or smooth motion.

## Implementation case

The initial case is `~/Desktop/Frnds/explainer/components/editorial/`:

- `EditorialCourse.tsx`: new scrollable composition, existing chapters interleaved with frames.
- `Artwork.tsx`: original building/document/annotation actors.
- `FilmFrame.tsx`: beat-based visual clock, seek/replay, captions, visibility.
- `useNarration.ts`: browser voices and speech ownership.
- `editorial.css`: scoped paper direction and responsive scene layouts.

These paths are a reference case, not a dependency that every future skill invocation must access. Reuse the patterns and validate against the actual target app.
