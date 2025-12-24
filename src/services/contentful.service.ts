import { Product, CreateProductDTO } from '../types/product.types';
import { getEnvironment } from '../config/contentful';

export class ContentfulService {
  private static contentTypeId = 'product';

  private static mapEntryToProduct(entry: any): Product {
    const fields = entry.fields;
    return {
      id: entry.sys.id,
      contentfulId: entry.sys.id,
      productId: fields.productId?.['ca-ES'] || fields.productId?.['es'] || '',
      name: {
        ca: fields.name?.['ca-ES'] || '',
        es: fields.name?.['es'] || '',
      },
      description: {
        ca: fields.description?.['ca-ES'] || '',
        es: fields.description?.['es'] || '',
      },
      price: fields.price?.['ca-ES'] || fields.price?.['es'] || 0,
      originalPrice: fields.originalPrice?.['ca-ES'] || fields.originalPrice?.['es'],
      category: fields.category?.['ca-ES'] || fields.category?.['es'] || '',
      imageUrl: fields.image?.['ca-ES'] || fields.image?.['es'] || '',
      isOutlet: fields.isOutlet?.['ca-ES'] || fields.isOutlet?.['es'] || false,
      inStock: fields.inStock?.['ca-ES'] || fields.inStock?.['es'] || false,
      condition: {
        ca: fields.condition?.['ca-ES'] || '',
        es: fields.condition?.['es'] || '',
      },
      createdAt: entry.sys.createdAt,
      updatedAt: entry.sys.updatedAt,
    };
  }

  static async getProducts(filters?: any): Promise<Product[]> {
    const env = await getEnvironment();
    const query: any = {
      content_type: this.contentTypeId,
      limit: 100,
    };

    if (filters?.category) {
      query['fields.category.ca-ES'] = filters.category;
    }

    // Simplificación: Contentful query API es compleja para búsquedas de texto en management sdk,
    // normalmente se usa el delivery sdk para esto. Pero aquí estamos usando el management sdk.
    const entries = await env.getEntries(query);
    return entries.items.map(this.mapEntryToProduct);
  }

  static async getProduct(id: string): Promise<Product | null> {
    try {
      const env = await getEnvironment();
      const entry = await env.getEntry(id);
      return this.mapEntryToProduct(entry);
    } catch (error) {
      return null;
    }
  }

  static async createProduct(data: CreateProductDTO, imageUrl?: string): Promise<Product> {
    const env = await getEnvironment();

    const entry = await env.createEntry(this.contentTypeId, {
      fields: {
        productId: { 'ca-ES': data.productId, 'es': data.productId },
        name: { 'ca-ES': data.nameCa, 'es': data.nameEs },
        description: { 'ca-ES': data.descriptionCa, 'es': data.descriptionEs },
        price: { 'ca-ES': data.price, 'es': data.price },
        originalPrice: { 'ca-ES': data.originalPrice, 'es': data.originalPrice },
        category: { 'ca-ES': data.category, 'es': data.category },
        image: { 'ca-ES': imageUrl || data.imageUrl || '', 'es': imageUrl || data.imageUrl || '' },
        isOutlet: { 'ca-ES': data.isOutlet, 'es': data.isOutlet },
        inStock: { 'ca-ES': data.inStock, 'es': data.inStock },
        condition: { 'ca-ES': data.conditionCa || '', 'es': data.conditionEs || '' }
      }
    });

    // Publicar la entrada para que sea visible
    await entry.publish();

    return this.mapEntryToProduct(entry);
  }

  static async updateProduct(id: string, data: any): Promise<Product> {
    const env = await getEnvironment();
    let entry = await env.getEntry(id);

    // Actualizar campos (solo los proporcionados)
    const newFields = { ...entry.fields };

    if (data.nameCa) newFields.name['ca-ES'] = data.nameCa;
    if (data.nameEs) newFields.name['es'] = data.nameEs;
    if (data.descriptionCa) newFields.description['ca-ES'] = data.descriptionCa;
    if (data.descriptionEs) newFields.description['es'] = data.descriptionEs;
    if (data.price !== undefined) newFields.price = { 'ca-ES': data.price, 'es': data.price };
    if (data.imageUrl) newFields.image = { 'ca-ES': data.imageUrl, 'es': data.imageUrl };
    if (data.category) newFields.category = { 'ca-ES': data.category, 'es': data.category };
    if (data.isOutlet !== undefined) newFields.isOutlet = { 'ca-ES': data.isOutlet, 'es': data.isOutlet };
    if (data.inStock !== undefined) newFields.inStock = { 'ca-ES': data.inStock, 'es': data.inStock };

    entry.fields = newFields;
    entry = await entry.update();
    await entry.publish();

    return this.mapEntryToProduct(entry);
  }

  static async deleteProduct(id: string): Promise<boolean> {
    const env = await getEnvironment();
    try {
      const entry = await env.getEntry(id);
      await entry.unpublish();
      await entry.delete();
      return true;
    } catch (error) {
      return false;
    }
  }
}