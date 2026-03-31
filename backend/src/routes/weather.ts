import { Router, Request, Response } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { fetchHanoiWeather } from '../services/weatherService';

export const weatherRouter = Router();

/**
 * @swagger
 * /api/weather:
 *   get:
 *     summary: Lấy dữ liệu thời tiết thực tế
 *     tags: [Weather]
 *     parameters:
 *       - in: query
 *         name: city
 *         schema:
 *           type: string
 *           enum: [hanoi, hcmc, danang, haiphong, nhatrang]
 *         description: Tên thành phố (mặc định hanoi)
 *     responses:
 *       200:
 *         description: Dữ liệu thời tiết thành công
 */
weatherRouter.get(
  '/',
  asyncHandler(async (req: Request, res: Response) => {
    const city = (req.query.city as string) || 'hanoi';
    const weatherData = await fetchHanoiWeather(city);
    return res.json(weatherData);
  })
);
