# Login Feature Spec

## User Story
Người dùng muốn đăng ký và đăng nhập vào hệ thống bằng **email + mật khẩu** (local). Sau đó xem trang **hồ sơ** và **đăng xuất**. Hệ thống cũng hỗ trợ **quên mật khẩu** và **đặt lại mật khẩu**. Người dùng có **role** để phục vụ phân quyền cơ bản (ít nhất: `admin`, `user`).

## Acceptance Criteria

### Đăng ký (Signup)
WHEN người dùng gửi form `signup` với `email` hợp lệ và `password` thỏa điều kiện,
IF hệ thống chưa có user với email đó,
THEN tạo tài khoản mới và đăng nhập tự động (thiết lập phiên),
AND gán role mặc định là `user`.

WHEN email đã tồn tại,
THEN trả lỗi rõ ràng: “Email already in use”.

### Đăng nhập (Email + Password)
WHEN người dùng gửi form `login` với email/mật khẩu,
IF email tồn tại và mật khẩu đúng,
THEN thiết lập phiên và chuyển hướng tới `profile` (hoặc trang dashboard tương đương),
AND hiển thị trạng thái đăng nhập.

WHEN email không tồn tại hoặc mật khẩu sai,
THEN trả lỗi “Invalid credentials” mà không tiết lộ thông tin nhạy cảm.

### Remember Me
WHEN người dùng bật `remember me`,
THEN phiên bền hơn (refresh token có thời hạn dài hơn) so với trường hợp không bật.

### Seed tài khoản Admin
WHEN backend khởi động,
IF tồn tại `ADMIN_EMAIL` và `ADMIN_PASSWORD` trong environment,
THEN tạo (hoặc bỏ qua nếu đã tồn tại) user role `admin`.
IF thiếu `ADMIN_EMAIL` hoặc `ADMIN_PASSWORD`,
THEN hệ thống vẫn cho phép signup/login local bình thường.

### Quên mật khẩu (Forgot Password)
WHEN người dùng submit `forgot-password` với email,
THEN hệ thống phản hồi “If the email exists, a reset link will be sent”,
AND gửi email reset chứa token dùng một lần với thời hạn.

### Đặt lại mật khẩu (Reset Password)
WHEN người dùng mở đường dẫn reset hợp lệ (token chưa hết hạn, chưa bị dùng),
THEN cho phép đặt mật khẩu mới,
AND sau khi reset thành công,
THEN đăng nhập tự động và vô hiệu hóa token cũ.

WHEN token không hợp lệ/đã hết hạn/đã dùng,
THEN hiển thị thông báo lỗi phù hợp.

### Trang hồ sơ (Profile)
WHEN người dùng truy cập `profile`,
IF chưa đăng nhập,
THEN redirect tới `login`.

IF đã đăng nhập,
THEN hiển thị thông tin user cơ bản (ví dụ: email, name, role).

### Đăng xuất (Logout)
WHEN người dùng bấm `logout`,
THEN xóa/thu hồi refresh token (hoặc session server-side tương đương),
AND xóa token trên client (nếu dùng cookie thì clear cookie),
THEN redirect về `login`.

## Boundary

### In Scope
- UI/FE routes: `login`, `signup`, `forgot-password`, `reset-password`, `profile`, `logout` (hoặc action tương ứng).
- Backend APIs: đăng ký, đăng nhập (email/password), refresh/session, forgot/reset password, logout, lấy profile (`/me`).
- Phân quyền role cơ bản ở mức dữ liệu (role trả về cho FE; UI/route admin nếu có sẽ được xác định ở bước tiếp theo).
- Bảo mật tối thiểu: hashing mật khẩu, token một lần cho reset, thời hạn phiên, xử lý lỗi hợp lý.

### Out of Scope (cho v1)
- MFA/2FA.
- Email verification trước khi đăng nhập.
- Admin panel/CRUD người dùng.
- Audit logs.
- Account deletion.
- Rate limiting nâng cao/anti-bot nâng cao (chỉ xử lý cơ bản nếu framework đã có sẵn).
- OAuth (Google) - loại bỏ ở v1.

## Technical Assumptions (tạm thời để triển khai v1)
- Stack & integration:
  - Backend: **Node.js + Express** (REST API).
  - Frontend: **Vue** (SPA; gọi API theo prefix thống nhất).
  - Database: **MongoDB** (khuyến nghị schema/index rõ ràng; có unique constraints).
- Có **local user (bắt buộc)**:
  - Signup/Login email+password tạo `users` với `password_hash`.
- Role mặc định:
  - Tài khoản `admin` được seed khi backend start từ `ADMIN_EMAIL`/`ADMIN_PASSWORD`.
  - Các tài khoản local tạo qua signup gán role `user`.
- Session strategy: **JWT + refresh token** theo hướng an toàn: refresh token lưu trong `HttpOnly cookie` để giảm rủi ro XSS.
- Access token ngắn hạn; refresh token được rotate khi dùng.
- Reset password dùng token ngẫu nhiên lưu server (hoặc hashed token) và chỉ dùng một lần.

## Data Model (gợi ý)
- `users`: `id`, `email`, `password_hash`, `name`, `role`, `created_at`, `updated_at`
- `refresh_tokens` (hoặc `sessions`): `id`, `user_id`, `token_hash`, `expires_at`, `revoked_at`
- `password_reset_tokens`: `id`, `user_id`, `token_hash`, `expires_at`, `used_at`

## API Routes & Expected Contracts (định hướng)
*(Tên route có thể điều chỉnh theo structure hiện có của codebase, nhưng contract phải tương đương)*

- `POST /api/auth/signup` (email, password, name?) -> `{ user, accessToken? }`
- `POST /api/auth/login` (email, password, rememberMe?) -> `{ user, accessToken? }` (refresh token được set cookie)
- `POST /api/auth/logout` -> 200 (thu hồi refresh token / session)
- `POST /api/auth/refresh` (auth by refresh cookie) -> `{ user, accessToken }`
- `GET /api/auth/me` (auth) -> `{ user }`
- `POST /api/auth/forgot-password` (email) -> 200 (trả message chung)
- `POST /api/auth/reset-password` (token, newPassword) -> 200 và đăng nhập tự động

## Open Questions (sẽ cập nhật nếu cần)
- Các trường profile cần hiển thị (tối thiểu: email + role).
- Policy mật khẩu (tối thiểu độ dài, ký tự đặc biệt có bắt buộc không).

