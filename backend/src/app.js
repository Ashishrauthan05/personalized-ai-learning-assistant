import express from 'express';
import { getDatabaseStatus } from './db.js';
import { createApiRouter } from './routes.js';

const app = express();

app.disable('x-powered-by');
app.use(express.json({ limit: '1mb' }));
app.use('/api', createApiRouter());

app.get('/api/health', async (_request, response) => {
  response.json({
    status: 'ok',
    database: await getDatabaseStatus(),
    mode: 'demo'
  });
});

app.use((_request, response) => {
  response.status(404).json({ error: 'The requested API route was not found.' });
});

app.use((error, _request, response, _next) => {
  console.error(error);
  response.status(error.status || 500).json({ error: error.status ? error.message : 'The server could not complete that request.' });
});

export default app;
