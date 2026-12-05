# Fair-Play Appeal Tribunal

Run `npm ci`, then start `npm run server` and `npm run dev` in separate terminals from this directory. Open the URL printed by Vite. The development proxy forwards `/api` to port 3001.

To preview the production build, run `npm run build` followed by `npm run preview`. Keep `npm run server` running in a separate terminal so the preview can load and submit appeals.

The supplied assignment does not specify case facts, form fields, validation, persistence or an SLA duration. This implementation uses the two named players without invented case facts, a required name and a reason of at least 20 characters, local JSON storage, and an illustrative 24-hour countdown starting when a dossier panel opens. The countdown resets when the panel is remounted and is not an authoritative appeal deadline. The JSON store is intended for one local server process.
