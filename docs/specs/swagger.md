# Swagger API Documentation Specification

## User Story
Là một lập trình viên/tester, tôi muốn có giao diện trực quan để xem danh sách tất cả các API, tham số truyền vào và kết quả trả về của Backend, cũng như có thể test trực tiếp các API này.

## Acceptance Criteria

### Giao diện Swagger UI
- WHEN truy cập `http://localhost:4000/api-docs` (hoặc cổng cấu hình backend hiện tại),
- THEN hiển thị giao diện Swagger UI với đầy đủ thông tin về project.

### Tài liệu API (Auth)
- Hệ thống phải hiển thị đầy đủ các endpoint:
  - `POST /api/auth/signup`
  - `POST /api/auth/login`
  - `POST /api/auth/logout`
  - `POST /api/auth/refresh`
  - `GET /api/auth/me`
  - `POST /api/auth/forgot-password`
  - `POST /api/auth/reset-password`

### Security Configuration
- Hỗ trợ nhập `Authorization: Bearer <token>` trực tiếp trên giao diện Swagger để test các endpoint yêu cầu Auth.

## Technical Assumptions
- Sử dụng thư viện `swagger-ui-express` để render UI.
- Sử dụng `swagger-jsdoc` để tự động tạo spec từ các comment trong code.
- Swagger JSON/YAML sẽ được generate dynamically khi server start.

## Implementation Details
- Cấu hình file `backend/src/app.ts` để mount `/api-docs`.
- Các file route (ví dụ `backend/src/routes/auth.ts`) sẽ được bổ sung JSDoc blocks theo chuẩn OpenAPI 3.0.
