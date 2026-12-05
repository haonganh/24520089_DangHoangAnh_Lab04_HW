# AI Assistance Rules for Homework 2

## Collaboration

- Read the assignment images, `task_decompositon.md`, and relevant project files before making changes. Follow the student's latest instructions and explain important decisions in Vietnamese when reporting progress.
- Work on one planned commit at a time. Verify it, make the requested local commit, and wait for the student's review before beginning the next item. Adjust the plan when the student changes the scope.
- Separate confirmed requirements from assumptions. Ask for grading-sensitive missing details such as case facts, form rules, SLA deadline, persistence requirements, and endpoint contracts before treating them as fixed requirements.
- Do not use the Anthropic design skill for this assignment. Keep changes focused on the requested task and preserve the student's existing work.

## Technical contracts

- Use React Router v7 for nested dossier navigation. Use `NavLink`, `Outlet`, and `useParams`; handle unknown player IDs explicitly and render case details with semantic definition lists.
- Keep form values and updates in React Context. Derive validation errors synchronously from current values during rendering rather than synchronizing validation through `useEffect`.
- Associate every field with its label. Generate stable IDs with `useId`, set `aria-invalid` for errors, and connect error text using `aria-describedby`. Use semantic `dl`, `dt`, and `dd` for the data inspector.
- Implement `useAppealSlaTimer()` from an absolute deadline and the system clock delta. Clean up timers and event listeners, recalculate after delays or visibility changes, and define behavior at expiry according to the confirmed specification.
- Use `AbortController` and guard asynchronous state updates when fetching case data. Handle failed HTTP responses, cancellation, loading, and retry. Validate submitted data on the Express server as well as the client.
- Adapt the forum-message API examples to the confirmed tribunal endpoints. Keep frontend and backend routes consistent and configure CORS when separate origins require it.

## Verification and audit

- Check each commit through its normal entry point and run the verification listed in the task plan. Cover invalid routes, corrected form fields, timer delays, stale requests, and API failures when relevant.
- Maintain the required `AI_FAILURE_AUDIT.md` as an evidence-based architecture analysis. Record how each issue was found, its impact, its fix, and how the fix was verified. Label untested risks clearly.
- Report files changed, checks performed, results, and any remaining limitations. Mark a task complete only after its stated checks pass.

## Git

- Inspect status and the relevant diff before staging. Stage only files for the current task and preserve unrelated changes.
- Create local commits when requested. Never push to GitHub unless the student explicitly requests it. Ask before discarding existing work or rewriting history unless that specific action has already been authorized.
