import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import { fileURLToPath } from 'node:url';

dotenv.config({ path: fileURLToPath(new URL('../.env', import.meta.url)) });

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5175';

app.use(
  cors({
    origin: CLIENT_URL,
  })
);
app.use(express.json());

app.get('/api/health', (_req, res) => {
  const databaseConnected = mongoose.connection.readyState === 1;

  res.status(databaseConnected ? 200 : 503).json({
    status: databaseConnected ? 'ok' : 'degraded',
    database: databaseConnected ? 'connected' : 'disconnected',
    message: 'Salesforce clone API is running',
    timestamp: new Date().toISOString(),
  });
});

async function startServer() {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    console.error('MongoDB connection failed: MONGODB_URI is missing from server/.env.');
    process.exitCode = 1;
    return;
  }

  try {
    await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 10000 });
  } catch (error) {
    const errorType = error instanceof Error ? error.name : 'UnknownError';
    const errorCode = error && typeof error === 'object' && 'code' in error ? error.code : null;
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

  app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT} (MongoDB connected)`);
  });
}

void startServer();
