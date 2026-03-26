import type { Response } from 'express';
import { env } from '../config/env';

export function setRefreshCookie(
  res: Response,
  refreshToken: string,
  opts?: { maxAgeMs?: number }
) {
  const secure = env.NODE_ENV === 'production';

  res.cookie(env.REFRESH_TOKEN_COOKIE_NAME, refreshToken, {
    httpOnly: true,
    sameSite: 'lax',
    secure,
    path: '/api/auth',
    maxAge: opts?.maxAgeMs
  });
}

export function clearRefreshCookie(res: Response) {
  res.cookie(env.REFRESH_TOKEN_COOKIE_NAME, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: env.NODE_ENV === 'production',
    path: '/api/auth',
    maxAge: 0
  });
}

