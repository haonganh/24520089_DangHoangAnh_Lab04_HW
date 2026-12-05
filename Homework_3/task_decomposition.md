# Homework 3 Task Decomposition

Implement a React photo gallery with a native HTML `<dialog>`. The selected photo is derived from the `photoId` URL query parameter through React Router's `useSearchParams`. The dialog and URL stay synchronized, including browser history and direct links. Implement keyboard focus management for the WCAG 2.2 AA requirements shown in the supplied code contract.

The image does not specify photo content, gallery layout, routing version, or behavior for unknown IDs. Use clearly identified sample data and document implementation choices unless more assignment material specifies them. Preserve unrelated query parameters when updating `photoId`.

## Planned commits

- [ ] **01 — `chore: initialize the photo gallery application`**
  - Set up the React application and router, provide a normal development entry point, and define a small ordered set of photo IDs with descriptive alternative text.
  - Verify that the app starts from a clean install and displays the gallery entry page.

- [ ] **02 — `feat: render the photo gallery`**
  - Create `PhotoGalleryLayout.jsx` and render accessible controls for selecting photos from the sample data.
  - Verify that each control has an accessible name and that images and controls fit narrow and wide viewports.

- [ ] **03 — `feat: synchronize selected photo with URL`**
  - Read `photoId` with `useSearchParams`. Set or remove only that parameter when selecting or closing a photo, leaving unrelated parameters intact. Derive the selected photo from the current URL rather than maintaining a separate selected-ID state.
  - Verify direct links, refresh, Back and Forward navigation, and preservation of other query parameters. Define and verify a safe outcome for an unknown ID.

- [ ] **04 — `feat: display selected photo in native dialog`**
  - Bind a ref to a native `<dialog>` and synchronize its open state with a valid selected photo. Use `showModal()` and `close()` safely across repeated effects and unmounting. Keep the dialog content and accessible name aligned with the selected photo.
  - Verify open, close, selecting another photo, direct links, and React Strict Mode without dialog state exceptions.

- [ ] **05 — `feat: synchronize dialog dismissal with URL`**
  - Handle the close button, Escape or native cancel, and the dialog close event without leaving `photoId` and the visible dialog out of sync. Avoid adding duplicate or conflicting history entries.
  - Verify each dismissal path, Back and Forward after closing, and unrelated query parameters.

- [ ] **06 — `feat: manage accessible dialog focus`**
  - Give the dialog an accessible name, choose a sensible initial focus, rely on native modal focus containment, and restore focus to the triggering control when it remains available. Provide a meaningful focus destination for direct links with no trigger.
  - Verify keyboard-only opening, Tab and Shift+Tab containment, Escape, visible focus, and focus restoration. Test the direct-link path separately.

- [ ] **07 — `docs: record setup and acceptance checks`**
  - Document startup, sample data and unknown-ID behavior, URL semantics, accessibility checks, and any assumptions made from the supplied image.
  - Follow the instructions from a clean checkout and check the complete gallery and modal flow in a browser.
