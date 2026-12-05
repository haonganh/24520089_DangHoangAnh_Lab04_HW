const { once } = require('node:events');
const path = require('node:path');
const express = require('express');
const mongoose = require('mongoose');
const DeckProgress = require('./deck-progress');

const app = express();
const frontend = path.resolve(__dirname, '..');
const port = Number(process.env.PORT ?? 3000);
const deckCardIds = new Set(['linh', 'minh', 'an']);

app.use(express.json({ limit: '100kb' }));

function validId(value) {
  return typeof value === 'string' && value.length > 0 && value.length <= 100 && value.trim() === value;
}

app.get('/api/progress/:sessionId', async (request, response) => {
  if (!validId(request.params.sessionId)) {
    return response.status(400).json({ error: 'Invalid session ID.' });
  }
  try {
    const progress = await DeckProgress.findOne({ sessionId: request.params.sessionId }).lean();
    if (!progress) {
      return response.status(404).json({ error: 'Progress not found.' });
    }
    return response.json({ queue: progress.queue, undoStack: progress.undoStack });
  } catch {
    return response.status(500).json({ error: 'Could not read progress.' });
  }
});

app.put('/api/progress/:sessionId', async (request, response) => {
  const { queue, undoStack } = request.body ?? {};
  if (!validId(request.params.sessionId) || !Array.isArray(queue) || !Array.isArray(undoStack) ||
      !queue.every(validId) || !undoStack.every((swipe) => swipe && validId(swipe.cardId) &&
        (swipe.direction === 'left' || swipe.direction === 'right'))) {
    return response.status(400).json({ error: 'Invalid progress.' });
  }
  const cardIds = [...queue, ...undoStack.map((swipe) => swipe.cardId)];
  if (cardIds.length !== deckCardIds.size || new Set(cardIds).size !== cardIds.length ||
      cardIds.some((id) => !deckCardIds.has(id))) {
    return response.status(400).json({ error: 'Invalid deck cards.' });
  }
  try {
    const progress = await DeckProgress.findOneAndUpdate(
      { sessionId: request.params.sessionId },
      { queue, undoStack: undoStack.map(({ cardId, direction }) => ({ cardId, direction })) },
      { upsert: true, new: true, runValidators: true },
    ).lean();
    return response.json({ queue: progress.queue, undoStack: progress.undoStack });
  } catch {
    return response.status(500).json({ error: 'Could not save progress.' });
  }
});

app.use((error, _request, response, next) => {
  if (error.type === 'entity.parse.failed' || error.type === 'entity.too.large') {
    return response.status(error.status).json({ error: 'Invalid request body.' });
  }
  return next(error);
});

app.get(['/', '/index.html'], (_request, response) => {
  response.sendFile('index.html', { root: frontend });
});

for (const file of ['app.js', 'styles.css']) {
  app.get(`/${file}`, (_request, response) => {
    response.sendFile(file, { root: frontend });
  });
}

async function start() {
  if (!process.env.MONGODB_URI) {
    console.error('Set MONGODB_URI in the environment or in .env.');
    process.exitCode = 1;
    return;
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
    await DeckProgress.init();
  } catch {
    console.error('Could not connect to MongoDB. Check MONGODB_URI and the database service.');
    process.exitCode = 1;
    return;
  }

  try {
    const server = app.listen(port, '127.0.0.1');
    await once(server, 'listening');
    console.log(`Deck server listening at http://127.0.0.1:${server.address().port}`);
  } catch (error) {
    console.error(`Could not start the HTTP server (${error.code ?? 'unknown error'}).`);
    process.exitCode = 1;
    await mongoose.disconnect();
  }
}

start();
