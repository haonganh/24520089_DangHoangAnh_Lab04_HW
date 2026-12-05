import express from 'express';
import mongoose from 'mongoose';

const app = express();
const port = Number(process.env.PORT ?? 3001);

app.get('/api/health', (_request, response) => response.json({ status: 'ok' }));
async function start() {
  if (!process.env.MONGODB_URI) {
    console.error('MONGODB_URI is required.');
    process.exitCode = 1;
    return;
  }
  try {
    await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
    const server = app.listen(port, '127.0.0.1', () => console.log(`API listening on http://127.0.0.1:${port}`));
    server.on('error', async () => { console.error('Unable to start API.'); process.exitCode = 1; await mongoose.disconnect(); });
  } catch {
    console.error('Unable to connect to MongoDB.');
    process.exitCode = 1;
  }
}

start();
