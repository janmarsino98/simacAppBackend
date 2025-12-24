import { Request, Response, NextFunction } from 'express';
import { createProductSchema, updateProductSchema, productQuerySchema } from '../validators/product.validator';
import { ContentfulService } from '../services/contentful.service';
import { CloudinaryService } from '../services/cloudinary.service';
import { paginate } from '../utils/pagination';
import { BadRequestError, NotFoundError } from '../types/errors';
import fs from 'fs/promises';

export class ProductsController {

  static async getCategories(req: Request, res: Response) {
    const categories = [
      { id: 'electronica', name: 'Electrónica' },
      { id: 'informatica', name: 'Informática' },
      { id: 'outlet', name: 'Outlet' },
      { id: 'accesorios', name: 'Accesorios' }
    ];
    res.json({ success: true, data: categories });
  }

  static async getProducts(req: Request, res: Response, next: NextFunction) {
    try {
      const query = productQuerySchema.parse(req.query);

      const products = await ContentfulService.getProducts({
        category: query.category,
        search: query.search,
        isOutlet: query.isOutlet,
        inStock: query.inStock,
        sortBy: query.sortBy,
        sortOrder: query.sortOrder
      });

      const paginated = paginate(products, query.page, query.pageSize);

      res.json(paginated);
    } catch (error) {
      next(error);
    }
  }

  static async getProduct(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const product = await ContentfulService.getProduct(id);

      if (!product) {
        throw new NotFoundError('Product not found');
      }

      res.json({ success: true, data: product });
    } catch (error) {
      next(error);
    }
  }

  static async createProduct(req: Request, res: Response, next: NextFunction) {
    try {
      const data = createProductSchema.parse(req.body);

      let imageUrl: string | undefined;

      if (req.file) {
        try {
          const result = await CloudinaryService.uploadImage((req as any).file.path);
          imageUrl = result.secureUrl;
          await fs.unlink((req as any).file.path);
        } catch (uploadError) {
          if (req.file) await fs.unlink((req as any).file.path).catch(() => { });
          throw new BadRequestError('Image upload failed');
        }
      }

      const product = await ContentfulService.createProduct(data, imageUrl);

      // TODO: Implement persistent logging in upload_logs table
      console.log(`[Product Created] ID: ${product.id}, User: ${(req as any).user?.userId}, Image: ${imageUrl || 'none'}`);

      res.status(201).json({ success: true, data: product });
    } catch (error) {
      if (req.file) {
        await fs.unlink((req as any).file.path).catch(() => { });
      }
      next(error);
    }
  }

  static async updateProduct(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const data = updateProductSchema.parse(req.body);

      let existingProduct = await ContentfulService.getProduct(id);
      if (!existingProduct) throw new NotFoundError('Product not found');

      let imageUrl = existingProduct.imageUrl;

      if (req.file) {
        try {
          const result = await CloudinaryService.uploadImage((req as any).file.path);
          imageUrl = result.secureUrl;
          await fs.unlink((req as any).file.path);
        } catch (uploadError) {
          if (req.file) await fs.unlink((req as any).file.path).catch(() => { });
          throw new BadRequestError('Image upload failed');
        }
      }

      const updatedProduct = await ContentfulService.updateProduct(id, { ...data, imageUrl });

      // TODO: Implement persistent logging in upload_logs table
      console.log(`[Product Updated] ID: ${id}, User: ${(req as any).user?.userId}`);

      res.json({ success: true, data: updatedProduct });
    } catch (error) {
      if (req.file) await fs.unlink((req as any).file.path).catch(() => { });
      next(error);
    }
  }

  static async deleteProduct(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const product = await ContentfulService.getProduct(id);
      if (!product) throw new NotFoundError('Product not found');

      if (product.imageUrl) {
        // Placeholder for deleting image from Cloudinary
      }

      await ContentfulService.deleteProduct(id);

      // TODO: Implement persistent logging in upload_logs table
      console.log(`[Product Deleted] ID: ${id}, User: ${(req as any).user?.userId}`);

      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}
