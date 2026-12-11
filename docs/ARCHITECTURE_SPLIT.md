# Kiến trúc v0.1.1 — 3 repository độc lập

Tài liệu MASTER_PLAN.md và các tài liệu v0.1 là lịch sử. Kiến trúc mới thay thế monorepo: `ongay-app` (React Native/Expo), `ongay-web` (React/Vite) và `ongay-api` (Cloudflare Worker/D1). Không import file ngoài repository, không workspace chung. API public GET, CORS không credentials. Web và app cấu hình URL API độc lập; khi URL bỏ trống dùng học liệu demo cục bộ. Học liệu published lấy từ API; không phát hành demo như SGK đã duyệt.

`packages/core/index.js` và `content/lessons.json` là snapshot trùng nhau ở cả 3 repo tại bản 0.1.1. Khi đổi hợp đồng hoặc thuật toán phải đồng bộ snapshot vào các repo liên quan, chạy test, tăng phiên bản; về sau có thể dùng package versioned nếu cần. Không có dependency Git private bắt buộc.

Không tạo user/auth; quản trị D1 bằng Wrangler. Mỗi repo có git history và pipeline riêng. Chưa deploy Cloudflare hay store.
