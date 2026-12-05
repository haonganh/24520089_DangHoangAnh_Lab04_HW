# Homework 4

Requires Node.js 22 or later and MongoDB. From this directory, run `npm ci`, copy `.env.example` to `.env`, and start `npm run dev` and `npm run server` in separate terminals. Open the address shown by Vite. The default MongoDB database is `homework_4` and the Vite proxy targets port 3001.

The deck uses sample profiles stored in MongoDB. Since the slide does not define direction mapping, right is LIKE (+10), left is PASS (−5), and up is SUPER (−5). These mappings are provisional. A browser-local session ID identifies the swipe history. Swipes and undo are sent one at a time and the page reloads the server history after each action. `POST /api/swipe` accepts an `actionId` to identify a retry; `DELETE /api/swipe/:actionId?sessionId=...` removes the latest action.

The dossier matrix is unavailable until actual and baseline case data are supplied. Its example calculation is actual minus baseline; it is not an assignment-specified formula. The SLA is an illustrative 24 hours from server startup, resets on server restart, and is not an official deadline. The client estimates the server clock using request timing and resynchronizes on returning to the tab.
