# SIMAC API

API backend para el sistema de gestión de productos SIMAC.

## Requisitos

- Node.js v18 o superior
- PostgreSQL (Supabase)
- npm o yarn

## Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Configurar variables de entorno:
```bash
cp .env.example .env
```

3. Editar el archivo `.env` con tus credenciales de Supabase:
```env
PORT=3000
NODE_ENV=development
DATABASE_URL=postgresql://postgres:[PASSWORD]@db.[PROJECT].supabase.co:5432/postgres
```

## Configuración de Base de Datos

### Crear Proyecto en Supabase

1. Ir a [supabase.com](https://supabase.com)
2. Crear una cuenta o iniciar sesión
3. Crear un nuevo proyecto
4. Obtener la URL de conexión PostgreSQL desde Settings > Database

### Crear Tablas

```sql
-- Tabla de administradores
CREATE TABLE admins (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Tabla de logs de carga
CREATE TABLE upload_logs (
  id SERIAL PRIMARY KEY,
  admin_id INTEGER REFERENCES admins(id),
  filename VARCHAR(255) NOT NULL,
  records_count INTEGER NOT NULL,
  status VARCHAR(20) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

## Scripts Disponibles

### Desarrollo
```bash
npm run dev
```
Inicia el servidor en modo desarrollo con hot-reload usando nodemon.

### Build
```bash
npm run build
```
Compila el código TypeScript a JavaScript en la carpeta `dist/`.

### Producción
```bash
npm run start
```
Ejecuta el servidor compilado desde la carpeta `dist/`.

## Endpoints

### Health Check
```
GET /health
```

Respuesta exitosa:
```json
{
  "status": "ok",
  "database": "connected",
  "version": "1.0.0",
  "timestamp": "2025-12-24T12:00:00.000Z"
}
```

## Variables de Entorno

| Variable | Descripción | Requerida | Ejemplo |
|----------|-------------|-----------|---------|
| `PORT` | Puerto del servidor | No | `3000` |
| `NODE_ENV` | Entorno de ejecución | No | `development` |
| `DATABASE_URL` | URL de conexión PostgreSQL | Sí | `postgresql://user:pass@host:5432/db` |
| `ALLOWED_ORIGINS` | Orígenes CORS permitidos | No | `http://localhost:8081` |

## Estructura del Proyecto

```
simac-api/
├── src/
│   ├── config/          # Configuración (DB, env)
│   ├── middleware/      # Middlewares (CORS, error handling)
│   ├── routes/          # Definición de rutas
│   ├── types/           # Tipos TypeScript
│   └── index.ts         # Punto de entrada
├── dist/                # Código compilado
├── .env                 # Variables de entorno (no commitear)
├── .env.example         # Plantilla de variables
├── package.json
├── tsconfig.json
└── README.md
```

## Tecnologías

- **Express** - Framework web
- **TypeScript** - Lenguaje
- **PostgreSQL** - Base de datos
- **Helmet** - Seguridad HTTP
- **CORS** - Cross-Origin Resource Sharing
- **dotenv** - Gestión de variables de entorno

## Desarrollo

1. El servidor se inicia en `http://localhost:3000`
2. Verificar que el servidor está funcionando: `GET http://localhost:3000/health`
3. La base de datos debe estar conectada para que el health check retorne `200 OK`

## Seguridad

- Helmet configurado para headers de seguridad
- CORS configurado con orígenes permitidos
- Validación de variables de entorno al inicio
- Error handling centralizado
- Límite de tamaño de payload (10mb)

## Licencia

ISC
