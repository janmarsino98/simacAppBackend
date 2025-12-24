# Configuración de Base de Datos PostgreSQL

## Opción 1: Usando pgAdmin (Interfaz Gráfica)

1. **Abrir pgAdmin** (si tienes instalado)
2. **Conectarse al servidor PostgreSQL**
   - Usuario por defecto: `postgres`
   - Contraseña: la que configuraste durante la instalación
3. **Crear la base de datos:**
   - Click derecho en "Databases" → "Create" → "Database"
   - Nombre: `simac`
   - Owner: `postgres`
   - Click "Save"
4. **Ejecutar el script:**
   - Click derecho en la base de datos `simac` → "Query Tool"
   - Abrir el archivo `setup.sql`
   - Click en el botón "Execute" (▶)

## Opción 2: Usando línea de comandos (psql)

### Paso 1: Abrir psql
Busca en el menú de inicio "SQL Shell (psql)" o abre cmd y navega a:
```
cd "C:\Program Files\PostgreSQL\[VERSION]\bin"
```

### Paso 2: Conectarse a PostgreSQL
```bash
# Se te pedirá:
# Server [localhost]: [ENTER]
# Database [postgres]: [ENTER]
# Port [5432]: [ENTER]
# Username [postgres]: [ENTER]
# Password: [TU_CONTRASEÑA]
```

### Paso 3: Crear la base de datos
```sql
CREATE DATABASE simac;
```

### Paso 4: Conectarse a la nueva base de datos
```sql
\c simac
```

### Paso 5: Ejecutar el script
```sql
\i 'C:/Users/janma/Documents/ProductosApp/backend/database/setup.sql'
```

O copiar y pegar todo el contenido del archivo `setup.sql`

## Opción 3: Usando DBeaver, DataGrip u otro cliente SQL

1. Conectarse a PostgreSQL (localhost:5432, usuario: postgres)
2. Crear base de datos `simac`
3. Abrir y ejecutar el archivo `setup.sql`

## Verificación

Después de ejecutar el script, verifica que las tablas se crearon:
```sql
\dt  -- En psql
-- O en pgAdmin/otros clientes:
SELECT table_name FROM information_schema.tables
WHERE table_schema = 'public';
```

Deberías ver las tablas:
- `admins`
- `productos`

## Próximos Pasos

Una vez creada la base de datos, actualiza el archivo `.env`:

```env
DATABASE_URL=postgresql://postgres:TU_CONTRASEÑA@localhost:5432/simac
```

Reemplaza `TU_CONTRASEÑA` con la contraseña de tu usuario postgres.
