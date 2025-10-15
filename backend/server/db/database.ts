import { Pool } from 'pg';
import { DB_CONFIG } from '../config/settings';

export const pool = new Pool(DB_CONFIG);

async function test() {
  try {
    const client = await pool.connect();
    console.log('Conectado a la DB correctamente');
    client.release();
    process.exit(0);
  } catch (error) {
    console.error('Error al conectar la base de datos', error);
    process.exit(1);
  }
}

test();
