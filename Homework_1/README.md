# Homework 1 — Hẹn hò nhưng không yêu

## Run locally

Install Node.js 22 or later and start a MongoDB server. From the `Homework_1` directory, run the following in PowerShell:

```powershell
npm.cmd ci
Copy-Item .env.example .env
npm.cmd run dev
```

Open `http://127.0.0.1:3000`. If `.env` already exists, keep it and check its settings instead of copying over it. The example uses MongoDB at `127.0.0.1:27017`, the `homework_1` database, and HTTP port `3000`. Change `MONGODB_URI` or `PORT` in `.env` to match your environment. `npm.cmd start` runs the server without watch mode. Stop either server with Ctrl+C.

## Current choices

- The sample deck contains three profiles. Each browser stores a session ID in local storage, so it can reload its own progress.
- Use the left and right arrow keys, buttons, or a pointer gesture to swipe. A gesture must move at least 60 CSS pixels horizontally and farther horizontally than vertically.
- The initial score is 0. A right swipe adds 2 and a left swipe subtracts 1. Undo removes the latest swipe and recalculates the score.

## Acceptance checklist

- [ ] Swipe left and right using the keyboard, mouse, and touch. A short or canceled gesture keeps the current card.
- [ ] Swipe two cards, then undo twice. The most recently swiped card returns first, followed by the previous card.
- [ ] Check the score after left and right swipes and after undo. It follows the formula above.
- [ ] After swiping and undoing quickly, wait for the saved status and reload. Check the current card, score, and undo order. Interrupt the server before saving, then restart it and use **Thử lưu lại** to check recovery.
