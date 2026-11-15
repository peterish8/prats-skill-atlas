# Pipeline (commands, layout, speeds, fixes)

Series root: `~\Desktop\Frnds\vids explainer` (episode folders sit next to `studio/`).
Run commands from the series root.

## Layout
```
<root>/
  studio/                      the pipeline (TEMPLATE.md = the look; RULES.md = learned rules)
  <prefix>-shared/kit.tsx      series-specific components (memory boxes, lanes, gate…) shared by episodes
  <prefix>1 … <prefix>N/       one project per episode (build/, scenes/, public/, video.json, final.mp4)
  <slug>-notes-digest.md       step 1 output
  <slug>-series-plan.md        step 2 output (episodes, chapters, coverage table, theme)
  <slug>.mp4 / -chapters.txt / -script.md   step 4 output
```
Scenes import the series kit with a relative path (`../../<prefix>-shared/kit`), the studio kit as
`@studio/series`, `@studio/kit`, `@studio/motion`, `@studio/charts`, `@studio/ui`, and data as
`@project/public/data/x.json`.

## Per episode
```
python studio/build/new_video.py <prefix><n> "<Title A>" "<Title B>" "<Series> · Episode <n>"
python <prefix><n>/build/examples.py          # asserts every number; runs the code samples (go run)
python <prefix><n>/build/write_script.py      # -> video.json (prints words / est. minutes)
python studio/build/tts.py <prefix><n>        # voice + word timings + timeline (re-run after any script edit)
python studio/build/script.py <prefix><n>     # script.md with timings
python studio/build/soundtrack.py <prefix><n>
studio/node_modules/.bin/tsc -p studio/tsconfig.<prefix><n>.json --noEmit
node studio/render.mjs <prefix><n> sheet all --per 4      # stills/<chapter>-sheet.jpg (debug labels)
node studio/render.mjs <prefix><n> video all --gl angle --concurrency 8   # background
node studio/render.mjs <prefix><n> join                   # final.mp4 + chapters.txt
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,sample_rate -of csv=p=0 <prefix><n>/final.mp4
```
`new_video.py` writes `studio/tsconfig.<folder>.json`; if scenes import a `<prefix>-shared` folder, add it to
that tsconfig's `include` list.

## Running code samples in examples.py
Go is installed (`go version` → go1.26). For each sample: write it to `build/code/<name>/main.go`, run
`go run ./build/code/<name>` with `subprocess.run(..., capture_output=True, text=True, timeout=60)`, assert the
stdout equals what the CodeBlock output strip shows, and compute the dry-run table values in Python alongside
(assert they agree with the program's prints where possible). Concurrency samples whose output order varies:
assert the set of lines / the final value only, and say on screen "order may vary".

## Speeds and budgets
- TTS: ~1–2 min per episode (cached by narration). Soundtrack: ~1 min.
- Sheets: ~1–3 min per episode. Render: angle conc 8 ≈ 22–27 fps → a 12-min episode (21.6k frames) ≈ 15–18 min.
- Never run two renders or a render + sheets together (halves fps). CPU-light work (writing scripts/scenes,
  examples.py, tsc) is fine during a render.
- 14 episodes × ~12 min ≈ 2.8 h of video ≈ 4 h of rendering: start renders as soon as each episode passes QA.

## Fixes
- edge-tts 403 → needs ≥ 7.3.1 (`pip show edge-tts`).
- `[cue-miss] "phrase"` → the phrase isn't in the narration as voiced; copy words exactly (numbers as words),
  use `"phrase#2"` for the second occurrence.
- `--gl vulkan` hangs; `--gl swangle` is the slow software fallback.
- Music seam between chapters (each restarts at bed level) is known and acceptable.
- Text wrapping in Flow/TileRow → shorten the label or widen `w`; Head text ≤ ~48 chars.

## Stitch the series
```
python studio/build/stitch.py --prefix <prefix> --eps <N> --name <slug> --title "<Series>"
```
Concats every `<prefix><i>/final.mp4` (stream copy), writes YouTube chapters for every chapter of every
episode, and the full narration markdown with start times.
