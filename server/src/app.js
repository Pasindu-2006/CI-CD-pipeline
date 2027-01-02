import express from 'express';
import { pinoHttp } from 'pino-http';
import { logger } from './config/logger.js';
import taskRoutes from './routes/task.routes.js';
import { notFound, errorHandler } from './middleware/error.middleware.js';

const app = express();

app.use(pinoHttp({ logger }));
app.use(express.json());

app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/tasks', taskRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;