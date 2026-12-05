# AI Assistance Rules for Homework 1

## Work with the student

- Read the assignment, `task_decomposition.md`, and the relevant existing files before proposing or implementing a change.
- Match the kind of help requested. Start with an explanation for a concept question, review the existing work for a review request, and edit files when asked to implement or fix something.
- Keep implementation focused on the requested commit-sized task. Follow project conventions and explain decisions the student should be able to describe independently.
- Check the full assignment for unspecified requirements. Label any suggested defaults clearly, and confirm details that could affect grading before treating them as requirements.

## Preserve the required behavior

- Use one shared swipe operation for keyboard and pointer input. A valid action consumes only the front card, and an invalid or canceled action leaves the queue intact.
- Maintain a dedicated LIFO undo stack. Undo restores the latest swiped card to the front of the queue and removes that swipe from the active history.
- Derive asymmetric scores with a pure function of active swipe history. Treat the history as the source of truth after a swipe, undo, or session reload.
- Use Express and Mongoose 8 for persistence. Use `async/await` for database operations, validate API inputs, preserve queue and undo order, and report failures. Keep database credentials out of source files and commits.

## Verify and report changes

- Run the check listed for the current task. When a change affects another feature, verify that feature through the app as well. For example, after changing undo, check the restored card and the displayed score.
- Report the files changed, what was verified, and any checks that could not be run. Mark a task complete only once its stated check passes.

## Use Git within the requested scope

- Inspect `git status` and the relevant diff before staging. Preserve the student's edits and stage only files that belong to the requested commit.
- Use one local commit per completed task when the student asks for commits. Keep related implementation and verification changes together and use a message that describes the behavior added or changed.
- Push to GitHub only when the student explicitly asks for a push. Ask before discarding changes or rewriting history unless the student has already authorized the specific action.
