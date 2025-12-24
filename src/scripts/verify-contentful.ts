import dotenv from 'dotenv';
import { createClient } from 'contentful-management';

dotenv.config();

async function verifyContentful() {
    const spaceId = process.env.CONTENTFUL_SPACE_ID || '';
    const token = process.env.CONTENTFUL_MANAGEMENT_TOKEN || '';

    console.log('--- Verificación de Contentful ---');
    console.log('Space ID:', spaceId);
    console.log('Token starts with:', token.substring(0, 10) + '...');

    const client = createClient({
        accessToken: token,
    });

    console.log('\n1. Verificando acceso general (getSpaces)...');
    try {
        const spaces = await client.getSpaces();
        console.log(`✅ Éxito. Tienes acceso a ${spaces.items.length} espacios.`);
        spaces.items.forEach(s => {
            console.log(`   - ${s.name} (ID: ${s.sys.id})`);
        });
    } catch (e: any) {
        console.error('❌ Falló getSpaces(): El token es probablemente inválido o no tiene permisos globales.');
        console.error('Error:', e.message || e);
        return;
    }

    console.log(`\n2. Verificando acceso al espacio específico (${spaceId})...`);
    try {
        const space = await client.getSpace(spaceId);
        console.log('✅ Éxito. Conectado al espacio:', space.name);

        const envId = process.env.CONTENTFUL_ENVIRONMENT || 'master';
        console.log(`\n3. Verificando entorno (${envId})...`);
        const environment = await space.getEnvironment(envId);
        console.log('✅ Éxito. Conectado al entorno.');

        console.log('\n4. Verificando tipo de contenido "product"...');
        try {
            const contentType = await environment.getContentType('product');
            console.log('✅ Éxito. Tipo de contenido "product" encontrado.');
            console.log('Campos disponibles:');
            contentType.fields.forEach(field => {
                console.log(`   - ${field.id} (${field.type}) - ${field.name}`);
            });
        } catch (e: any) {
            console.error('❌ Error: No se encontró el Content Type "product".');
        }

    } catch (e: any) {
        console.error(`❌ Falló getSpace("${spaceId}"): El token no tiene acceso a este ID de espacio.`);
        console.error('Error:', e.message || e);
    }
}

verifyContentful();
