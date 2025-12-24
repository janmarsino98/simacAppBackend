import 'dotenv/config';
import { pool } from '../config/database';
import { hashPassword } from '../services/auth.service';

const TEST_EMAIL = `test_cloudinary_${Date.now()}@test.com`;
const TEST_PASSWORD = 'password123';
const API_URL = 'http://localhost:3000';

interface ApiResponse<T> {
  message?: string;
  data: T;
}

interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: any;
}

interface UploadData {
  publicId: string;
  secureUrl: string;
}

interface DeleteData {
  result: string;
}

async function main() {
  console.log('=== Verificación de Integración Cloudinary ===\n');

  // 1. Verificar configuración
  if (process.env.CLOUDINARY_CLOUD_NAME === 'dummy' || !process.env.CLOUDINARY_CLOUD_NAME) {
    console.error('❌ Error: Las credenciales de Cloudinary en .env son "dummy" o no existen.');
    console.error('   Por favor, edita backend/.env con tus credenciales reales de Cloudinary.');
    process.exit(1);
  }

  let userId: string | null = null;
  let token: string | null = null;
  let publicId: string | null = null;

  try {
    // 2. Crear usuario temporal
    console.log('1. Creando usuario temporal...');
    const hashedPassword = await hashPassword(TEST_PASSWORD);
    const result = await pool.query(
      "INSERT INTO admins (email, name, password, role) VALUES ($1, $2, $3, 'admin') RETURNING id",
      [TEST_EMAIL, 'Test Cloudinary', hashedPassword]
    );
    userId = result.rows[0].id;
    console.log('   ✓ Usuario creado:', TEST_EMAIL);

    // 3. Obtener Token
    console.log('2. Iniciando sesión...');
    const loginRes = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: TEST_EMAIL, password: TEST_PASSWORD }),
    });

    if (!loginRes.ok) throw new Error(`Login fallido: ${loginRes.statusText}`);
    const loginData = (await loginRes.json()) as AuthResponse;
    token = loginData.accessToken;
    console.log('   ✓ Token obtenido');

    // 4. Subir imagen
    console.log('3. Subiendo imagen de prueba a Cloudinary...');

    // Crear una imagen de 1x1 pixel (PNG)
    const pixelBuffer = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64');
    const blob = new Blob([pixelBuffer], { type: 'image/png' });

    const formData = new FormData();
    formData.append('image', blob, 'pixel.png');

    const uploadRes = await fetch(`${API_URL}/upload/image`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });

    if (!uploadRes.ok) {
      const errText = await uploadRes.text();
      throw new Error(`Subida fallida (${uploadRes.status}): ${errText}`);
    }

    const uploadData = (await uploadRes.json()) as ApiResponse<UploadData>;
    publicId = uploadData.data.publicId;
    const secureUrl = uploadData.data.secureUrl;

    console.log('   ✓ Imagen subida exitosamente');
    console.log('     Public ID:', publicId);
    console.log('     URL:', secureUrl);

    if (!secureUrl.includes('cloudinary.com')) {
      throw new Error('La URL retornada no parece ser de Cloudinary');
    }

    // 5. Eliminar imagen
    console.log('4. Eliminando imagen...');
    const deleteRes = await fetch(`${API_URL}/upload/image/${encodeURIComponent(publicId)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!deleteRes.ok) {
      const errText = await deleteRes.text();
      throw new Error(`Eliminación fallida (${deleteRes.status}): ${errText}`);
    }

    const deleteData = (await deleteRes.json()) as ApiResponse<DeleteData>;
    console.log('   ✓ Imagen eliminada:', deleteData.data.result);

    console.log('\n✅ PRUEBA COMPLETADA EXITOSAMENTE');
    console.log('   La integración con Cloudinary funciona correctamente.');

  } catch (error: any) {
    console.error('\n❌ Error durante la prueba:', error.message);
    if (error.cause) console.error('   Causa:', error.cause);
  } finally {
    // 6. Limpieza
    if (userId) {
      console.log('\nLimpiando usuario temporal...');
      await pool.query('DELETE FROM admins WHERE id = $1', [userId]);
    }
    await pool.end();
  }
}

main();
