import { Request, Response, NextFunction } from 'express';
import { loginSchema, refreshTokenSchema, AuthResponse } from '../types/auth.types';
import {
  findUserByEmail,
  findUserById,
  comparePasswords,
  generateTokens,
  verifyRefreshToken,
} from '../services/auth.service';
import { InvalidCredentialsError, UnauthorizedError, BadRequestError } from '../types/errors';

export async function login(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const validationResult = loginSchema.safeParse(req.body);

    if (!validationResult.success) {
      throw new BadRequestError(validationResult.error.issues[0].message);
    }

    const { email, password } = validationResult.data;

    const user = await findUserByEmail(email);

    if (!user) {
      throw new InvalidCredentialsError('Email o contraseña incorrectos');
    }

    const isPasswordValid = await comparePasswords(password, (user as any).password);

    if (!isPasswordValid) {
      throw new InvalidCredentialsError('Email o contraseña incorrectos');
    }

    const tokens = generateTokens({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    const response: AuthResponse = {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    };

    res.json(response);
  } catch (error) {
    next(error);
  }
}

export async function refresh(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const validationResult = refreshTokenSchema.safeParse(req.body);

    if (!validationResult.success) {
      throw new BadRequestError('Refresh token requerido');
    }

    const { refreshToken } = validationResult.data;

    let payload;
    try {
      payload = verifyRefreshToken(refreshToken);
    } catch (error) {
      throw new UnauthorizedError('Refresh token inválido o expirado');
    }

    const user = await findUserById(payload.userId);

    if (!user) {
      throw new UnauthorizedError('Usuario no encontrado');
    }

    const tokens = generateTokens({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    res.json({
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    });
  } catch (error) {
    next(error);
  }
}

export async function me(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const userId = (req as any).user?.userId;

    if (!userId) {
      throw new UnauthorizedError('Usuario no autenticado');
    }

    const user = await findUserById(userId);

    if (!user) {
      throw new UnauthorizedError('Usuario no encontrado');
    }

    res.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch (error) {
    next(error);
  }
}
