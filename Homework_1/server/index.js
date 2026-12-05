const { once } = require('node:events');
const path = require('node:path');
const express = require('express');
const mongoose = require('mongoose');

const app = express();
const frontend = path.resolve(__dirname, '..');
const port = Number(process.env.PORT ?? 3000);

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
