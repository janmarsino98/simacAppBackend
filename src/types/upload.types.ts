export interface UploadResult {
  publicId: string;
  secureUrl: string;
  width: number;
  height: number;
  format: string;
}

export interface ImageTransformOptions {
  width?: number;
  height?: number;
  crop?: string;
  quality?: string | number;
}

export interface DeleteResult {
  result: string;
  publicId: string;
}
