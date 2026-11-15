# The skill stack: borrowed craft, and where each piece plugs in

Other skills installed alongside this one hold craft that makes the series better. Most were written for
interactive web UI (pointer events, hover, reduced-motion settings), so take only what survives in a rendered,
voice-led teaching video. This file is the distilled version; open a source skill only when its row says to.
TEMPLATE.md and this skill's hard rules win wherever a borrowed skill disagrees (e.g. Cinetic bans serif italics and
purple; the Nocturne accent word and themes stay).

| Stage | Load | For |
|---|---|---|
| Plan the series | `curiosity-driven-ux` | the learning loop, curiosity about a destination, progress you can justify, contrast of modes |
| Plan each episode | `cinematic-ui-motion` | the decision statement, one product object, beats with different jobs |
| Write scenes | `motion-animate-ux-stack` | resting poses first, storyboard trigger→settle, continuity of identity, role timings |
| Write scenes | `microinteractions` | trigger → rules → feedback → loop for every small on-screen event |
| Write scenes | `web-animation-design` | which easing for which move, durations, never scale from 0 |
| Charts | `dataviz` | form choice, one-hue encoding, mark specs, labels (read before the first chart of a series) |
| Scripts | `unslop` | strip AI tells from narration and on-screen text |
| Episode planning | `engagement-playbook.md` (this skill) | the prompt-motion.com ten |

## 1. curiosity-driven-ux → the series' learning loop
- **Write the loop before the plan** and put it at the top of `series-plan.md`:
  "A clear question creates [curiosity]. A small worked step changes [the through-line object]. That change shows
  [what you now understand]. The episode ends with [a thing you can now do]. Next, you can [the teaser question]."
- **Curiosity about a destination you can picture**: each episode should be building something visible ("what will
  this become?"): a working server, a full pipeline, a sorted heap. Reveal more of it each chapter; never hide
  information just to force attention.
- **Progress you can justify**: the recap ladder and the overlay's progress line count real chapters learned, never
  fake percentages or "you're 80% a Go dev".
- **Contrast, not constant stimulation**: alternate invitation (hook) → demonstration (analogy, mechanism) →
  action (code, dry run) → review (mistake, recap). Quiet down for dense code and exam traps: stable layout, no
  moving decoration while the viewer has to read.
- **Completion with real value**: each episode ends on something the viewer can now *do* ("you can now write a
  worker pool"), shown as the finished thing, not a badge.

## 2. cinematic-ui-motion → each episode's staging
- **Decision statement per episode** (write it in the plan): "The viewer learns [concept]. The persistent [value
  object] changes by [meaningful transformation]. The stage supports it with [light / layout]. The episode
  concludes with [the real outcome]."
- **One object that represents the idea**, not a decorative cube: the through-line value, a memory grid, a channel
  pipe, a request envelope. Reuse the same instance across a chapter's scenes; move it with transforms, never
  remount it in a new place.
- **Five depth layers**, in order: the quiet black stage, the static corner light, the grounded hero object, readable
  content, temporary feedback whose origin and destination explain the action. Keep text out of the brightest light.
- **Cause and effect chain** for every event: trigger (a line runs) → confirm at the source (the line lights) →
  change the persistent object (the value moves) → reveal the next content. Overlap these; never chain their
  durations into a wait.
- **Exits and arrivals**: words lift and fade out (~0.15 s), spatial objects sink toward their origin, new content
  rises in (~0.25–0.35 s); the persistent object keeps its identity throughout.
- **Different beats, different jobs**: object entrance, visual comparison, short demonstration, quiet question,
  completion showcase. Don't make every scene equally loud.
- **A strong static frame first**: motion can't fix weak hierarchy. The stills sheet is that test.

## 3. motion-animate-ux-stack → choreography and continuity
- **Name the job of every effect**: acknowledge, orient, show a relationship, explain a transformation, guide
  attention, mark completion. No job → delete it.
- **One-sentence sequence per scene**: "When [the narration says X], [primary object] changes from [pose] to [pose];
  [supporting layers] explain the change; the next thing appears at [cue]."
- **Design three poses before the motion**: initial, transformation, final. Each must read when paused.
- **Storyboard trigger → acknowledgement → transformation → arrival → settle**, with one primary movement per beat;
  supporting layers related to it, offset enough to show causality.
- **Continuity**: keep identity, anchors, orientation and scale origin stable across scenes (the `cont` flag plus
  identical positions). If two shapes can't morph believably, cut deliberately rather than fake a morph.
- **Role timings** (starting points, tune by distance): acknowledgement 0.08–0.14 s, small exit 0.12–0.18 s, local
  arrival 0.18–0.32 s, major spatial transformation 0.3–0.6 s, first-time signature (episode hook) longer.
- **Principles worth applying**: staging (one subject leads, everything else lowers contrast), readable poses,
  overlapping action, arcs that connect real anchors, restraint (amplify one dimension, then return to calm), loop
  closure for the bookend.

## 4. microinteractions → every small on-screen event
Treat each tiny event (a value written, a test turning green, a lock acquired, a request accepted) as a
microinteraction: **trigger** (what in the narration or code causes it), **rules** (what state changes, exactly),
**feedback** (the visible response at the cause and at the effect, plus one quiet SFX if it matters), **loop/mode**
(does it repeat, e.g. a ticking goroutine; does the scene enter a different mode, e.g. "deadlocked", with a
distinct look). A feedback without a visible trigger is decoration; cut it.

## 5. web-animation-design → easing and timing
- Entering or arriving: **ease-out** (expo/power out). Moving between two resting poses on screen: **ease-in-out**.
  Leaving: a quick ease-in. Colour or lit-state changes: a short ease.
- Never animate from `scale(0)`; start at ~0.9–0.95 with opacity. Keep motion under ~0.5 s unless it is a major
  transformation the viewer must track.
- Stagger lists at 0.05–0.1 s per item; more feels sluggish.
- Spring only for things that should feel physical (a value landing, a heap node settling), never on text.

## 6. dataviz → charts
Read the `dataviz` skill before the first chart of a series and follow its form heuristic and mark specs. In this
template: data A = accent, data B = cool grey, fits white, errors soft accent; direct labels on lines instead of
legends; axis titles in plain words with units; never a second hue; start bar axes at zero.

## 7. unslop → the words
Run every chapter's narration and on-screen text through the `unslop` checks before voicing: no puffery ("pivotal",
"testament", "landscape", "delve", "crucial"), no "not just X but Y", no forced groups of three, no synonym cycling
(pick one name per concept and keep it), no em dashes in captions. Keep the Gen Z voice from script-voice.md; unslop
removes AI tells, it doesn't flatten the voice.

## QA additions
- **Pause test** (motion stack): every stills-sheet frame must read on its own.
- **Job test** (motion stack): for each animated element on a sheet, say its job in two words; no job → cut.
- **Cause test** (microinteractions): every lit/feedback state on a sheet has a visible trigger in the same frame or
  the one before.
- **Unslop pass** on `script.md` before `tts.py`.
