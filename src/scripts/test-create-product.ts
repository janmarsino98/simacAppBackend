import dotenv from 'dotenv';
import { ContentfulService } from '../services/contentful.service';

dotenv.config();

async function testCreate() {
    console.log('--- Probando creación de producto ---');
    try {
        const product = await ContentfulService.createProduct({
            productId: 'TEST-' + Date.now(),
            nameCa: 'Producto de prueba ' + Date.now(),
            nameEs: 'Producto de prueba ' + Date.now(),
            descriptionCa: 'Descripción de prueba',
            descriptionEs: 'Descripción de prueba',
            price: 99.99,
            category: 'test',
            imageUrl: 'https://example.com/image.jpg',
            isOutlet: false,
            inStock: true,
            conditionCa: 'Nuevo',
            conditionEs: 'Nuevo'
        });
        console.log('✅ Producto creado con éxito:', product.id);
        console.log('imageUrl en el producto devuelto:', product.imageUrl);
    } catch (error: any) {
        console.error('❌ Error al crear producto:');
        if (error.message) {
            try {
                const parsed = JSON.parse(error.message);
                console.error(JSON.stringify(parsed, null, 2));
            } catch {
                console.error(error.message);
            }
        } else {
            console.error(error);
        }
    }
}

testCreate();
