# AI Failure Audit

## 1. A profile could be swiped twice in one session

- **How it was found:** Sent two `POST /api/swipe` requests to the local Express server with the same session and profile but different action IDs. Both returned 201, so the history contained the same profile twice and the derived score could count it twice.
- **Fix:** Added a MongoDB unique index on `(sessionId, profileId)`. Duplicate profiles now return 409. Concurrent retries using the same action ID return the existing swipe instead of adding another record.
- **Verification:** Sent two concurrent identical requests, then a request with a new action ID for the same profile. The first two returned 200/201, the duplicate profile returned 409, the history contained one record, and undo returned 204. The test used a temporary session and removed its own swipe.
- **Existing data:** The local database was checked before creating the index and had no duplicate session/profile groups. A different database containing duplicates requires those records to be resolved before the unique index can be created.

## 2. Malformed session IDs passed validation

- **How it was found:** Requested `GET /api/swipes/` followed by 36 hyphens. The server returned 200 because its validation only checked the allowed characters and total length.
- **Fix:** Require the hexadecimal UUID groups and hyphens in their expected positions for session and action IDs.
- **Verification:** Repeated the malformed request and confirmed HTTP 400. A normal `crypto.randomUUID()` session was accepted during the swipe and undo test.

## 3. Production preview did not proxy API requests

- **How it was found:** Inspected `vite.config.js` and found the `/api` proxy configured only under `server`, which applies to the development server. Vite preview had no equivalent configuration, so the frontend's relative `/api` requests would not reach Express through the preview server.
- **Fix:** Apply the same proxy configuration to Vite's `preview` server.
- **Verification:** Built the frontend, started Vite preview and the local Express server, then requested `/api/profiles` through the preview port. The response was HTTP 200 with a JSON array.
