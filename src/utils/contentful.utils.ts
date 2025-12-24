import { Entry } from 'contentful-management';
import { Product, CreateProductDTO } from '../types/product.types';

/**
 * Transforms a Contentful Entry into our internal Product interface
 */
export function formatEntryToProduct(entry: Entry): Product {
  const fields = entry.fields;
  
  // Helper to safely get value from localized field
  // Assuming 'ca-ES' is the default locale, but we check specific locales
  const getVal = (field: any, locale: string = 'ca-ES') => field?.[locale];

  return {
    id: entry.sys.id,
    contentfulId: entry.sys.id,
    productId: getVal(fields.productId),
    name: {
      ca: getVal(fields.name, 'ca-ES'),
      es: getVal(fields.name, 'es'),
    },
    description: {
      ca: getVal(fields.description, 'ca-ES'),
      es: getVal(fields.description, 'es'),
    },
    price: getVal(fields.price),
    originalPrice: getVal(fields.originalPrice),
    category: getVal(fields.category),
    imageUrl: getVal(fields.image), // Assuming field name is 'image' based on plan, mapping to imageUrl
    isOutlet: getVal(fields.isOutlet),
    condition: fields.condition ? {
      ca: getVal(fields.condition, 'ca-ES'),
      es: getVal(fields.condition, 'es'),
    } : undefined,
    inStock: getVal(fields.inStock),
    createdAt: entry.sys.createdAt,
    updatedAt: entry.sys.updatedAt,
  };
}

/**
 * Builds the fields object for Contentful creation/update
 */
export function buildFields(data: Partial<CreateProductDTO>) {
  const fields: any = {};

  if (data.productId) fields.productId = { 'ca-ES': data.productId };
  
  if (data.nameCa || data.nameEs) {
    fields.name = {};
    if (data.nameCa) fields.name['ca-ES'] = data.nameCa;
    if (data.nameEs) fields.name['es'] = data.nameEs;
  }

  if (data.descriptionCa || data.descriptionEs) {
    fields.description = {};
    if (data.descriptionCa) fields.description['ca-ES'] = data.descriptionCa;
    if (data.descriptionEs) fields.description['es'] = data.descriptionEs;
  }

  if (data.price !== undefined) fields.price = { 'ca-ES': data.price };
  
  if (data.originalPrice !== undefined) {
    fields.originalPrice = { 'ca-ES': data.originalPrice };
  }

  if (data.category) fields.category = { 'ca-ES': data.category };
  
  if (data.imageUrl) fields.image = { 'ca-ES': data.imageUrl };
  
  if (data.isOutlet !== undefined) fields.isOutlet = { 'ca-ES': data.isOutlet };
  
  if (data.conditionCa || data.conditionEs) {
    fields.condition = {};
    if (data.conditionCa) fields.condition['ca-ES'] = data.conditionCa;
    if (data.conditionEs) fields.condition['es'] = data.conditionEs;
  }

  if (data.inStock !== undefined) fields.inStock = { 'ca-ES': data.inStock };

  return fields;
}
