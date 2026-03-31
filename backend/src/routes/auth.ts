import { Router, Request, Response } from 'express';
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

/**
 * @swagger
 * /api/auth/signup:
 *   post:
 *     summary: Đăng ký tài khoản mới
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *                 minLength: 8
 *               name:
 *                 type: string
 *               rememberMe:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Đăng ký thành công
 *       409:
 *         description: Email đã tồn tại
 */
authRouter.post(
  '/signup',
  asyncHandler(async (req: Request, res: Response) => {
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

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Đăng nhập
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *               rememberMe:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Đăng nhập thành công
 *       401:
 *         description: Sai thông tin đăng nhập
 */
authRouter.post(
  '/login',
  asyncHandler(async (req: Request, res: Response) => {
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

/**
 * @swagger
 * /api/auth/logout:
 *   post:
 *     summary: Đăng xuất
 *     tags: [Auth]
 *     responses:
 *       200:
 *         description: Đăng xuất thành công
 */
authRouter.post(
  '/logout',
  asyncHandler(async (req: Request, res: Response) => {
    const refreshToken = req.cookies?.[env.REFRESH_TOKEN_COOKIE_NAME] ?? null;
    await logoutWithRefreshToken(refreshToken);
    clearRefreshCookie(res);
    return res.json({ ok: true });
  })
);

/**
 * @swagger
 * /api/auth/refresh:
 *   post:
 *     summary: Làm mới access token bằng refresh token cookie
 *     tags: [Auth]
 *     responses:
 *       200:
 *         description: Refresh thành công
 *       401:
 *         description: Refresh token không hợp lệ hoặc hết hạn
 */
authRouter.post(
  '/refresh',
  asyncHandler(async (req: Request, res: Response) => {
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

/**
 * @swagger
 * /api/auth/me:
 *   get:
 *     summary: Lấy thông tin user hiện tại
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Thành công
 *       401:
 *         description: Unauthorized
 */
authRouter.get(
  '/me',
  requireAuth,
  asyncHandler(async (req: any, res: Response) => {
    const user = await getMe(req.authUser?._id as string);
    if (!user) throw new HttpError(401, 'Unauthorized');
    return res.json({ user });
  })
);

/**
 * @swagger
 * /api/auth/forgot-password:
 *   post:
 *     summary: Yêu cầu đặt lại mật khẩu
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email]
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *     responses:
 *       200:
 *         description: Luôn trả về 200 để bảo mật
 */
authRouter.post(
  '/forgot-password',
  asyncHandler(async (req: Request, res: Response) => {
    const body = forgotPasswordSchema.parse(req.body);
    await createPasswordResetRequest(body.email);
    // Avoid leaking whether email exists.
    return res.json({
      message: 'If the email exists, a reset link will be sent'
    });
  })
);

/**
 * @swagger
 * /api/auth/reset-password:
 *   post:
 *     summary: Đặt lại mật khẩu bằng token
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [token, newPassword]
 *             properties:
 *               token:
 *                 type: string
 *               newPassword:
 *                 type: string
 *                 minLength: 8
 *     responses:
 *       200:
 *         description: Đặt lại mật khẩu và đăng nhập thành công
 *       400:
 *         description: Token không hợp lệ hoặc hết hạn
 */
authRouter.post(
  '/reset-password',
  asyncHandler(async (req: Request, res: Response) => {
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

