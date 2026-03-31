import { Router, Request, Response } from 'express';

export const linksRouter = Router();

/**
 * @swagger
 * /api/links/csc-jsc:
 *   get:
 *     summary: Truy cập vào hệ thống đối tác CSC-JSC
 *     tags: [External Links]
 *     responses:
 *       302:
 *         description: Chuyển hướng tới trang csc-jsc.com
 *       200:
 *         description: Trả về URL đích
 */
linksRouter.get('/csc-jsc', (_req: Request, res: Response) => {
  const targetUrl = 'https://csc-jsc.com';
  
  // Hỗ trợ cả 2 cách: Redirect hoặc trả JSON
  if (_req.headers.accept?.includes('application/json')) {
    return res.json({ url: targetUrl });
  }

  return res.redirect(targetUrl);
});
