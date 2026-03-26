# WEB-MDP Login (Express + Vue + Mongo) - Local only

## Requirements
- **Node.js:** `>=20 <23` (khuyến nghị Node 20 LTS)
- **MongoDB:** local hoặc Atlas

## Quick start (Windows + PowerShell)
1. Mở PowerShell ở thư mục dự án:
   - `cd "d:\Project\WEB-MDP"`
2. Cài dependencies:
   - `npm install`
3. Tạo env cho backend (copy mẫu):
   - `Copy-Item -Force .\backend\.env.example .\backend\.env`
4. Tạo env cho frontend (nếu cần):
   - `Copy-Item -Force .\frontend\.env.example .\frontend\.env`
5. Chạy backend:
   - `npm run dev:backend`
6. Chạy frontend:
   - `npm run dev:frontend`

## Backend env (`backend/.env`)
Backend sẽ validate env ở `backend/src/config/env.ts`.

Các biến chính:
- `MONGODB_URI`: chuỗi kết nối MongoDB
  - Local mặc định: `mongodb://localhost:27017/web_mdp_auth`
- `JWT_ACCESS_SECRET`: secret để ký access token (JWT)
- `JWT_ACCESS_EXPIRES_IN`: thời hạn access token (vd `15m`)
- `JWT_ISSUER`: issuer dùng để verify JWT (vd `web-mdp`)
- `REFRESH_TOKEN_COOKIE_NAME`: cookie name cho refresh token (mặc định `refresh_token`)
- `REFRESH_TOKEN_TTL_DAYS`: thời hạn refresh token khi `rememberMe=false`
- `REFRESH_TOKEN_TTL_DAYS_REMEMBER_ME`: thời hạn refresh token khi `rememberMe=true`
- `FRONTEND_URL`: origin của frontend để bật CORS với `credentials`
- `BACKEND_URL`: url backend (hiện dùng trong một số redirect/logics)
- SMTP (optional):
  - Nếu bạn cấu hình `SMTP_*` thì endpoint reset password sẽ gửi email thật.
  - Nếu không cấu hình, backend sẽ log link reset ra console (phù hợp dev).

### Seed sẵn 1 admin account
- `ADMIN_EMAIL`: email admin
- `ADMIN_PASSWORD`: mật khẩu admin (plain text, backend sẽ hash)
- `ADMIN_NAME`: tên admin (optional)

Ví dụ (mặc định trong `backend/.env.example`):
- `ADMIN_EMAIL=admin@example.com`
- `ADMIN_PASSWORD=change_me_admin_password`

Sau khi backend start xong, bạn có thể login admin bằng:
- Email: `ADMIN_EMAIL`
- Password: `ADMIN_PASSWORD`

## Frontend env (`frontend/.env`)
- `VITE_API_BASE_URL`: mặc định gọi backend tại `http://localhost:4000`

## Available auth endpoints (local)
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `POST /api/auth/refresh`
- `GET /api/auth/me`
- `POST /api/auth/forgot-password`
- `POST /api/auth/reset-password`

