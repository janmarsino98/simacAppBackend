import { Pool } from 'pg';

const isProduction = process.env.NODE_ENV === 'production';
const useSSL = process.env.DATABASE_URL?.includes('supabase.co');

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: useSSL ? {
    rejectUnauthorized: false,
  } : false,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

export async function testDatabaseConnection(): Promise<void> {
  try {
    const client = await pool.connect();
    await client.query('SELECT NOW()');
    client.release();
  } catch (error) {
    console.error('Database connection failed:', error);
    throw error;
  }
}

pool.on('error', (err) => {
  console.error('Unexpected database error:', err);
});
