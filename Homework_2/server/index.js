import express from 'express';
import { randomUUID } from 'node:crypto';
import { readFile, writeFile, rename } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const app = express();
const port = Number(process.env.PORT ?? 3001);
const storagePath = fileURLToPath(new URL('./appeals.json', import.meta.url));
const playerIds = new Set(['himass', 'tanvuu']);
let writeQueue = Promise.resolve();

app.use(express.json());

async function readAppeals() {
  try { return JSON.parse(await readFile(storagePath, 'utf8')); }
  catch (error) { if (error.code === 'ENOENT') return []; throw error; }
}

app.get('/api/appeals/:playerID', async (req, res) => {
  if (!playerIds.has(req.params.playerID)) return res.status(404).json({ error: 'Player not found.' });
  try {
    await writeQueue;
    return res.json((await readAppeals()).filter((appeal) => appeal.playerId === req.params.playerID));
  } catch { return res.status(500).json({ error: 'Could not read appeals.' }); }
});

app.post('/api/appeals/:playerID', async (req, res) => {
  if (!playerIds.has(req.params.playerID)) return res.status(404).json({ error: 'Player not found.' });
  const { name, reason } = req.body ?? {};
  if (typeof name !== 'string' || !name.trim() || typeof reason !== 'string' || reason.trim().length < 20) {
    return res.status(400).json({ error: 'Invalid appeal.' });
  }
  const appeal = { id: randomUUID(), playerId: req.params.playerID, name: name.trim(), reason: reason.trim(), createdAt: new Date().toISOString() };
  const operation = writeQueue.then(async () => {
    const appeals = await readAppeals();
    appeals.push(appeal);
    const temporary = `${storagePath}.tmp`;
    await writeFile(temporary, JSON.stringify(appeals, null, 2));
    await rename(temporary, storagePath);
  });
  writeQueue = operation.catch(() => {});
  try { await operation; return res.status(201).json(appeal); }
  catch { return res.status(500).json({ error: 'Could not save appeal.' }); }
});

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok' });
});

app.listen(port, '127.0.0.1', () => {
  console.log(`API listening at http://127.0.0.1:${port}`);
});
