import 'dotenv/config';
import { pool } from '../config/database';
import { hashPassword } from '../services/auth.service';
import * as readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(prompt: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
}

async function createAdmin() {
  try {
    console.log('\n=== Crear Usuario Admin ===\n');

    const email = await question('Email: ');
    const name = await question('Nombre: ');
    const password = await question('Contraseña: ');

    if (!email || !name || !password) {
      console.error('Error: Todos los campos son requeridos');
      process.exit(1);
    }

    if (password.length < 6) {
      console.error('Error: La contraseña debe tener al menos 6 caracteres');
      process.exit(1);
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      console.error('Error: Email inválido');
      process.exit(1);
    }

    console.log('\nHasheando contraseña...');
    const hashedPassword = await hashPassword(password);

    console.log('Insertando admin en la base de datos...');
    const query = `
      INSERT INTO admins (email, name, password, role)
      VALUES ($1, $2, $3, $4)
      RETURNING id, email, name, role, created_at
    `;

    const result = await pool.query(query, [email, name, hashedPassword, 'admin']);

    console.log('\n✓ Admin creado exitosamente:');
    console.log('  ID:', result.rows[0].id);
    console.log('  Email:', result.rows[0].email);
    console.log('  Nombre:', result.rows[0].name);
    console.log('  Role:', result.rows[0].role);
    console.log('  Creado:', result.rows[0].created_at);
    console.log('');

  } catch (error: any) {
    console.error('\n✗ Error al crear admin:', error.message);

    if (error.code === '23505') {
      console.error('  El email ya existe en la base de datos');
    }

    process.exit(1);
  } finally {
    rl.close();
    await pool.end();
  }
}

createAdmin();
