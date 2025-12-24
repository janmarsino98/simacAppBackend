import { Router } from 'express';
import { ProductsController } from '../controllers/products.controller';
import { authMiddleware } from '../middleware/auth';
import { upload } from '../middleware/upload';
import { readLimiter, writeLimiter } from '../middleware/rateLimit';

const router = Router();

// All routes are protected
router.use(authMiddleware);

router.get('/', readLimiter, ProductsController.getProducts);
router.get('/categories', readLimiter, ProductsController.getCategories);
router.get('/:id', readLimiter, ProductsController.getProduct);
router.post('/', writeLimiter, upload.single('image'), ProductsController.createProduct);
router.put('/:id', writeLimiter, upload.single('image'), ProductsController.updateProduct);
router.delete('/:id', writeLimiter, ProductsController.deleteProduct);

export default router;
