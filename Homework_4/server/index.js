import express from 'express';
import mongoose from 'mongoose';
import { Profile, Swipe } from './models.js';

const app = express();
const port = Number(process.env.PORT ?? 3001);
const exampleDeadline = Date.now() + 24 * 60 * 60 * 1000;
app.use(express.json());
const validSession = (value) => typeof value === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
const profiles = [
  { key: 'linh', name: 'Linh', bio: 'I enjoy exploring bookstores and trying new cafés.' },
  { key: 'minh', name: 'Minh', bio: 'I like weekend hikes and discovering new music.' },
  { key: 'an', name: 'An', bio: 'I spend my free time making pottery and growing plants.' },
];

app.get('/api/profiles', async (_req, res) => {
  try { res.json(await Profile.find().sort({ key: 1 }).lean()); }
  catch { res.status(500).json({ error: 'Could not load profiles.' }); }
});
app.get('/api/swipes/:sessionId', async (req, res) => {
  if (!validSession(req.params.sessionId)) return res.status(400).json({ error: 'Invalid session.' });
  try { return res.json(await Swipe.find({ sessionId: req.params.sessionId }).sort({ createdAt: 1, _id: 1 }).lean()); }
  catch { return res.status(500).json({ error: 'Could not load swipes.' }); }
});
app.post('/api/swipe', async (req, res) => {
  const { profileId, direction, actionId, sessionId } = req.body ?? {};
  if (!validSession(sessionId) || !validSession(actionId) || !mongoose.isValidObjectId(profileId) || !['left', 'right', 'up'].includes(direction)) return res.status(400).json({ error: 'Invalid swipe.' });
  try {
    if (!(await Profile.exists({ _id: profileId }))) return res.status(404).json({ error: 'Profile not found.' });
    const existing = await Swipe.findOne({ actionId }).lean();
    if (existing) {
      if (existing.sessionId !== sessionId || String(existing.profileId) !== profileId || existing.direction !== direction) return res.status(409).json({ error: 'Action ID conflict.' });
      return res.json(existing);
    }
    const swipe = await Swipe.create({ profileId, direction, actionId, sessionId });
    return res.status(201).json(swipe);
  } catch (error) {
    if (error.code === 11000) {
      const existing = await Swipe.findOne({ actionId }).lean();
      if (existing && existing.sessionId === sessionId && String(existing.profileId) === profileId && existing.direction === direction) return res.json(existing);
      return res.status(409).json({ error: 'Swipe already exists or action ID conflicts.' });
    }
    return res.status(500).json({ error: 'Could not save swipe.' });
  }
});
app.delete('/api/swipe/:actionId', async (req, res) => {
  const { sessionId } = req.query;
  if (!validSession(sessionId) || !validSession(req.params.actionId)) return res.status(400).json({ error: 'Invalid request.' });
  try {
    const last = await Swipe.findOne({ sessionId }).sort({ createdAt: -1, _id: -1 }).lean();
    if (!last) return res.status(404).json({ error: 'No swipe to undo.' });
    if (last.actionId !== req.params.actionId) return res.status(409).json({ error: 'Only the latest swipe can be undone.' });
    const removed = await Swipe.deleteOne({ _id: last._id });
    if (!removed.deletedCount) return res.status(409).json({ error: 'Swipe already changed.' });
    return res.status(204).end();
  } catch { return res.status(500).json({ error: 'Could not undo swipe.' }); }
});

app.get('/api/health', (_request, response) => response.json({ status: 'ok' }));
app.get('/api/sla', (_request, response) => response.json({ serverTime: Date.now(), deadline: exampleDeadline }));
async function start() {
  if (!process.env.MONGODB_URI) {
    console.error('MONGODB_URI is required.');
    process.exitCode = 1;
    return;
  }
  try {
    await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
    await Promise.all([Profile.init(), Swipe.init()]);
    await Promise.all(profiles.map((profile) => Profile.updateOne({ key: profile.key }, { $setOnInsert: profile }, { upsert: true })));
    const server = app.listen(port, '127.0.0.1', () => console.log(`API listening on http://127.0.0.1:${port}`));
    server.on('error', async () => { console.error('Unable to start API.'); process.exitCode = 1; await mongoose.disconnect(); });
  } catch {
    console.error('Unable to connect to MongoDB.');
    process.exitCode = 1;
  }
}

start();
