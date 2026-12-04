---
name: detail-handoff
description: Write a detailed handoff for the next agent session. It produces a handoff markdown file (what was done, decisions and approvals, where every artifact lives, verified facts, remaining work, plan, open questions, rules), a starter-prompt markdown file, and a short copyable kickoff prompt that points at both. Use when the user types /detail-handoff or "detail-handoff", or asks for a detailed handoff, a starter prompt for the next agent, or to wrap up a session so another agent can continue.
---

# detail-handoff

Produce three things, every time:
1. **A handoff file**: a detailed handoff document, not a summary.
2. **A starter prompt file**: what the next session is told to do.
3. **A copyable kickoff prompt**: printed in your reply, in one fenced `text` block, with absolute paths to both files.

The next agent starts cold. It does not inherit this conversation. Everything it needs must be in these files or
reachable from them by an exact path, URL or command.

## Step 1: gather before writing (do not write from memory alone)

- Re-read what the session produced: changed files (`git status --short`, `git diff --stat`), new docs, artifacts,
  boards, branches, PRs. Open the key ones to confirm they exist and say what you think they say.
- Collect the user's decisions and approvals **in their own words** (quote them briefly), with the date. Separate:
  approved, presented but not approved, rejected, still open.
- Collect verified facts the work relies on (code paths with `file:line`, versions, counts, test results), and mark
  anything unverified as unverified.
- Note the project's rules files (CLAUDE.md, DESIGN.md, AGENTS.md, etc.) the next agent must read, and the hard rules that
  bit this session.
- Check for an existing handoff in the project (`.planning/`, `docs/`, repo root). If one exists, write a new dated one
  that links to it instead of overwriting history.

## Step 2: write the handoff file

Location: the project's planning folder if it has one (`.planning/<area>/`), else `docs/handoffs/`, else the repo root.
Name: `HANDOFF-<YYYY-MM-DD>-<topic>.md`.

Use these sections. Write each one in full; skip a section only if it truly doesn't apply, and say so in one line.

1. **Read first**: the ordered list of files the next agent reads before anything else (this handoff, specs, rules
   files, older handoffs), with paths.
2. **Project context**: what the project and area are, stack and versions, branch, where the code lives, how to run,
   build and test it (exact commands).
3. **Goal and current status**: what the user wants overall, and where it stands right now in one paragraph.
4. **Decisions and approvals**: table or list with date, the decision, the user's words, and status (approved /
   presented / rejected / open). Include what the next agent is authorised to do (for example "may commit, bump the
   version, push and merge") and what still needs the user.
5. **What was done this session**: concrete changes, by area, with paths. Include fixes and why.
6. **Where everything lives**: table of artifacts (files, folders, generated outputs, URLs, canvases, PRs, branches),
   each with a one-line purpose and how to open or regenerate it.
7. **How to work with the artifacts**: exact commands and tool steps to rebuild, verify, audit, publish or deploy, including
   gotchas met this session (for example "re-read before publishing or it is refused").
8. **Verified facts**: what the code or system actually does that the work depends on, with `file:line` or commands.
   Mark anything not re-checked.
9. **Known problems and findings**: bugs, risks, performance suspects, failing tests, with evidence and how to measure.
10. **Remaining work, prioritised**: numbered, each with what done looks like.
11. **Plan for the next agent**: ordered steps, each small enough for one PR or change, with acceptance checks
    (tests, device or browser checks, version bumps, docs to update).
12. **Open questions**: each with the recommended default the agent should use if the user doesn't answer.
13. **Rules and guardrails**: the project rules that matter for this work (copied briefly with their source path), what
    must never be done, approval boundaries, commit and branch conventions.
14. **Continuation instruction**: two or three sentences telling the next agent how to start.

Style: plain sentences, concrete nouns, exact paths, no filler, no hype. Long is fine; vague is not. Don't paste huge
code; point to it with `file:line`.

## Step 3: write the starter prompt file

Same folder, `STARTER-PROMPT-<topic>.md`. Content: a line saying "copy everything below the line", then a prompt
addressed to the next agent that:
- names the project, path and branch, and says the goal in one sentence;
- lists the files to read first, in order (absolute or repo-relative paths), and says not to rely on earlier
  conversations;
- states what the user approved and what the agent is authorised to do;
- gives the numbered work order (what to do first, then next), with the project's quality gates and version or release
  steps;
- says how to treat open questions (ask once, else use the handoff's defaults);
- says how to report progress back to the user.

## Step 4: update the surrounding docs

- If an older handoff exists, add a short "Update" section at its end pointing to the new one.
- If the session made durable decisions, update the project's own docs that the rules files say to keep current
  (DESIGN.md, ROADMAP, decisions log), without claiming unbuilt work is built.
- If you keep memory for this project, save the approvals and where the handoff lives (one memory, linked).

## Step 5: reply with the copyable kickoff prompt

End your reply with one fenced `text` block the user can paste into a new session, for example:

```text
Read <absolute path to STARTER-PROMPT file> and follow it exactly. It points you to the handoff (<absolute path to
HANDOFF file>) and <key artifacts: gallery, URL, branch>. <One sentence of the goal and authority, for example: finish X,
then build it, bump the version, push and merge each step.>
```

Before the block, list in a few lines what you wrote and where (clickable relative links), and anything not committed.
