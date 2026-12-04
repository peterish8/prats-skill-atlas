---
name: codechef-assessment-evidence
description: Capture authentic results and completion states from user-provided CodeChef skill-test links, then organize the screenshots into PDFs by subject.
metadata:
  short-description: Capture CodeChef assessment evidence
---

# CodeChef assessment evidence

Use this skill when the user provides CodeChef assessment links and asks for genuine screenshots or PDFs to document their attempts.

## Evidence rules

- Capture what CodeChef actually shows. Never create or alter a score, date, identity, result, or completion message.
- Treat each state precisely:
  - A report with a score/date is a **result report**.
  - “Successfully completed” is a **completion confirmation**; do not infer a score if none is shown.
  - “Assessment Ended” without a report is an **ended screen; result not shown**. Do not describe it as proof of attendance or completion.
  - If the page says the IP is disallowed or shows an error, preserve that state and report the limitation. Do not bypass it.
- Keep screenshots unaltered. A PDF header outside the image may identify the subject, test code, URL, and capture date; it must not make an unsupported claim.
- Never start an assessment, answer questions, retry or submit an assessment, save feedback, change account settings, or sign out. This workflow only captures pages already available to the signed-in user.
- If sign-in is required, leave the sign-in page open and ask the user to complete sign-in themselves. Do not ask for or enter their password, one-time code, or recovery credential. Resume when the user says they are signed in.
- Do not upload the PDFs to Digiicampus or another service as part of this skill. Return them for the user to review and submit.

## Workflow

1. Group the supplied URLs under the subjects the user named. Keep each subject’s links in the supplied order and retain the exact test codes.
2. Use the available browser tool to open each supplied URL. Do not substitute guessed links or visit unrelated pages.
3. Wait for the page to finish loading. Capture a screenshot of its actual state. Check that the screenshot visibly includes the CodeChef page and the relevant report, completion message, ended state, or restriction. If key evidence is below the fold, capture the additional visible section(s) needed; do not crop out contradictory information.
4. Create **one PDF per subject**, with captures in link order. Use the screenshot itself as the evidence. If adding labels outside each screenshot, include only its subject, test code, source URL, and capture date. Keep screenshots legible and preserve their aspect ratio.
5. Check that each PDF opens and contains the expected captures. Do not claim a PDF proves more than its screenshots show.
6. Return one link per subject PDF. Briefly distinguish result reports, explicit completion confirmations, ended screens without results, and any restrictions. Mention any links that could not be captured.

## Output naming

Use clear names such as `CodeChef-<Subject>-<YYYY-MM-DD>.pdf`. Save outputs in a location the user can access, and provide direct file links.
