# AI Code Audit

## 1. API accepted a deck that could not be restored

The save endpoint accepted unknown or missing card IDs. The frontend requires all three known cards exactly once, so such a save caused subsequent loads to fail. The endpoint now rejects incomplete, duplicate, and unknown IDs before writing. The server's ID set must be updated together with the sample cards when the deck changes.

Verification used the HTTP API and local MongoDB. Invalid saves returned 400, and a previously saved valid state remained unchanged.

## 2. Unsaved progress could be lost on navigation

An in-flight or failed save existed only in memory. Reloading or closing the page could discard it without a prompt. The page now requests the browser's confirmation while a save is pending or in flight. The user can stay on the page and retry a failed save. Browser or process crashes can still lose an unsaved change.

Verification dispatched a cancelable `beforeunload` event in Chrome with a pending save and confirmed that the handler canceled it.

## 3. Overlapping load requests could overwrite a newer state

Repeated load attempts could run concurrently and apply responses out of order. A loading guard now permits one request at a time and is cleared on success or failure.

Verification invoked two load attempts before the first completed in Chrome and confirmed that only one request was sent and the deck became ready.

## Additional database startup fix

The server previously began accepting requests before the unique session index was guaranteed to exist. Startup now waits for the model indexes to initialize. Verification against local MongoDB confirmed that the unique session index existed when the server began listening.
