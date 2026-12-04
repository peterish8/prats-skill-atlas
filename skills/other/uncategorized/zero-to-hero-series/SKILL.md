---
name: zero-to-hero-series
description: Turn a syllabus plus a folder of course notes (PDFs) into a fully rendered "from zero to hero" animated explainer video series in the user's Nocturne studio (vids explainer/studio) — one episode per module with TTS narration, word-synced motion graphics, code dry runs, sound effects and a ducked music bed, plus one stitched full-series film, YouTube chapters and the full script. Use whenever the user pastes a syllabus and/or points at a notes folder and asks for explainer videos, an episode series, a "zero to hero" course video, motion-graphics lessons, or says "make videos for this syllabus", "do the same for this subject", "/zero-to-hero-series".
---

# Zero-to-hero explainer series

The user gives two things: **a syllabus** (pasted) and **a notes folder** (PDFs, sometimes .md/.pptx/.docx).
You deliver a finished, rendered series without being told the house rules again:

- one episode per syllabus module, beginner-from-zero, lightly Gen Z, talking straight to *you* the viewer;
- motion graphics synced word-by-word to edge-tts narration, sound effects on the beats, a ducked music bed;
- every episode's `final.mp4` + one stitched full film + YouTube chapters + the full script markdown;
- content taken **only** from the notes, filtered to **only** what the syllabus lists (that is what the exam tests).

The studio lives at `~\Desktop\Frnds\vids explainer\studio`. Its law is `studio/TEMPLATE.md`;
this skill adds the series workflow on top. Never contradict TEMPLATE.md; when they differ on look, TEMPLATE wins.

## Hard rules (the user set these; never re-ask)

1. **No names.** The videos get shared with friends: never say or show the user's name, a mentor's name, a
   student name from the notes header, a batch, a college or a date. Address the viewer as "you"
   ("okay so you've got two goroutines…"). Example people inside code (Riya, Amit) are fine only if the notes
   use them as sample data — prefer neutral ones (Alice, Sam) or objects.
2. **Syllabus is the filter, notes are the source.** Cover every syllabus bullet; take facts, examples,
   analogies and code from the notes first; skip note content the syllabus does not list. Fill a gap from your
   own knowledge only when the syllabus lists something the notes lack, and keep it textbook-standard.
