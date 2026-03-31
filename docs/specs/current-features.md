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
- Auth Routes: `/login`, `/signup`, `/forgot-password`, `/reset-password`.
- Admin/User Dashboard (`/dashboard`) sử dụng `DashboardLayout` kèm Sidebar:
  - `/dashboard/profile`: Xem thông tin account.
  - `/dashboard/change-password`: Đổi mật khẩu.
  - `/dashboard/weather`: Xem thời tiết.
  - `/dashboard/monitor`: Xem thông số hệ thống.
  - `/dashboard/facebook`: Tính năng Facebook.
- Logout qua action trên giao diện Dashboard.

## API Documentation
- Swagger UI (`/api-docs`): Tài liệu tương tác cho toàn bộ các API Backend (Auth, Profile, v.v.).

## Admin account (seed)
- Khi backend start, nếu có `ADMIN_EMAIL` và `ADMIN_PASSWORD` trong env thì hệ thống seed user role `admin` nếu chưa tồn tại.

