# AI Assistance Rules for Homework 4

## Collaboration and Git

- Read the assignment slides, `task_decomposition.md`, and relevant existing files before making changes. Respond to the student in Vietnamese when explaining progress and verification.
- Implement one small planned task at a time, verify its stated checks, and commit and push when the student requests that workflow. Inspect Git status and staged files first and preserve unrelated work.
- Separate confirmed requirements from assumptions. The slide examples leave the upward action, action-to-score mapping, matrix formula, SLA deadline, and undo persistence unspecified. Record choices clearly and obtain clarification when needed for correctness or grading.
- Do not use the Anthropic design skill for this assignment. Do not invent case facts for Himass or TanVuu.

## Swipe deck

- Implement the frontend in React with `SwipeDeck.jsx`. Route keyboard and pointer events through shared logic. Respect ArrowLeft, ArrowRight, ArrowUp, and Backspace and the horizontal pointer threshold shown in the slide.
- Keep successful actions in a dedicated LIFO history. Undo must restore the most recent card and remove its active action. Make invalid, canceled, or repeated input safe, including when no cards remain.
- Derive the score from active history during rendering. Follow the slide's example of +10 for `LIKE` and −5 for other actions after the action mapping is agreed.

## Backend and persistence

- Use Express and Mongoose 8 with `async/await`. Read `MONGODB_URI` from the environment, handle missing configuration, and avoid deprecated `useNewUrlParser` and `useUnifiedTopology` options and callback APIs.
- Provide `GET /api/profiles` with `.lean()` and a validated `POST /api/swipe`. Handle failed reads and writes. Agree on how persistence supports undo, retries, and concurrent operations so the frontend and backend remain consistent.
- Never commit credentials. Keep configuration examples free of real secrets.

## Dossiers and timer

- Implement `FairPlayAppealPortal.jsx` with the two dossier routes shown. Calculate the disproportionality matrix from dossier data rather than maintaining a separate mutable copy, and document the confirmed formula.
- Implement `useAppealSlaTimer.js` from an absolute deadline and server time. Resynchronize on `visibilitychange` when the page becomes visible. Clean up listeners and intervals and handle expired deadlines and synchronization failures.

## Verification

- Check each task through its normal entry point. Cover keyboard and pointer input, LIFO undo, derived scoring, invalid API input, failed persistence, both dossier routes, matrix updates, and delayed or background timer behavior.
- Report what was changed, the commands or interactions tested, results, assumptions, and checks not yet performed. Mark checklist items complete only after their checks pass.
