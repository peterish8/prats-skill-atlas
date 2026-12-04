---
name: plan-day
description: Plans the user's day into today's Obsidian daily note so the tasks show up live in the Notch app (their Dynamic-Island-style notch). Reads the notch settings in %APPDATA%\Notch\todo.json, finds or creates today's daily note, and writes a timed task list under the "## Plan" heading in the exact markdown the notch parses. Use when the user says "plan my day", "plan today", "schedule my day", "/plan-day", "put my day in the notch", or asks for a to-do list for today.
---

# plan-day

Write today's plan into the user's Obsidian daily note. The Notch app watches that note and shows
the tasks within about a second, checks them off, and pops open when a task's time arrives. All of
it is local markdown: no API, no app to call. The only output that matters is the note.

## 1. Find the vault and today's note

1. Read `%APPDATA%\Notch\todo.json` (on this PC `~\AppData\Roaming\Notch\todo.json`).
   Keys: `vault` (folder path), `note` (`"daily"` or a fixed relative path such as `Notch/Today.md`),
   `add_heading` (default `Plan`), `skip_headings` (default `["Tomorrow"]`).
   If the file is missing or `vault` is empty, read `%APPDATA%\obsidian\obsidian.json`, take the
   vault whose `.obsidian/daily-notes.json` exists (else the one with `"open": true`), and say which
   vault you chose.
2. If `note` is a fixed path, the note is `<vault>/<note>`.
3. If `note` is `"daily"`, resolve it exactly like the app: read `<vault>/.obsidian/daily-notes.json`
   (`folder`, `format`, `template`; missing means folder `""` and format `YYYY-MM-DD`). The note is
   `<vault>/<folder>/<today formatted>.md`. Format tokens (moment.js): `YYYY YY MM M MMM MMMM DD D Do
   dddd ddd`, literal text in `[brackets]`. Example: folder `01 Daily`, format `YYYY-MM-DD` gives
   `01 Daily/2026-10-26.md`. Use the local date, not UTC.
4. If the note does not exist, create it (and its folder). If `template` is set, copy
   `<vault>/<template>.md` and fill `{{date}}`, `{{date:FORMAT}}`, `{{title}}` (the note name),
   `{{time}}`. Otherwise start with an empty file.

## 2. Gather what the day needs

- Read the existing note, including anything already under `## Plan`, and any notes the user points
  to (project notes, a weekly plan, a calendar export).
- If the user did not already say, ask briefly, in one message: today's top priorities, fixed events
  with times (classes, meetings, gym), and when they want to start and stop. Do not interrogate; if
  they say "just plan it", build it from what the notes say and state your assumptions.

## 3. Write only the Plan section

Replace the body of the `## <add_heading>` section (create the heading at the end of the note if it
is missing) and change nothing else. Preserve every other byte: the frontmatter, other sections,
the line endings (LF or CRLF) and a leading BOM. Keep tasks the user already checked (`[x]`, `[-]`)
in the new plan. Write the file in one go (temp file + rename if you can), not line by line, because
the notch re-reads it on every save.

Format the notch parses:

```md
## Plan
### Morning
- [ ] 09:00 Deep work: write the report 🔼
    - [ ] outline
    - [ ] first draft
- [ ] 11:30-12:00 Reply to Dina ⏫
### Afternoon
- [ ] 14:30 Call mom
- [ ] Buy groceries 🔽
- [x] Post weekly update ✅ 2026-10-26
```

Rules:

- One task per line: `- [ ] text`. Done is `[x]`, in progress `[/]`, cancelled `[-]`.
- Start a timed task with `HH:MM` (24 h) or a range `HH:MM-HH:MM`. That is the reminder time: at that
  time the notch pops open on the task. No `⏰` is needed when the line starts with the time. Only
  give times to things that really have a time; leave flexible tasks untimed.
- Priority emoji at the end, optional: 🔺 highest, ⏫ high, 🔼 medium, 🔽 low.
- Sub-tasks are indented 4 spaces under their parent (the notch shows one level).
- Sub-headings like `### Morning` / `### Afternoon` are allowed inside `## Plan` and become group
  labels. Use them when the day has more than about six tasks.
- Put tasks in the order the day should go; the notch shows them in written order.
- Never leave template placeholders like `- [ ] Top 1 must: ` in the plan, and do not put plan tasks
  under a heading listed in `skip_headings` (the notch ignores those, e.g. `## Tomorrow`).
- Keep text short (it is one line in a small panel, about 30 characters shows fully). No blank task
  lines, no nested bullets that are not tasks.
- Realistic beats full: leave gaps, include meals and breaks only if the user cares, and do not
  schedule past the stop time they gave.

## 4. Show the user the result

Print the plan you wrote (the Plan section only), the path of the note, and any assumptions. Mention
that it is already live in the notch. If something failed (vault not found, note unreadable), say so
plainly instead of guessing a different location.

A format guide for other agents lives at `<vault>/Notch/AGENT.md` (the app writes it once).
