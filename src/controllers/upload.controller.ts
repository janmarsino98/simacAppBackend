import { Request, Response, NextFunction } from 'express';
import { CloudinaryService } from '../services/cloudinary.service';
import fs from 'fs/promises';
import { BadRequestError, UploadError } from '../types/errors';

export class UploadController {
  static async uploadImage(req: Request, res: Response, next: NextFunction) {
    try {
      if (!req.file) {
        throw new BadRequestError('No se ha proporcionado ningún archivo de imagen');
      }

      const result = await CloudinaryService.uploadImage((req as any).file.path);

      // Eliminar el archivo temporal
      await fs.unlink((req as any).file.path).catch(err => console.error('Error deleting temp file:', err));

      res.status(201).json({
        message: 'Imagen subida exitosamente',
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  static async deleteImage(req: Request, res: Response, next: NextFunction) {
    try {
      const { publicId } = req.params;

      if (!publicId) {
        throw new BadRequestError('Se requiere el publicId de la imagen');
      }

      const result = await CloudinaryService.deleteImage(publicId);

      res.status(200).json({
        message: 'Imagen eliminada exitosamente',
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }
}
