# Homework 2 Task Decomposition

Build the **Full-Stack Esports Fair-Play Appeal Tribunal** for the Himass and TanVuu case study. Work through the following small commits in order. Each item includes a verification check. Commit each completed item separately and wait for the student's review before continuing.

The supplied images do not define the case facts, appeal fields, validation rules, SLA deadline or starting point, submission workflow, database, and exact mapping between the forum examples and the tribunal. Consult the full assignment or confirm grading-sensitive details before implementing them. Do not invent case facts. Treat the slides' routing, form, accessibility, and request-handling examples as code contracts to adapt to the tribunal.

## Planned commits

- [x] **01 — `chore: initialize the tribunal application`**
  - Set up a React frontend with React Router v7 and an Express backend. Add development commands and a minimal entry page.
  - Verify that both processes start and the frontend opens through its normal development URL.

- [ ] **02 — `feat: add dossier navigation and nested routes`**
  - Add a dossier layout with `NavLink`, `Outlet`, and dynamic `/dossier/:playerID` routes. Define player IDs and placeholder case data with clearly identified sources or pending details.
  - Verify direct navigation, refresh, active links, and switching between player dossiers.

- [ ] **03 — `feat: display player dossier details`**
  - Retrieve the selected player with `useParams` and the player ID. Present case fields with semantic `dl`, `dt`, and `dd` elements. Show an accessible not-found message for an unknown ID.
  - Verify both known dossiers and an invalid ID, including navigation back to a valid route.

- [ ] **04 — `feat: add appeal form context`**
  - Create the appeal form and context provider for field values and updates. Define fields and initial values from the confirmed specification.
  - Verify that editing fields updates the context and that switching dossiers handles form state according to the confirmed workflow.

- [ ] **05 — `feat: validate appeal fields during render`**
  - Implement a pure validation function and derive errors synchronously from current values during rendering, without an effect-driven validation waterfall. Prevent invalid submission.
  - Check empty, invalid, corrected, and valid inputs against the confirmed rules.

- [ ] **06 — `feat: add accessible form fields and data summary`**
  - Implement reusable fields with `useId`, associated labels, `aria-invalid`, and error descriptions. Show submitted or current data as a semantic definition list where required.
  - Verify label associations, error references, keyboard use, and the displayed values.

- [ ] **07 — `feat: add a clock-based appeal SLA timer`**
  - Implement `useAppealSlaTimer()` using an absolute deadline and the current system clock delta. Recalculate on ticks and after tab visibility changes, clamp at zero, and clean up timers and listeners. Use the confirmed deadline policy.
  - Check expiry, delayed callbacks, background-tab return, deadline changes, and unmount cleanup. Record how system clock changes affect the displayed time.

- [ ] **08 — `feat: add appeal API endpoints`**
  - Add the confirmed Express read and submission endpoints, JSON parsing, server-side validation, error responses, and storage appropriate to the confirmed specification. Configure CORS for the frontend origin if the frontend and API run on separate origins.
  - Verify successful requests, invalid payloads, missing cases, and storage failures. Confirm the API and frontend agree on route names and payloads.

- [ ] **09 — `feat: connect appeal data to the API`**
  - Build a request hook using `AbortController` with guarded state updates and cleanup when the selected case changes or the component unmounts. Include the confirmed submission helper and refresh behavior.
  - Verify loading, errors, retry, successful submission, rapid dossier changes, and cancellation of stale requests. Adapt the forum-message hook pattern to the actual appeal API.

- [ ] **10 — `docs: add AI failure architecture audit`**
  - Create the required `AI_FAILURE_AUDIT.md` with observed failures or risks, evidence, root causes, fixes, and verification results. Distinguish reproduced failures from untested risks.
  - Reproduce the documented checks and confirm that each conclusion is supported by code or test output.

- [ ] **11 — `docs: document setup and acceptance checks`**
  - Document configuration, startup, known assumptions, and how to verify routing, validation, countdown behavior, API integration, and the audit deliverable.
  - Follow the instructions from a clean checkout and run the acceptance checks through the application.
