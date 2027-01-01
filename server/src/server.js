import mongoose from 'mongoose';
import app from './app.js';
import { connectDB } from './config/db.js';
import { logger } from './config/logger.js';

const PORT = process.env.PORT || 5000;

try {
  await connectDB(process.env.MONGO_URI);
} catch (err) {
  logger.fatal(err, 'Database connection failed');
  process.exit(1);
}

const server = app.listen(PORT, () => logger.info(`Server running on port ${PORT}`));

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    server.close(async () => {
      await mongoose.disconnect();
      process.exit(0);
    });
  });
}