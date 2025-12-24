export interface CreateProductDTO {
  productId: string;
  nameCa: string;
  nameEs: string;
  descriptionCa: string;
  descriptionEs: string;
  price: number;
  originalPrice?: number;
  category: string;
  imageUrl?: string;
  isOutlet: boolean;
  conditionCa?: string;
  conditionEs?: string;
  inStock: boolean;
}

export interface UpdateProductDTO extends Partial<CreateProductDTO> { }

export interface Product {
  id: string; // Contentful Entry ID
  contentfulId: string; // Same as id
  productId: string; // Internal Product ID (barcode/SKU)
  name: { ca: string; es: string };
  description: { ca: string; es: string };
  price: number;
  originalPrice?: number;
  category: string;
  imageUrl: string;
  isOutlet: boolean;
  condition?: { ca: string; es: string };
  inStock: boolean;
  createdAt: string;
  updatedAt: string;
}
