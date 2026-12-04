# The voice and the chapter pattern

## Who is talking
A friend who already gets it, explaining to *you* — one viewer, who knows nothing yet — on a call.
Second person throughout: "you've got a list…", "here's where you'd mess up", "watch what happens to x".
Never "students", "guys", "everyone", "in this class", "our mentor", never a name.

## Gen Z, lightly (one beat per paragraph, max)
Use sparingly, where a human would:
- openers / turns: "okay so", "here's the thing", "real talk", "wait, it gets better", "plot twist"
- verdicts: "lowkey the most important idea in this whole episode", "that's it, that's the trick",
  "no cap, this is on the exam", "this one's a classic trap", "big brain move", "chef's kiss"
- reactions: "and that's where it gets sus", "the compiler is not having it", "it just… waits. forever."
- endings: "say less", "you've got this", "see you in the next one"
Never: anything sexual/drug-adjacent, "skibidi", "rizz", "sigma", "Ohio", "gyatt", "6-7", "unalive",
"slay queen", emoji words, or slang stacked twice in one sentence. Clarity beats vibe every time.

## Ear rules
- Short sentences, one idea each. Say what a thing IS before what it DOES.
- Never use a term before introducing it: plain meaning → official name → other names ("…that's called a
  goroutine. Some people just say a lightweight thread.").
- Symbols and code are spoken: `:=` "colon equals", `&x` "ampersand x, the address of x", `*p` "star p",
  `<-ch` "arrow ch, receive from ch", `err != nil` "err is not nil", `[]int` "a slice of ints",
  `go.mod` "go dot mod". Spell acronyms for the voice ("H T T P", "J S O N", "C R U D", "R W mutex") and add
  each to `caption_text` so captions read "HTTP".
- Numbers in words ("fifteen", "two point five"). ~157 spoken words a minute; every scene 1–6 sentences.
- Code identifiers keep their case on screen; in narration say them naturally ("the Area method").

## Episode shape
- **Cold open (hook):** an everyday moment where the idea shows up ("you tap order on a food app and five
  things happen at once…"), then "This is episode N of <Series>. <Topic>, from scratch."
- **Chapters** (4–7 per episode), each in this order — skip a beat only if it truly doesn't apply:
  1. `card` — one line asking the chapter's question.
  2. `analogy` — an everyday picture (a queue, a parking lot, a restaurant kitchen, a group chat), mapped part
     by part to the concept, out loud. Prefer the notes' analogy.
  3. `terms` — TermCard per new word: term, plain meaning, symbol/syntax, ALL "also called" names.
  4. `breakdown` — 3–5 numbered steps lit as spoken (Flow / TileRow / Recap with title).
  5. `example` — tiny worked example with small real numbers, step by step (Worked / Count).
  6. `code` — ≤ 12 lines of real Go (or the subject's language) in CodeBlock, then a **dry run**: each line
     lit as it runs, a DryRun table with every variable at each step, the printed output strip. Run it for real
     in examples.py and assert output + table.
  7. `chart` / `visual` — the same idea as a picture to scale (a memory diagram, a timeline of goroutines,
     a heap tree ↔ array, a request flowing through middleware). Use real computed data.
  8. `mistake` — when to use it, when not to, the #1 beginner mistake / exam trap ("this one's a classic").
  9. `recap` — 3–4 short lines, each lit as spoken.
- **Outro:** recap ladder of the episode + "next time…" tease of the next episode. The last episode's outro
  wraps the whole series ("you went from zero to…").

## Exam awareness
The viewer is revising for a test written from these notes. Each chapter's `mistake` beat names the trap the
notes warn about (e.g. "closing a channel twice panics", "map order isn't guaranteed", "value receiver edits a
copy"). One line per episode may say "if you remember one thing for the test…" — not more.
