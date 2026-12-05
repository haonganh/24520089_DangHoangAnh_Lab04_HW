# AI Assistance Rules for Homework 3

## Collaboration

- Read the supplied assignment, `task_decomposition.md`, and relevant project files before editing. Follow the student's latest instructions and explain changes and verification in Vietnamese when reporting back.
- Keep each planned change small, verify its acceptance checks, and create a separate commit when requested. Push when the student explicitly requests it. Preserve unrelated changes and inspect Git status and staged files before committing.
- The supplied slide leaves photo data, gallery presentation, and unknown-ID behavior unspecified. Clearly document choices and revise them when the student provides additional requirements.
- Do not use the Anthropic design skill for this assignment.

## URL and dialog behavior

- Use `PhotoGalleryLayout.jsx`, React Router's `useSearchParams`, and a native HTML `<dialog>` as specified. Treat the URL's `photoId` as the source of truth for the selected photo.
- Preserve unrelated query parameters when setting or removing `photoId`. Handle invalid or missing IDs safely. Keep direct navigation, refresh, and browser Back and Forward consistent with the dialog state.
- Synchronize `showModal()` and `close()` using a dialog ref and effect. Check the actual dialog state before invoking native methods and clean up safely under React Strict Mode. Handle native cancel and close events without producing an update loop or unwanted history entries.

## Accessibility and verification

- Give every photo control an accessible name and every meaningful image suitable alternative text. Label the dialog and provide a visible, keyboard-accessible close control.
- Move focus into the modal when it opens, retain native modal focus containment, and restore focus to the initiating control when possible. Handle direct links where there is no initiating control and keep focus visible.
- Check keyboard use, Escape, direct links, refresh, Back and Forward, invalid IDs, unrelated URL parameters, and narrow screens. Distinguish manual or automated checks actually run from checks still pending.
- Report the files changed, verification results, assumptions, and unresolved issues. Mark a checklist item complete only after its stated verification passes.
