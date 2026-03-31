# Weather API Specification

## User Story
Là một người dùng Dashboard tại Hà Nội, tôi muốn xem thông tin thời tiết thực tế (nhiệt độ, độ ẩm, gió, dự báo) để có kế hoạch làm việc phù hợp, thay vì xem dữ liệu mẫu cố định.

## Acceptance Criteria

### Dữ liệu thời tiết (Đa địa điểm)
- Backend cung cấp endpoint `GET /api/weather?city=<city_name>`.
- Hỗ trợ các tỉnh thành:
    - `hanoi`: Hà Nội (`21.0285, 105.8542`)
    - `hcmc`: TP. Hồ Chí Minh (`10.8231, 106.6297`)
    - `danang`: Đà Nẵng (`16.0544, 108.2022`)
    - `haiphong`: Hải Phòng (`20.8449, 106.6881`)
    - `nhatrang`: Nha Trang (`12.2388, 109.1967`)
- Nếu không truyền `city`, mặc định lấy `hanoi`.
- Dữ liệu trả về từ Open-Meteo cho tọa độ tương ứng.
- Thông tin bao gồm:
    - `location`: Tên thành phố hiển thị.
    - `current`: Nhiệt độ hiện tại, độ ẩm, tốc độ gió, mã thời tiết (WMO code), mô tả.
    - `hourly`: Dự báo từng giờ trong 24h tới.
    - `daily`: Dự báo 5 ngày tới (nhiệt độ Max/Min).

### Swagger Integration
- Endpoint này phải xuất hiện trên Swagger UI (`/api-docs`).

### Frontend UI
- Trang `Weather` hiển thị trạng thái "Loading" khi đang fetch dữ liệu.
- Hiển thị đúng các icon tương ứng với mã thời tiết từ Open-Meteo (WMO code).

## Technical Assumptions
- Sử dụng API miễn phí của [Open-Meteo](https://open-meteo.com/).
- Node.js version 20+ hỗ trợ `fetch` hoặc dùng `axios` để gọi API ngoài.

## Implementation Details
- WMO Weather Codes mapping:
    - 0: Clear sky
    - 1, 2, 3: Partly cloudy
    - 45, 48: Fog
    - 51, 53, 55: Drizzle
    - 61, 63, 65: Rain
    - 71, 73, 75: Snow fall
    - 95: Thunderstorm
