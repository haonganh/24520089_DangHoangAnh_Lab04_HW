# Homework 1 Task Decomposition

Build the **Full-Stack Interactive Card-Swipe Deck** (*Hen Ho Nhung Khong Yeu* edition). The required features are keyboard and pointer input, a swipe queue, a dedicated LIFO undo stack, asymmetric scoring from derived state, and persistence through Express and Mongoose 8.

Work through the commits in order. Each entry gives a suggested commit message, the scope, and a check to run before committing. The screenshot leaves the key bindings, swipe threshold, scoring formula, card data, and saved-session scope unspecified. Check the full assignment for these details before implementing the relevant commit and document any defaults you choose.

## Implementation commits

- [x] **01 — `feat: render the initial card deck`**
  - Set up the frontend, define card IDs and display fields, and render the first card from a small ordered fixture.
  - Verify that the deck opens from the normal entry point and fits both narrow and wide viewports.

- [x] **02 — `feat: process swipes through the card queue`**
  - Add a shared swipe operation that takes a direction, removes the front card, and produces a record with the card and its direction. Render the next card or the empty-deck state.
  - Verify that successive swipes process cards in order and a swipe on an empty queue leaves state unchanged.

- [x] **03 — `feat: add a LIFO undo stack`**
  - Push each successful swipe record onto a dedicated stack. Wire the undo control to pop the latest record and return its card to the front of the queue.
  - Swipe A, then B. Verify that undo restores B first, then A, and that another undo leaves the restored queue unchanged.

- [x] **04 — `feat: connect keyboard input to swipe actions`**
  - Map the agreed keys to the shared swipe operation and handle repeated keydown events so a held key does not skip cards.
  - Verify both directions and check that relevant shortcuts respect focus in editable controls.

- [x] **05 — `feat: connect pointer gestures to swipe actions`**
  - Use Pointer Events to track the gesture and commit a swipe through the same operation when the release meets the agreed threshold. Clear gesture state on cancellation.
  - Current default: 60 CSS pixels of horizontal movement, with horizontal movement greater than vertical movement.
  - Verify both directions with mouse and touch input. Check that below-threshold and canceled gestures consume zero cards and each completed gesture consumes one.

- [x] **06 — `feat: derive asymmetric scores from swipe history`**
  - Implement the agreed scoring formula as a pure function of the swipe records still on the undo stack. Render the derived metrics after each state change.
  - Agreed scoring formula: start at 0, add 2 for each right swipe, and subtract 1 for each left swipe.
  - Verify that the two directions have the expected different effects and undo restores the exact previous score.

- [x] **07 — `feat: connect Express to MongoDB with Mongoose 8`**
  - Set up the Express server, read the MongoDB URI from the environment, and connect with Mongoose 8 using `async/await`. Define a model that can preserve queue and undo order for a saved session.
  - Verify that the server starts against a working MongoDB instance and reports a connection failure when the database is unavailable.

- [x] **08 — `feat: expose endpoints to read and save deck progress`**
  - Implement asynchronous read and save handlers. Validate inputs and distinguish missing progress, invalid input, and database errors.
  - Save a known state and read it back. Check that order is preserved and invalid input leaves the saved state intact.

- [ ] **09 — `feat: restore saved progress when the deck opens`**
  - Load the session from the API, rebuild the queue and undo stack, and derive the score. Use the initial deck for a new session and surface load failures so users can distinguish them from a fresh session.
  - Verify an existing session, a new session, and a failed load.

- [ ] **10 — `feat: persist progress after swipes and undo`**
  - Save state after successful actions. Keep writes in order so earlier progress cannot overwrite later progress, and show a save error when synchronization fails.
  - Swipe and undo rapidly, then reload after the saves finish. Verify the next card, undo order, and score. Repeat with the API unavailable to check error feedback.

- [ ] **11 — `docs: record setup and acceptance checks`**
  - Document how to configure and run the frontend, server, and database. Record any defaults and include a short checklist covering all four assignment requirements.
  - Follow the documented steps from a clean checkout and run the checklist through the normal app entry point.
