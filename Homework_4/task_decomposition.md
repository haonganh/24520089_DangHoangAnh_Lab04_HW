# Homework 4 Task Decomposition

Build the full-stack card-swipe deck and fair-play appeal portal described in slides 31–33. Complete each small task in order, verify it, and create a separate commit. The slides specify a React frontend, Express and Mongoose 8 backend, swipe and undo behavior, a derived score and dossier matrix, and a server-synchronized appeal SLA timer.

The screenshots do not define profile data, the exact mapping of swipe directions to action types, the meaning of an upward swipe, the matrix formula, the SLA deadline, or how a swipe and its undo are persisted. Record assumptions and confirm grading-sensitive details before finalizing them. The slide's score example gives `LIKE` +10 and other actions −5. The earlier Homework 1 scoring choice is separate from this homework.

## Planned commits

- [ ] **01 — `chore: initialize homework 4 applications`**
  - Set up the React frontend and Express backend, development commands, and environment configuration. Document how to run both services.
  - Verify a clean installation, frontend entry page, and backend startup.

- [ ] **02 — `feat: render the swipe deck`**
  - Create `SwipeDeck.jsx` with sample profile data and display the current card, remaining count, and empty-deck state. Identify sample data as such.
  - Verify the initial card, accessible controls, and layout on narrow and wide viewports.

- [ ] **03 — `feat: add keyboard and pointer swipe controls`**
  - Map ArrowLeft, ArrowRight, and ArrowUp to their confirmed actions and Backspace to undo. Handle horizontal pointer gestures using the slide's greater-than-50-pixel threshold. Route inputs through shared swipe logic.
  - Verify both pointer directions, all specified keys, short or canceled gestures, repeated keys, focused text inputs, and the empty deck.

- [ ] **04 — `feat: implement swipe history and LIFO undo`**
  - Record successful actions in a dedicated history stack and restore the most recently swiped card on undo. Keep the deck and action history consistent.
  - Swipe A and B, undo twice, and verify B then A are restored. Check undo on an empty stack and swiping again after undo.

- [ ] **05 — `feat: derive asymmetric swipe score`**
  - Derive score directly from active action history during rendering. Use the slide's example of `LIKE` +10 and other actions −5 once action types are agreed.
  - Verify both scoring branches, multiple actions, and exact score restoration after undo.

- [ ] **06 — `feat: connect Express to MongoDB with Mongoose 8`**
  - Configure `MONGODB_URI` through the environment and fail clearly when it is missing. Connect with Mongoose 8 using `async/await` and without deprecated connection flags. Define profile and swipe models.
  - Verify startup with a working database, missing configuration, and a failed database connection. Keep credentials out of source control.

- [ ] **07 — `feat: expose profile and swipe endpoints`**
  - Implement `GET /api/profiles` using an asynchronous `.lean()` query and `POST /api/swipe` with input validation and error handling. Define the persistence contract for undo and retries before implementing it.
  - Verify valid and invalid requests, response status codes, database failures, and consistent results after retrying a request.

- [ ] **08 — `feat: connect the swipe deck to the API`**
  - Load profiles and save swipe actions through the backend. Handle loading and errors, and preserve a consistent deck, history, and score when requests fail or complete out of order.
  - Verify load, swipe, undo, reload, and recovery from a failed request against a real database.

- [ ] **09 — `feat: add fair-play dossier routes`**
  - Create `FairPlayAppealPortal.jsx` with `/dossier/himass` and `/dossier/tanvuu` routes and an accessible missing-route state. Do not invent case facts.
  - Verify both routes, direct navigation, refresh, and unknown paths.

- [ ] **10 — `feat: derive dossier disproportionality matrix`**
  - Implement the confirmed `computeMatrix(dossierData)` formula as derived data, using `useMemo` as shown where appropriate. Document data inputs and assumptions.
  - Verify the matrix against known examples and ensure it updates when the underlying dossier data changes.

- [ ] **11 — `feat: add server-synchronized appeal SLA timer`**
  - Implement `useAppealSlaTimer.js` against an absolute deadline and server time. Recalculate on ticks, resynchronize when the page becomes visible, and clean up timers and listeners. Define behavior for expiry and failed synchronization.
  - Verify delayed callbacks, background-tab return, server clock offset, deadline changes, expiry, synchronization failure, and component unmounting.

- [ ] **12 — `docs: document setup and acceptance checks`**
  - Document environment variables, database setup, commands, assumptions, API behavior, and checks for the deck, dossiers, matrix, and timer.
  - Follow the instructions from a clean checkout and run the acceptance checks through the normal frontend and backend entry points.
