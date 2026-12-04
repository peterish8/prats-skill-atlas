---
name: starterp
description: Print the paste-ready starter prompt for the next Vidocine Remotion-prototype session, taken from the current CLAUDE-HANDOFF.md. Use when the user types /starterp or asks for the next-session starter prompt.
---

# starterp: next-session starter prompt

Print the starter prompt the owner pastes into a new session. Read and print only: no edits, renders, builds or git commands.

## Steps

1. Read `~\Desktop\Vidocine-remotion-prototype\CLAUDE-HANDOFF.md`.
2. Find the section `## Starter prompt (copy/paste into the next session)` and take the first fenced ```text block under it.
3. Reply with that block exactly as written, inside one ```text fence so it is easy to copy. Above it, write one short line giving the handoff's "Last updated" date.
4. If the handoff is missing or has no starter block, print the fallback prompt below instead, and say in one line that it came from the fallback and may be out of date.

Do not rewrite, shorten or "improve" the prompt. If the user asks to change it, edit the block in CLAUDE-HANDOFF.md (the single source) and print it again.

## Fallback prompt (2026-10-24)

```text
Continue the Vidocine Remotion prototype in:
~\Desktop\Vidocine-remotion-prototype

Read these first, in order:
1. CLAUDE-HANDOFF.md (the whole file: state, findings, decisions, plan, directions to think and not to think)
2. bench/REMOTION-NATIVE-PROTOTYPE.md (the top two sections: Status, then "Step 0 checkpoint and first Step 1 changes")
3. CLAUDE.md
Raw measured results are in bench/results/2026-10-24-remotion-step0/.

Ground rules:
- Run git status first. Preserve all dirty and untracked work, including the stray "=1" file. Do not commit, push or clean anything.
- Do not edit the original lesson worktree ~\Desktop\Frnds\_worktrees\explainer-studio-fs-local, or anything under ~\Desktop\Frnds.
- Do not rewrite the lesson TSX under examples/remotion/.
- Working mode: a Sonnet subagent writes the code. You review, debug, build, test and gate it against identical output hashes or decoded-frame metrics.
- Long renders and benchmarks run in the background, one at a time. Before timing anything, check the machine is idle: no Windows Search indexer burst, no other heavy jobs. Compare only back-to-back paired runs.
- No speed or parity claim without a fresh, paired, recorded run.

Current numbers:
- Remotion's fastest mode is 286.630 s (official CLI, full-video composition, 22 tabs). 20x means 14.33 s or less.
- Our best fresh CFR run is 37.850 s (MP4 F749A3E1...).
- The new opt-in VFR mode (--cfr-input false --reuse-identical-frames true) passed its decoded-frame gates: 52.1 dB average vs our CFR, Remotion SSIM 0.952559, audio identical.

Start with the handoff's "Next steps":
1. Finish the Step 1d gates: test Chrome playback and seeking of target/native-remotion/step0/vfr-gate/vfr.mp4 in the built-in browser, then run one clean interleaved fresh CFR vs VFR pair. Add a Step 1d section to the bench log.
2. Run the concurrency x painter-threads sweep on cached inputs.
3. Step 3b: find and benchmark popular open-source Remotion alternatives on one shared test scene. Check each licence before reusing any code.
4. Then Step 2: native layout in Rust.
Stop after each step and report measured numbers in plain words.
```
