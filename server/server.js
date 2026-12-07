import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';
import { createApp } from './src/app.js';
import { connectDB, disconnectDB } from './src/config/db.js';

dotenv.config({ path: fileURLToPath(new URL('./.env', import.meta.url)) });

const PORT = Number(process.env.PORT) || 5000;
const app = createApp();

async function startServer() {
  try {
    await connectDB();
  } catch (error) {
    const errorType = error instanceof Error ? error.name : 'UnknownError';
    const errorCode =
      error && typeof error === 'object' && 'code' in error ? error.code : null;
    const errorMessage = error instanceof Error ? error.message : '';

    if (errorCode === 18 || /authentication failed|bad auth/i.test(errorMessage)) {
      console.error(
        'MongoDB authentication failed. Verify the Atlas database user and password in server/.env.',
      );
    } else {
      console.error(
        `MongoDB connection failed (${errorType}). Check MONGODB_URI and MongoDB network access.`,
      );
    }

    process.exitCode = 1;
    return;
  }

  const server = app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT} (MongoDB connected)`);
  });

  const shutdown = async () => {
    server.close(async () => {
      await disconnectDB();
      process.exit(0);
    });
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

void startServer();
