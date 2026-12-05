# AI Failure Architecture Audit

## Request races

Switching dossiers while an earlier request is pending can show the wrong player's appeals. The request hook aborts the previous fetch and checks its signal before updating state. Build verification passed. A delayed-network browser test remains to be performed.

## Timer drift

Subtracting one second on each callback accumulates error when a tab is backgrounded. The timer derives the remaining time from the deadline and system clock on each tick and visibility change. The example deadline resets on panel remount. Changing the system clock changes the displayed remaining time. Background and clock-change testing remains to be performed.

## Invalid submission

Client-only validation can be bypassed. The server checks required names and reason length independently. An HTTP request with a short reason returned 400. A valid write and recovery after a storage error remain to be tested.

## Storage concurrency

Overlapping writes within one server process are serialized and use a temporary file followed by rename. Multiple server processes sharing the same file are not supported. Concurrent write testing remains to be performed.
