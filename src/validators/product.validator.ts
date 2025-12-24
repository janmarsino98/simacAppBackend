import { z } from 'zod';

const booleanSchema = z.preprocess((val) => {
  if (typeof val === 'string') {
    return val === 'true';
  }
  return val;
}, z.boolean());

export const createProductSchema = z.object({
  productId: z.string().min(1, "Product ID is required"),
  nameCa: z.string().min(1, "Name (CA) is required").max(200),
  nameEs: z.string().min(1, "Name (ES) is required").max(200),
  descriptionCa: z.string().min(1, "Description (CA) is required").max(2000),
  descriptionEs: z.string().min(1, "Description (ES) is required").max(2000),
  price: z.coerce.number().positive("Price must be positive"),
  originalPrice: z.coerce.number().positive("Original price must be positive").optional(),
  category: z.enum(['electronica', 'informatica', 'outlet', 'accesorios']),
  isOutlet: booleanSchema,
  conditionCa: z.string().max(500).optional(),
  conditionEs: z.string().max(500).optional(),
  inStock: booleanSchema,
});

export const updateProductSchema = createProductSchema.partial();

export const productQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
  category: z.string().optional(),
  search: z.string().optional(),
  isOutlet: z.preprocess((val) => {
    if (typeof val === 'string') {
        if (val === 'true') return true;
        if (val === 'false') return false;
    }
    return val;
  }, z.boolean().optional()),
  inStock: z.preprocess((val) => {
    if (typeof val === 'string') {
        if (val === 'true') return true;
        if (val === 'false') return false;
    }
    return val;
  }, z.boolean().optional()),
  sortBy: z.enum(['name', 'price', 'createdAt']).default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});
