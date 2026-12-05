# AI Failure Architecture Audit

## Request races

Switching dossiers while an earlier request is pending can show the wrong player's appeals. The request hook aborts the previous fetch and checks its signal before updating state. Build verification passed. A delayed-network browser test remains to be performed.

Implementation commit: `0a9c168` (`feat: connect appeal data to the API`). The hook was moved in `9147f7d` (`refactor: separate components per slide contracts`).

## Timer drift

Subtracting one second on each callback accumulates error when a tab is backgrounded. The timer derives the remaining time from the deadline and system clock on each tick and visibility change. The example deadline resets on panel remount. Changing the system clock changes the displayed remaining time. Background and clock-change testing remains to be performed.

Implementation commit: `eb53aaf` (`feat: add clock-based appeal SLA timer`).

## Invalid submission

Client-only validation can be bypassed. The server checks required names and reason length independently. An HTTP request with a short reason returned 400. A valid write and recovery after a storage error remain to be tested.

Implementation commits: `39f292d` (`feat: add validated accessible appeal form`) and `b074d34` (`feat: add appeal API endpoints`).

## Storage concurrency

Overlapping writes within one server process are serialized and use a temporary file followed by rename. Multiple server processes sharing the same file are not supported. Concurrent write testing remains to be performed.

Implementation commit: `b074d34` (`feat: add appeal API endpoints`).
