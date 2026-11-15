# Motion playbook

"Crazy" here means **dense, precise choreography inside the Nocturne look** — never decoration. Researched from
the Claude + Remotion motion-graphics wave (the Opus 5.5 "Claude Motion" tutorials, `haidrrrry/claude-remotion-skill`
10 motion rules, `Vincentwei1021/video-talkcraft` anti-slideshow / word-sync system) and filtered through the
user's own rules (no particles, grain, gradients-on-surfaces, camera drift; one accent colour).

## The rules
1. **Never linear.** Use the studio eases: `expo.out` for entrances, `ink` for lines drawing on, `power3.inOut`
   for moves/morphs, `spring.snappy` for pops (`prog(t, at, dur, "spring.snappy")`), `spring.bouncy` only for a
   single playful moment per chapter.
2. **Entrances animate 2–3 properties** (Reveal already does opacity + rise + blur + scale). Plain fades are a bug.
3. **Stagger everything** that arrives together: 60–90 ms (`stagger(i, at)`), left→right or in reading order.
4. **Exits exist and are faster** than entrances (`out=` on Reveal/Head/Panel, 0.4 s). Clear the stage before the
   next idea instead of piling up.
5. **One visible change per spoken sentence** (anti-slideshow). If the voice runs > 4 s with nothing moving,
   add a beat: light a tile, draw an arrow, count a number, run a code line, move a packet.
6. **Word-synced.** Every element is keyed to `cue("exact spoken words")`; show a thing when it is said, never
   before. Labels and connectors after the things they connect.
7. **Continuity over cuts.** When the next scene keeps the same picture, mark it `cont` and keep shared elements
   in place (`useCont()`, `keep()`); morph positions (`keyed`) instead of rebuilding. The eye should track one
   object through the chapter.
8. **Cause, then light.** An object lands, *then* its glow/accent comes up 0.2–0.4 s later.
9. **No idle motion, no camera drift** (user rule). Between beats the frame holds perfectly still.
10. **Render → inspect stills → fix → re-render.** Never ship an unseen sheet.

## Technique menu (map to the kit)
| Technique | When | How in the studio |
|---|---|---|
| Kinetic keyword | the moment a key term is first said | `Title`-style word rise at 120–160 px centred, then `keyed` scale/translate down into the `Head` slot or a TermCard |
| Typewriter code | showing code | `CodeBlock lineAt={[...]}` one line per cue (or a char-reveal wrapper in the series kit), caret block in accent |
| Line-by-line execution | dry runs | `CodeBlock run=[{line, at}]` + `DryRun` rows on the same cues, hot cells on the variables that changed, output strip last |
| Memory boxes | variables, pointers, value vs reference | labelled boxes with an address chip (`0xc000…` style fake-but-consistent ids from examples.py), pointer = `Wire` drawn with `ink` from box to box |
| Packets on wires | channels, requests, pipelines, middleware | `Wire pts lit packets=[{at, dur}]` — one packet per send, tail glow; blocking = packet stops and pulses at the gate |
| Lanes / timeline | goroutines, concurrency vs parallelism, scheduling | horizontal lanes per goroutine/core, blocks sliding in on a moving playhead (`keyed` x), "blocked" segments in grey |
| Gate / lock | mutex, RWMutex, auth middleware | a gate tile that lights when held; others queue as grey tiles; hand-off animates the key chip |
| Split compare | right vs wrong, before vs after, value vs pointer receiver | two Panels side by side, `check`/`x` icons pop with `spring.snappy`, the wrong side dims to 45 % |
| Tree ↔ array morph | heaps | nodes positioned by `keyed` between tree coords and array-slot coords; swaps animate both nodes on one cue |
| Counter | totals, race-condition results, benchmarks | `Count keys=[[t, v]…]` in the pixel font; race result counts up to a wrong number then flashes |
| Flow | request → handler → response, CRUD, error wrapping chain | `Flow` steps on cues, `lit` on the active step |
| Tag/Pill callouts | naming a thing on a diagram | `Tag` / `Callout anchor=[x,y]` after the object exists |
| Recap ladder | chapter end | `Recap`, each line lit as said, earlier lines dim |

Composition: content between y 100 and 900; one focal object per beat; at most ~3 text blocks on screen;
headline top-left (`Head`), stage centre-right; mono font for all code and identifiers.

## Sound design (tag it in write_script.py)
The soundtrack synth (`studio/build/sound.py`) has five effects; place them per scene with
`"sfx": [[kind, "spoken phrase"], [kind, "phrase", offset_s]]`:
- `whoosh` — automatic on every cut (set `"whoosh": false` to skip; `chapter()` already does it for
  continuing scenes).
- `click` — a card, tile, TermCard or tag landing (≤ 1 per sentence).
- `tick` — each code line run / each dry-run row / each item in a counted list (rapid ticks are fine).
- `swell` + `hit` — the "aha"/reveal moment (the answer appears, the bug is exposed); ≤ 1 per chapter,
  `hit` on the word, `swell` leads it automatically.
Music follows story beats with the scene field `"section"`: `hook` (cold open), `reveal` (new concept),
`action` (code / dry run), `comparison` (split compare), `result` (example answer), `payoff` (recap/outro).
Levels are fixed by the series defaults (bed 0.07, duck −20 dB, master −14 LUFS, TP ≤ −1.5 dBFS) — don't change.

## Anti-slideshow self-check (run on every stills sheet)
- Any two consecutive stills in a scene identical while the caption changed? → add a beat.
- Anything visible before its cue? Text clipped/wrapping? Overlaps? Low contrast grey on black?
- More than one accent hue? Any colour that isn't accent / grey / white?
- Code readable at 30 px+? Dry-run table aligned with the lit line?
- Each chapter has at least one diagram that *moves meaningfully* (packets, morph, lanes), not only text cards.
