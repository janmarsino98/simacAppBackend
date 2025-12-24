import { Request, Response } from 'express';

export interface HealthCheckResponse {
  status: 'ok' | 'error';
  database: 'connected' | 'disconnected';
  version: string;
  timestamp: string;
}

export interface ErrorResponse {
  error: string;
  message: string;
  stack?: string;
}

export { Request, Response };
