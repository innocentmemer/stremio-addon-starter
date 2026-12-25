'use strict';

const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.disable('x-powered-by');

const manifest = {
  id: 'org.example.custom-stremio-addon-starter',
  version: '1.0.0',
  name: 'Custom Add-on Starter',
  description: 'A minimal Stremio add-on used to verify hosting and manifest access.',
  resources: [],
  types: []
};

app.get('/', (_req, res) => {
  res.type('text').send('Stremio add-on server is running. Open /manifest.json to view its manifest.');
});

app.get('/manifest.json', (_req, res) => {
  res.json(manifest);
});

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

const port = Number(process.env.PORT) || 10000;
app.listen(port, '0.0.0.0', () => {
  console.log(`Stremio add-on starter listening on port ${port}`);
});
