# External Links Management Specification

## User Story
Là một người dùng Dashboard, tôi muốn có các lối tắt (shortcut) nhanh tới các trang web đối tác hoặc hệ thống liên quan (ví dụ: CSC-JSC) trực tiếp từ Sidebar để làm việc thuận tiện hơn. Các liên kết này nên được quản lý tập trung từ Backend để dễ dàng cập nhật URL khi cần thiết.

## Acceptance Criteria

### Sidebar Integration
- Sidebar hiển thị một tab mới tên là `CSC-JSC`.
- Khi người dùng di chuột qua (hover), tab có hiệu ứng giống các tab khác.
- Khi Click vào tab, trình duyệt sẽ mở URL `https://csc-jsc.com` trong một **Tab mới**.

### Backend API & Swagger
- Backend cung cấp endpoint: `GET /api/links/csc-jsc`.
- API này sẽ thực hiện `302 Redirect` tới trang đích hoặc trả về JSON chứa URL (tùy thuộc vào yêu cầu xử lý phía FE).
- Endpoint này phải xuất hiện công khai trên tài liệu **Swagger UI** (`/api-docs`).

## Technical Assumptions
- Sidebar sử dụng `v-for` lặp qua mảng `navItems`. Chúng ta sẽ thêm thuộc tính `external: true` để phân biệt với các route nội bộ.
- Backend sử dụng `express.Router` để định nghĩa nhóm `/api/links`.

## Implementation Details
- URL của `CSC-JSC` có thể được cấu hình cứng trong Router hoặc lấy từ biến môi trường `CSC_JSC_URL`.
- JSDoc `@swagger` sẽ được thêm vào file `links.ts`.
