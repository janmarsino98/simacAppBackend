import cloudinary from '../config/cloudinary';
import { UploadError } from '../types/errors';

export interface CloudinaryResult {
  publicId: string;
  secureUrl: string;
}

export class CloudinaryService {
  static async uploadImage(filePath: string): Promise<CloudinaryResult> {
    try {
      const result = await cloudinary.uploader.upload(filePath, {
        folder: 'productos_app',
      });

      return {
        publicId: result.public_id,
        secureUrl: result.secure_url,
      };
    } catch (error) {
      console.error('Cloudinary upload error:', error);
      throw new UploadError('Error al subir la imagen a Cloudinary');
    }
  }

  static async deleteImage(publicId: string): Promise<{ result: string }> {
    try {
      const result = await cloudinary.uploader.destroy(publicId);
      return { result: result.result };
    } catch (error) {
      console.error('Cloudinary delete error:', error);
      throw new UploadError('Error al eliminar la imagen de Cloudinary');
    }
  }
}