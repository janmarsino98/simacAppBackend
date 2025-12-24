import { Router, Request, Response } from 'express';
import { pool } from '../config/database';
import { HealthCheckResponse } from '../types';
import authRoutes from './auth.routes';
import uploadRoutes from './upload.routes';
import productsRoutes from './products.routes';

const router = Router();

router.get('/health', async (req: Request, res: Response) => {
  try {
    const client = await pool.connect();
    await client.query('SELECT NOW()');
    client.release();

    const response: HealthCheckResponse = {
      status: 'ok',
      database: 'connected',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
    };

    res.json(response);
  } catch (error) {
    const response: HealthCheckResponse = {
      status: 'error',
      database: 'disconnected',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
    };

    res.status(503).json(response);
  }
});

router.use('/auth', authRoutes);
router.use('/upload', uploadRoutes);
router.use('/products', productsRoutes);

export default router;