3. **Studio ground rules:** never `npm install` (node_modules is a junction into cooked's Remotion); ask before
   any `pip install`; Python 3.13, ffmpeg, edge-tts ≥ 7.3.1 are installed; no "cooked." / "made with" text;
   every spoken number computed and asserted in `build/examples.py`; every code sample actually run and its
   output asserted; renders in the background, **one at a time** (two at once halves the speed).
4. **Look:** Nocturne (black, bottom-corner glows, one accent, serif-italic accent word). No particles, grain,
   noise or rainbow colours; captions footer always on; music bed 0.07 / duck −20 dB; no camera drift (a frame
   holds still between its animations). Energy comes from *choreography*, not decoration — see
   `references/motion-playbook.md`.
5. **Autonomous by default.** The user wants to drop syllabus + notes and get videos. Ask **one** question at the
   start (the theme, via AskUserQuestion, top 3 fits + "Keep Nocturne Blue") and otherwise run every checkpoint
   yourself: inspect your own stills sheets, fix, render. Stop only if something is genuinely blocked (missing
   tool, unreadable notes, a pip install). Report progress in short lines while long renders run.

## Workflow

Keep the task list (update_plan) at this granularity: ingest → plan → per-episode build (script, voice,
scenes, QA, render) → stitch → report. Read `references/pipeline.md` before the first command.

**Skill stack.** This skill borrows craft from other installed skills: `curiosity-driven-ux` (plan),
`cinematic-ui-motion` (episode staging), `motion-animate-ux-stack`, `microinteractions` and `web-animation-design`
(scenes), `dataviz` (charts) and `unslop` (words). `references/skill-stack.md` holds the distilled rules and says
when to open each one; read it once at the start. If a borrowed skill isn't installed, the distilled rules suffice.

### 1. Ingest the notes → `notes-digest.md`
- `python <skill>/scripts/extract_notes.py "<notes folder>" "<scratchpad>/notes"` → one .txt per file plus a
  word-count table. Image-only PDFs come out near-empty: OCR is not installed, so read those pages with the
  Read tool (`pages:`) instead. Links-only files (e.g. an assignment of URLs) carry no concepts; note and skip.
- Read **every** file fully. Then write `<series-root>/notes-digest.md`: per syllabus module, the bullet list
  of facts, definitions, code samples (verbatim), analogies and "mistakes/best practices" the notes give, each
  tagged with its source file. Mark syllabus bullets the notes don't cover as `GAP`.
- Details: `references/notes-ingest.md`.

### 2. Plan the series → `series-plan.md` + one question
- One episode per module (merge two tiny modules or split a huge one only if an episode would fall outside
  8–16 min). Chapters 1.5–2.5 min. Order for a total beginner; add a short prerequisite chapter when the
  syllabus assumes something.
- Write the coverage table **syllabus bullet → episode · chapter** and check that nothing is missing.
- Pick the folder prefix (`go-ep`, `os-ep`…) and series name ("Go from Zero" style: `<Subject> from Zero`).
- Top of `series-plan.md`: the series' **learning loop** and, per episode, a **decision statement**
  (skill-stack §1–2): what the viewer learns, how the through-line object changes, the visible thing the episode
  builds, and what the viewer can *do* at the end.
- Plan the engagement layer (`references/engagement-playbook.md`): the series' **through-line object**, each
  episode's **hook** shape and open loop, its **drop** (the single biggest aha at 60–70 %), its pause-and-predict
  beats, and its **bridge** into the next episode (the last frame of ep N is the first frame of ep N+1).
- Ask the theme question (TEMPLATE §0, `studio/themes.json`). That is the only question.

### 3. Build each episode (repeat per episode, in order)
1. `python studio/build/new_video.py <prefix><n> "<Title A>" "<Title B>" "<Series> · Episode <n>"`; set `THEME`.
2. `build/examples.py`: compute every spoken number; **run every code sample** (Go: `go run` if a toolchain
   exists, otherwise trace it in Python and assert the dry-run table and output); write chart data to
   `public/data/*.json`.
3. `build/write_script.py` in the chapter pattern of `references/script-voice.md`; per-scene `sfx` and music
   `section` tags as in `references/motion-playbook.md`; `caption_text` for every spelled-out term.
4. `python studio/build/tts.py <folder>` → `python studio/build/script.py <folder>` (check the length).
5. Scenes in `scenes/*.tsx` + `scenes/index.tsx` from the kit, every element on its `cue("…")`, following the
   motion playbook (one visible change per sentence, kinetic keyword, code that types/runs, packets on wires…)
   and the engagement playbook (hand elements over between scenes instead of cutting, show a mechanism not a
   noun, text as ≤ 6-word fragments, every SFX caused by something visible, the drop, the bridge) and the skill
   stack (three readable poses per scene before any motion; trigger → acknowledge → transform → arrive → settle;
   one persistent object per chapter moved by transforms; ease-out arrivals, ease-in-out travel, no scale-from-0;
   every small event as trigger → rules → feedback → loop). Before step 4, run the `unslop` pass on the narration.
   Put reusable series-specific components in `<prefix>-shared/kit.tsx` (like `ds-shared/`).
6. `python studio/build/soundtrack.py <folder>`; `studio/node_modules/.bin/tsc -p studio/tsconfig.<folder>.json --noEmit`.
7. `node studio/render.mjs <folder> sheet all --per 4` → **look at every sheet** (Read the jpgs) and fix overlaps,
   clipping, wrapping, low contrast, anything visible before its cue, empty frames, and every `[cue-miss]`;
   then the handoff sheets and the four-critic pass from the engagement playbook, and the skill-stack tests
   (pause test, job test, cause test; charts against `dataviz`).
   Re-sheet only the chapters you changed.
8. Background render: `node studio/render.mjs <folder> video all --gl angle --concurrency 8`, then `join`.
   ffprobe check: H.264 1080p30 + AAC 48 kHz. While it renders, write the next episode's script/scenes
   (CPU-light work only; no second render, no sheets).

### 4. Stitch + deliver
- `python studio/build/stitch.py --prefix <prefix> --eps <N> --name <slug> --title "<Series>"` → `<slug>.mp4`,
  `<slug>-chapters.txt`, `<slug>-script.md` in the series root.
- Final message: each episode's path + length, the full film's path + length, chapters file, script file,
  anything skipped or unverified. Append new learnings to `studio/RULES.md` and the memory files.

## References
- `references/notes-ingest.md` — reading notes, digest format, syllabus filtering, GAP handling.
- `references/script-voice.md` — the voice (second person, light Gen Z, slang whitelist/blacklist), the chapter
  pattern, code + dry-run rules, exam-trap beats, word budgets.
- `references/motion-playbook.md` — researched motion-graphics techniques mapped onto the studio kit, the
  per-scene SFX/music tagging, the anti-slideshow checklist.
- `references/pipeline.md` — exact commands, file layout, render speeds, failure fixes, stitching.
- `references/engagement-playbook.md` — the ten techniques from the prompt-motion.com library's best work: the
  through-line object, shot-to-shot handoffs, hooks, mechanism-not-noun, no dead bar, fragments not sentences,
  the drop, caused sound, weight and stillness, bookends and the episode-to-episode bridge; plus learner beats
  (open loops, pause-and-predict, pattern interrupts, callbacks) and the handoff-sheet / critic QA.
- `references/skill-stack.md` — craft borrowed from curiosity-driven-ux, cinematic-ui-motion,
  motion-animate-ux-stack, microinteractions, web-animation-design, dataviz and unslop, distilled for a rendered
  teaching video, with the stage each plugs into and its QA tests.
