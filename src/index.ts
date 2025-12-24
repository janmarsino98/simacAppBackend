import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import helmet from 'helmet';
import { corsMiddleware } from './middleware/cors';
import { errorHandler } from './middleware/errorHandler';
import routes from './routes';
import { validateEnv } from './config/env';
import { testDatabaseConnection } from './config/database';

validateEnv();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(corsMiddleware);
app.use(express.json({ limit: '10mb' }));

app.use('/', routes);

app.use(errorHandler);

async function startServer() {
  try {
    await testDatabaseConnection();
    console.log('Database connection successful');

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
