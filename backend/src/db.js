import mysql from 'mysql2/promise';

const requiredSettings = ['DB_HOST', 'DB_NAME', 'DB_USER'];
const isConfigured = requiredSettings.every((key) => Boolean(process.env[key]));

export const pool = isConfigured
  ? mysql.createPool({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT || 3306),
      database: process.env.DB_NAME,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD || '',
      waitForConnections: true,
      connectionLimit: 5,
      queueLimit: 0
    })
  : null;

export async function getDatabaseStatus() {
  if (!pool) return 'not-configured';

  try {
    await pool.query('SELECT 1');
    return 'connected';
  } catch {
    return 'unavailable';
  }
}
