# ÔnNgay API v0.1.1
Cloudflare Workers + D1, REST API public read-only; không phục vụ web assets và không chứa auth học sinh. Repository độc lập.

## Chạy local
```sh
npm install
npm test
npm run validate
python tests/sql_qa.py
npx wrangler login
npx wrangler d1 create ongay
# Điền database_id thật vào wrangler.jsonc
npx wrangler d1 migrations apply ongay --local
node scripts/import-content.js > /tmp/ongay-import.sql
npx wrangler d1 execute ongay --local --file=/tmp/ongay-import.sql
npm run dev
```
GET `/api/v1/catalog`, GET `/api/v1/lessons/:id`; CORS `*` chỉ cho API công khai GET/OPTIONS, không credentials; không có API ghi public. Demo status `demo` không xuất bản. Để có học liệu thật phải kiểm duyệt, xác minh quyền sử dụng, thêm sourceUrl/reviewedAt và tăng version bài/câu hỏi, validate rồi import.

## Deploy Cloudflare (chưa thực hiện)
```sh
npx wrangler d1 migrations apply ongay --remote
npx wrangler d1 execute ongay --remote --file=/tmp/ongay-import.sql
npm run deploy
```
Cấu hình URL Worker vào `VITE_API_URL` ở web và `EXPO_PUBLIC_API_URL` ở app. Dùng CLI quản trị; backup `npx wrangler d1 export ongay --remote --output=backup.sql` và giữ riêng.

`docs/ARCHITECTURE_SPLIT.md` ưu tiên hơn Master Plan cũ. Tests Worker mock/SQLite không thay thế kiểm thử Cloudflare thực.
