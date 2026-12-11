# Spec → Plan → Code → Review → Test (v0.1)
Master Plan là baseline. Bản demo triển khai một luồng dọc, chưa phải toàn bộ P0. W=apps/web/src/App.tsx, M=apps/mobile/app/index.tsx, C=packages/core/index.js.

| ID / tiêu chí | Plan & Code | Review / bằng chứng test | Trạng thái |
|---|---|---|---|
| FR01-AC1 chọn lớp 6–12, không tài khoản | W/M home + grade, C grades | danh mục đủ 7 lớp; Web render | Web kiểm tra, native chưa |
| FR02-AC1 lọc môn/bài, tìm không dấu | W/M create/library + C normalize | core search, Web missing subject | Một phần: chưa mục lục SGK đầy đủ |
| FR03-AC1 chọn nhiều bài, loại, phút; chặn rỗng | W/M create/plan, C plan | core plan, Web luồng tạo | Web đạt phạm vi demo; chưa ngày thi trong phiên |
| FR04-AC1 lý thuyết/công thức/ví dụ/nguồn | W/M study | Web flow; công thức Unicode, chưa KaTeX | Một phần |
| FR05-AC1 chấm MCQ và giải thích | W/M quiz, C grade | core grading, Web 5 câu | MCQ đã kiểm tra; chưa đúng/sai, tự luận, thực hành |
| FR06-AC1 hỏi, lật gợi ý, tự đánh giá | W/M oral | Web 2 câu tự đánh giá | Web kiểm tra; app chưa |
| FR07-AC1 đề không trùng, seed, chỉ trong bài; giờ | C quiz, W start/finish/timer | core shortfall/seed; chưa kiểm tra hết giờ, khôi phục khi đóng | Một phần; app chưa thi thử |
| FR08-AC1 lưu/sửa lỗi sai khi làm lại đúng | C recordResult, W/M mistakes | core correction, Web xem lỗi | Một phần; chưa version-aware |
| FR09-AC1 lịch sử phiên, số câu đúng | W/M progress | core history, Web kết quả | Chưa mastery theo tag/bao phủ |
| FR10 Flashcards | kế hoạch P1 | chưa code/test | Chờ |
| FR11-AC1 lịch tạo/đọc/sửa/xóa, trường bắt buộc | W saveEvent/calendar | Web CRUD hợp lệ; chưa kiểm tra lưu qua reload | Một phần; app/notification chưa |
| FR12 offline | local demo bundle, chưa cache có version | chưa | Chờ |
| FR13 chia sẻ | link phạm vi/deep link | chưa | Chờ |
| FR14 backup/import | schema cục bộ | chưa | Chờ |
| FR15 report | migration reports, chưa API/UI | chưa | Chờ |
| FR16-AC1 nhập version, chỉ published đọc công khai | migrations, scripts/import-content.js, worker.js | SQLite + Worker mock; không có D1 thật | Một phần; sửa/thu hồi CLI, UI chưa |
| FR17 mindmap | P2 | chưa | Chờ |
| SEC-BUILD-AC1 release minify, không public maps | vite.config.js, app.json Hermes/R8 | đọc config; dependency không tải được | Chưa build release |

## CRUD lịch
Bản ghi `{id,title,date}`: tên tối đa 80 ký tự, ngày bắt buộc, người dùng cục bộ; thêm, sửa giữ id, xóa theo id. Không gửi server. Web kiểm thử trực tiếp thêm/sửa/xóa; chưa kiểm thử persistence sau reload do policy môi trường trình duyệt. App chưa triển khai lịch.

## CRUD nội dung
`lessons` và `lesson_versions` liên kết qua lesson_id; JSON payload version bất biến; tăng version để sửa; chỉ người vận hành dùng Wrangler. API không có mutation. Script chặn published thiếu metadata; dữ liệu demo không được kích hoạt. Thu hồi bằng status. Chưa có kiểm tra quyền Cloudflare thực tế và chưa có UI duyệt.
