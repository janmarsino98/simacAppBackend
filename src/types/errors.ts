export class UnauthorizedError extends Error {
  statusCode: number;

  constructor(message: string = 'No autorizado') {
    super(message);
    this.name = 'UnauthorizedError';
    this.statusCode = 401;
  }
}

export class InvalidCredentialsError extends Error {
  statusCode: number;

  constructor(message: string = 'Credenciales inválidas') {
    super(message);
    this.name = 'InvalidCredentialsError';
    this.statusCode = 401;
  }
}

export class BadRequestError extends Error {
  statusCode: number;

  constructor(message: string = 'Solicitud inválida') {
    super(message);
    this.name = 'BadRequestError';
    this.statusCode = 400;
  }
}

export class NotFoundError extends Error {
  statusCode: number;

  constructor(message: string = 'Recurso no encontrado') {
    super(message);
    this.name = 'NotFoundError';
    this.statusCode = 404;
  }
}

// Contentful Errors

export class ContentfulError extends Error {
  statusCode: number;
  originalError?: any;

  constructor(message: string, originalError?: any) {
    super(message);
    this.name = 'ContentfulError';
    this.statusCode = 502; // Bad Gateway mostly appropriate for upstream errors
    this.originalError = originalError;
  }
}

export class EntryNotFoundError extends Error {
  statusCode: number;

  constructor(id: string) {
    super(`Entrada con ID ${id} no encontrada`);
    this.name = 'EntryNotFoundError';
    this.statusCode = 404;
  }
}

export class PublishError extends Error {
  statusCode: number;

  constructor(message: string = 'Error al publicar la entrada') {
    super(message);
    this.name = 'PublishError';
    this.statusCode = 500;
  }
}

export class VersionConflictError extends Error {
  statusCode: number;

  constructor(message: string = 'Conflicto de versión al actualizar') {
    super(message);
    this.name = 'VersionConflictError';
    this.statusCode = 409;
  }
}

export class UploadError extends Error {
  statusCode: number;

  constructor(message: string = 'Error al subir archivo') {
    super(message);
    this.name = 'UploadError';
    this.statusCode = 500;
  }
}

export class ImageNotFoundError extends Error {
  statusCode: number;

  constructor(message: string = 'Imagen no encontrada') {
    super(message);
    this.name = 'ImageNotFoundError';
    this.statusCode = 404;
  }
}