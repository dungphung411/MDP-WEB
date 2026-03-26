## Authentication (Local only)
- `POST /api/auth/signup`: tạo user bằng `email + password` (role `user`).
- `POST /api/auth/login`: đăng nhập `email + password`, trả `accessToken` và set `HttpOnly` cookie `refresh_token`.
- `POST /api/auth/logout`: thu hồi refresh token cookie.
- `POST /api/auth/refresh`: dùng refresh token cookie để lấy `accessToken` mới.
- `GET /api/auth/me`: endpoint yêu cầu auth (gửi `Authorization: Bearer <accessToken>`) để lấy thông tin user.
- `rememberMe`: kéo dài thời hạn refresh token (dựa trên `REFRESH_TOKEN_TTL_DAYS_REMEMBER_ME`).

## Reset password
- `POST /api/auth/forgot-password`: nhận email và gửi link reset (nếu chưa cấu hình SMTP thì backend sẽ log link ra console khi dev).
- `POST /api/auth/reset-password`: nhận `token + newPassword`, đặt mật khẩu mới và đăng nhập lại (cấp access/refresh token mới).

## UI (Frontend Vue)
- Routes: `/login`, `/signup`, `/forgot-password`, `/reset-password`, `/profile` (+ logout qua action).
- Trang `/profile` hiển thị thông tin user (email, name, role).

## Admin account (seed)
- Khi backend start, nếu có `ADMIN_EMAIL` và `ADMIN_PASSWORD` trong env thì hệ thống seed user role `admin` nếu chưa tồn tại.

