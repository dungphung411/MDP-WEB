import { Router } from 'express';
import { z } from 'zod';

import { HttpError, asyncHandler } from '../middleware/errorHandler';
import { requireAuth } from '../middleware/requireAuth';
import { env } from '../config/env';
import { setRefreshCookie, clearRefreshCookie } from '../services/cookieService';
import { createPasswordResetRequest, resetPasswordWithToken } from '../services/passwordResetService';
import {
  getMe,
  loginLocal,
  refreshFromRefreshToken,
  logoutWithRefreshToken,
  signupLocal,
  issueTokensForUser
} from '../services/authService';

export const authRouter = Router();

const signupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string().min(1).optional(),
  rememberMe: z.boolean().optional()
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  rememberMe: z.boolean().optional()
});

const forgotPasswordSchema = z.object({
  email: z.string().email()
});

const resetPasswordSchema = z.object({
  token: z.string().min(10),
  newPassword: z.string().min(8)
});

function getMaxAgeMs(expiresAt: Date) {
  return Math.max(0, expiresAt.getTime() - Date.now());
}

authRouter.post(
  '/signup',
  asyncHandler(async (req, res) => {
    const body = signupSchema.parse(req.body);
    const result = await signupLocal(body);

    if ('error' in result) {
      if (result.error === 'EMAIL_IN_USE') {
        throw new HttpError(409, 'Email already in use');
      }
    }

    const rememberMe = Boolean(body.rememberMe);
    const expiresAt = result.expiresAt as Date;
    setRefreshCookie(res, result.refreshToken as string, { maxAgeMs: getMaxAgeMs(expiresAt) });

    return res.json({ user: result.user, accessToken: result.accessToken });
  })
);

authRouter.post(
  '/login',
  asyncHandler(async (req, res) => {
    const body = loginSchema.parse(req.body);
    const result = await loginLocal(body);

    if ('error' in result) {
      throw new HttpError(401, 'Invalid credentials');
    }

    setRefreshCookie(
      res,
      result.refreshToken,
      { maxAgeMs: getMaxAgeMs(result.expiresAt) }
    );

    return res.json({ user: result.user, accessToken: result.accessToken });
  })
);

authRouter.post(
  '/logout',
  asyncHandler(async (req, res) => {
    const refreshToken = req.cookies?.[env.REFRESH_TOKEN_COOKIE_NAME] ?? null;
    await logoutWithRefreshToken(refreshToken);
    clearRefreshCookie(res);
    return res.json({ ok: true });
  })
);

authRouter.post(
  '/refresh',
  asyncHandler(async (req, res) => {
    const refreshToken = req.cookies?.[env.REFRESH_TOKEN_COOKIE_NAME] ?? null;
    if (!refreshToken) throw new HttpError(401, 'Unauthorized');

    const result = await refreshFromRefreshToken(refreshToken);
    if ('error' in result) {
      clearRefreshCookie(res);
      throw new HttpError(401, 'Unauthorized');
    }

    setRefreshCookie(res, result.refreshToken, { maxAgeMs: getMaxAgeMs(result.expiresAt) });
    return res.json({ user: result.user, accessToken: result.accessToken });
  })
);

authRouter.get(
  '/me',
  requireAuth,
  asyncHandler(async (req, res) => {
    const user = await getMe(req.authUser?._id as string);
    if (!user) throw new HttpError(401, 'Unauthorized');
    return res.json({ user });
  })
);

authRouter.post(
  '/forgot-password',
  asyncHandler(async (req, res) => {
    const body = forgotPasswordSchema.parse(req.body);
    await createPasswordResetRequest(body.email);
    // Avoid leaking whether email exists.
    return res.json({
      message: 'If the email exists, a reset link will be sent'
    });
  })
);

authRouter.post(
  '/reset-password',
  asyncHandler(async (req, res) => {
    const body = resetPasswordSchema.parse(req.body);

    const user = await resetPasswordWithToken(body.token, body.newPassword);
    if (!user) throw new HttpError(400, 'Invalid or expired reset token');

    // Issue fresh tokens after password reset.
    const { accessToken, refreshToken, expiresAt } = await issueTokensForUser(user, false);
    setRefreshCookie(res, refreshToken, { maxAgeMs: getMaxAgeMs(expiresAt) });

    return res.json({ user: { _id: String(user._id), email: user.email, name: user.name, role: user.role }, accessToken });
  })
);

// Local-only authentication: no OAuth routes in v1.

