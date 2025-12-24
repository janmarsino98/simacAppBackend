import { Router } from 'express';
import { UploadController } from '../controllers/upload.controller';
import { authMiddleware } from '../middleware/auth';
import { upload } from '../middleware/upload';

const router = Router();

// Todas las rutas requieren autenticación
router.use(authMiddleware);

router.post('/image', upload.single('image'), UploadController.uploadImage);
router.delete('/image/:publicId', UploadController.deleteImage);

export default router;
