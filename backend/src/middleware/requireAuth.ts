import type { NextFunction, Request, Response } from 'express';
import { HttpError } from './errorHandler';
import { verifyAccessToken } from '../services/tokenService';

export function requireAuth(req: Request, _res: Response, next: NextFunction) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) {
    return next(new HttpError(401, 'Unauthorized'));
  }

  const token = auth.slice('Bearer '.length);

  try {
    const payload = verifyAccessToken(token);
    req.authUser = {
      _id: payload.sub as any,
      email: payload.email,
      role: payload.role as any
    };
    return next();
  } catch {
    return next(new HttpError(401, 'Unauthorized'));
  }
}

