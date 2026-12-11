# ÔnNgay — Master Plan & Product Specification

**Phiên bản:** 1.0 · 10/12/2026  
**Trạng thái:** Đề xuất để triển khai, chưa phải sản phẩm đã xây dựng  
**Tên tạm:** ÔnNgay (OnNgay); chưa kiểm tra thương hiệu/tên miền  
**Đối tượng:** Học sinh Việt Nam lớp 6–12 · **Vận hành:** 1 người

## 1. Tầm nhìn, phạm vi và nguyên tắc

**Ngày mai kiểm tra? Mở ÔnNgay!** Một nền tảng exam-first: chọn lớp, môn, phạm vi và hình thức kiểm tra để nhận ngay một phiên ôn tập phù hợp với thời gian còn lại. Không phải chatbot, kho PDF hay khóa học video. Giá trị chính là học liệu đáng tin, thao tác nhanh, bài tập phù hợp và vòng lặp ôn lỗi sai.

- Web React responsive/PWA; app Android/iOS riêng bằng React Native + Expo (khuyến nghị), Flutter là phương án thay thế. Cùng một API, không phải ba backend.
- Học sinh không cần tài khoản; không thu tên, email, số điện thoại, trường/lớp cụ thể. Tiến độ, lịch kiểm tra và lỗi sai lưu trên thiết bị. Không đồng bộ đám mây trong MVP.
- Cloudflare là hạ tầng máy chủ duy nhất: Workers, Static Assets, D1; R2 tùy nhu cầu. Không Supabase, Firebase, VPS, Redis, vector DB hoặc microservices.
- AI hỗ trợ người quản trị biên soạn bên ngoài; không gọi AI khi học sinh ôn tập. Chỉ xuất bản học liệu đã được kiểm tra phù hợp với phạm vi chuyên môn.
- Miễn phí cho học sinh trong MVP, không quảng cáo gây gián đoạn, không gamification gây áp lực. Hạ tầng mục tiêu 0 đồng trong hạn mức miễn phí; không cam kết miễn phí ở mọi quy mô.
- Phạm vi thiết kế gồm 7 khối lớp, nhưng phạm vi học liệu ra mắt giới hạn. Không hiển thị nội dung chưa có như thể đã hoàn thành.

## 2. Đối tượng và phạm vi chương trình

| Cấp | Lớp | Môn ưu tiên hỗ trợ |
|---|---|---|
| THCS | 6, 7, 8, 9 | Toán, Ngữ văn, Ngoại ngữ (ưu tiên tiếng Anh), Khoa học tự nhiên, Lịch sử và Địa lí, GDCD, Tin học, Công nghệ |
| THPT | 10, 11, 12 | Toán, Ngữ văn, Ngoại ngữ (ưu tiên tiếng Anh), Lịch sử, Vật lí, Hóa học, Sinh học, Địa lí, Tin học, Công nghệ, Giáo dục kinh tế và pháp luật, GDQP-AN |

Danh sách ưu tiên không phải toàn bộ môn học/hoạt động giáo dục. Hỗ trợ môn lựa chọn ở THPT; phân biệt phân môn KHTN, Lịch sử và Địa lí ở THCS. Danh mục phải đối chiếu SGK, chương trình và phiên bản hiện hành; không hard-code số bài.

Nguồn chương trình: CT GDPT 2018 và các văn bản sửa đổi. Quyết định 3588/QĐ-BGDĐT ngày 26/12/2025 chọn Kết nối tri thức với cuộc sống dùng thống nhất từ năm học 2026–2027. Thông báo NXB năm 2026 còn đề cập Quyết định 185/QĐ-BGDĐT bổ sung SGK và 11 sách chỉnh sửa; vì vậy lưu từng đầu sách, phiên bản/năm và hiệu lực, không giả định mọi môn đều cùng một nhãn sách hoặc bản cũ là bản hiện hành.

## 3. Product strategy & cạnh tranh

| Đối thủ | Lợi thế của họ | Cách ÔnNgay cạnh tranh (mục tiêu cần kiểm chứng) |
|---|---|---|
| NotebookLM | Tóm tắt và khai thác nguồn tài liệu | Kiến thức có sẵn theo lớp/bài, không cần tải tài liệu |
| StudyFetch, Knowt | Kế hoạch theo ngày thi, luyện tập, mock exams | Phạm vi SGK Việt Nam, kiểm tra bài cũ, phiên ôn 10–30 phút, không tài khoản |
| OLM, Onluyen và kho đề Việt Nam | Nội dung địa phương, ngân hàng bài tập/đề | Luồng exam-first cực ngắn, ôn theo thời gian, vòng lặp lỗi sai, trải nghiệm mobile-first |
| Chatbot đa năng | Linh hoạt hỏi đáp | Học liệu ổn định có nguồn, không cần prompt, ít chi phí và ít rủi ro câu trả lời ngoài phạm vi |

Không tuyên bố tính năng exam-first hoặc cá nhân hóa là độc quyền. Lợi thế là kết hợp tính địa phương, tốc độ, độ chính xác và trải nghiệm không tài khoản. Chia sẻ link phiên ôn cho nhóm lớp, QR nếu cần, và các trang bài học có URL ổn định để tìm kiếm tự nhiên (SEO); không cần tạo mạng xã hội. KPI thử nghiệm: bắt đầu ôn trong 30 giây, hoàn thành phiên >=60%, >=90% bài/câu hỏi được học sinh thử nghiệm đánh giá hữu ích (mục tiêu, không phải dữ liệu đã đo), lỗi nghiêm trọng phải chặn xuất bản. Đo hiệu quả với bài trước/sau tương đương, không dùng điểm tự báo cáo làm bằng chứng duy nhất.

## 4. User journey

1. Mở web/app → chọn lớp lần đầu hoặc đổi lớp bất cứ lúc nào (lưu cục bộ).
2. Chọn môn → hình thức kiểm tra → chọn một/nhiều bài, chương, học kỳ hoặc tìm tên bài. Có tùy chọn chọn bài vừa học; không suy đoán tiến độ thực tế tại trường.
3. Chọn thời lượng có thể ôn 10/15/30/60/120 phút hoặc tùy chỉnh; ngày kiểm tra tùy chọn. Cấu trúc đề (trắc nghiệm/tự luận/hỗn hợp), thời lượng làm đề và phạm vi có thể chỉnh.
4. Xem lộ trình gồm tóm tắt, luyện nhớ, bài tập, đề thử, chữa lỗi. Cho phép bỏ qua bước hoặc ôn lý thuyết trực tiếp.
5. Làm bài: giải thích ngay ở chế độ luyện tập; chế độ thi thử chỉ chữa sau nộp bài. Đếm giờ cục bộ, khôi phục nếu ứng dụng bị đóng.
6. Xem điểm luyện tập, tỷ lệ bao phủ, lỗi sai theo chủ đề; luyện lại câu tương tự có sẵn. Có thể lưu lịch nhắc kiểm tra, chia sẻ link phạm vi ôn (không kèm kết quả cá nhân).
7. Nếu thiếu học liệu: hiển thị trạng thái chưa hỗ trợ, cho phép ôn phần đã có sau khi xác nhận; không tự sinh kiến thức cho học sinh, không thay thế phạm vi âm thầm. Có thể đề nghị bổ sung bài qua báo cáo giới hạn tần suất.

## 5. Functional requirements

| ID | Mô-đun | Yêu cầu | Ưu tiên |
|---|---|---|---|
| FR01 | Trang chủ | Bắt đầu ôn ngay, chọn/đổi lớp, tiếp tục phiên, bài kiểm tra sắp tới | P0 |
| FR02 | Danh mục | Lớp → môn → SGK/phiên bản → chương → bài, tìm có dấu/không dấu | P0 |
| FR03 | Tạo phiên | Phạm vi đa bài, loại kiểm tra, phút ôn, ngày tùy chọn; cảnh báo thiếu dữ liệu | P0 |
| FR04 | Lý thuyết | Tóm tắt, ý cần nhớ, công thức, ví dụ, nguồn, phiên bản | P0 |
| FR05 | Luyện bài | MCQ, đúng/sai, đáp án ngắn có quy tắc kiểm tra; giải thích đáp án | P0 |
| FR06 | Kiểm tra miệng | Hỏi–tự trả lời–lật gợi ý–tự đánh giá; không giả chấm tự luận | P0 |
| FR07 | Thi thử | Chọn câu theo chủ đề/độ khó, seed ổn định, timer, nộp/chữa bài | P0 |
| FR08 | Lỗi sai | Lưu ID câu, phiên bản, lỗi và số lần luyện; luyện lại theo chủ đề | P0 |
| FR09 | Tiến độ | Kết quả theo phiên, số câu đúng, độ bao phủ, gợi ý ôn tiếp | P0 |
| FR10 | Flashcard | Lật thẻ, tự đánh giá nhớ/chưa nhớ, lịch ôn cục bộ đơn giản | P1 |
| FR11 | Lịch | Thêm/sửa/xóa bài kiểm tra; nhắc cục bộ trên app khi được cấp quyền | P1 |
| FR12 | Offline | Tải gói bài học đã chọn, ôn/làm bài offline, quản lý dung lượng | P1 |
| FR13 | Chia sẻ | Link lớp/môn/phạm vi, mở web hoặc deep link app | P1 |
| FR14 | Sao lưu cá nhân | Xuất/nhập JSON cục bộ, kiểm tra schema, xóa dữ liệu | P1 |
| FR15 | Báo lỗi | Chọn loại lỗi, ID bài/câu, không gửi hồ sơ cá nhân, chống spam | P0 |
| FR16 | Admin | Import JSON, preview, sửa, kiểm tra, duyệt, xuất bản, thu hồi, xem báo cáo | P0 (CLI được phép thay UI lúc đầu) |
| FR17 | Sơ đồ tư duy | Cấu trúc chủ đề có sẵn, không cần AI runtime | P2 |

Không triển khai trong MVP: voice AI, tự luận AI, livestream/video, nhóm chat, leaderboard công khai, tài khoản học sinh, thanh toán, chatbot tự do, crawler quy mô lớn, push từ server, đồng bộ nhiều thiết bị. Bài thực hành có hướng dẫn và tiêu chí tự đối chiếu; với thí nghiệm cần lưu ý an toàn và giám sát phù hợp.

### 5.1 Hình thức kiểm tra

| Hình thức | Nội dung/luồng mặc định |
|---|---|
| Kiểm tra miệng | Một hoặc vài bài gần nhất do học sinh chọn; câu hỏi mở, phát biểu, giải thích, ví dụ, tự đánh giá |
| 15 phút | Kiến thức ngắn, luyện câu cơ bản, đề thử 15 phút hoặc tùy chỉnh |
| 1 tiết | Nhiều bài, trắc nghiệm/tự luận, mặc định 45 phút có thể sửa |
| Giữa kỳ | Nhiều chủ đề, cấu trúc và thời lượng tùy môn/trường, luyện theo phần yếu |
| Cuối kỳ | Phạm vi học kỳ do người học xác nhận, đề tổng hợp, kế hoạch nhiều phiên |
| Tùy chỉnh/thực hành | Phạm vi và dạng bài tự chọn, rubric/lời giải mẫu |

Các nhãn miệng/15 phút/1 tiết là cách gọi quen thuộc, không phải tuyên bố một cấu trúc kiểm tra bắt buộc của Bộ. Đề chỉ là đề luyện tập, không dự đoán chắc chắn đề giáo viên.

### 5.2 Thuật toán không AI

- `buildPlan(examType, studyMinutes, coverage, mastery)`: chọn khung thời lượng, dành thời gian cho lý thuyết, luyện, kiểm tra, ôn sai; điều chỉnh dựa trên dữ liệu thực tế. Ví dụ 30 phút: 5/10/10/5. Tổng thời gian luôn bằng thời lượng đã chọn; với kiểm tra miệng tăng tự diễn đạt; nếu không đủ thời gian làm đề đầy đủ, gọi đó là bài luyện nhanh, không gắn nhãn đề 45 phút.
- `buildExam(questionPool, blueprint, seed)`: lọc bài/phiên bản/status; nhóm theo knowledge tag, loại, độ khó; lấy mẫu không trùng, xáo trộn bằng seed, lưu cấu hình câu đã chọn. Nếu thiếu câu, giảm số lượng hoặc hỏi người dùng, không tự bịa câu và không âm thầm đổi phạm vi. Trọng số độ khó cấu hình theo môn, không coi là ma trận chính thức.
- `gradeAnswer`: MCQ dùng ID lựa chọn; đúng/sai theo khóa đáp án; số có đơn vị và sai số hợp lệ theo từng câu; văn bản ngắn chỉ tự chấm nếu có tập đáp án chuẩn. Bài tự luận/miệng dùng lời giải mẫu + rubric + tự đánh giá; không khẳng định điểm chính xác.
- `recommendNext`: ưu tiên chủ đề có đủ dữ liệu nhưng tỷ lệ sai cao, sau đó chủ đề chưa luyện. Ví dụ `priority = (1 - accuracy) * 0.7 + recencyNeed * 0.3`; chưa luyện là trạng thái riêng. Điểm thành thạo chỉ dựa trên kết quả quan sát, hiển thị số câu đã luyện. Không suy ra điểm thi thật.
- Flashcards: hộp Leitner đơn giản (ví dụ 1, 3, 7 ngày), học sinh tự đánh giá; không bắt buộc chuỗi học liên tục.

## 6. UI/UX & design system

**Mood:** trẻ trung, năng động, rõ ràng, playful nhưng không trẻ con; không sao chép thương hiệu đối thủ. Màu chủ đạo tím-indigo, mint, amber cho điểm nhấn; icon nét bo; minh họa hình học hoặc mascot độc lập tùy giai đoạn. Tránh trang trí làm giảm tốc độ và khả năng đọc.

| Token | Giá trị gợi ý |
|---|---|
| Primary | #5145E5 |
| Primary dark | #3730A3 |
| Accent mint | #0F766E |
| Accent amber | #FBBF24 (nền, chữ tối) |
| Surface light | #F7F8FC |
| Text light | #172033 |
| Surface dark | #101625 |
| Text dark | #F2F4FA |
| Error | #B91C1C |
| Typography | Be Vietnam Pro hoặc Inter + fallback hỗ trợ tiếng Việt; tải font hợp pháp, self-host nếu phù hợp |
| Radius | 12px control, 16–20px card, 24px hero |
| Spacing | 4/8/12/16/24/32 |

Typography ưu tiên đọc đề dài: body 16–18px, line-height 1.5–1.65; chạm tối thiểu 44x44 logical px; contrast WCAG AA mục tiêu, focus keyboard rõ, không chỉ dùng màu báo đúng/sai. Tôn trọng reduced motion, cỡ chữ hệ thống, screen reader; KaTeX trên web và render toán tương đương trên app, không dùng công thức là ảnh duy nhất. Animation 120–220ms nhẹ, không confetti bắt buộc. Dark mode tùy hệ thống. Không dùng hình SGK nếu chưa có quyền.

### 6.1 Information architecture

| Screen | Thành phần chính |
|---|---|
| Home | Chip lớp, hero “Ngày mai kiểm tra?”, CTA ôn ngay, loại kiểm tra, tiếp tục học, lịch gần nhất |
| Create session | Wizard 3 bước: lớp/môn → hình thức/phạm vi → thời gian/cấu trúc; có tóm tắt trước bắt đầu |
| Library | Bộ lọc lớp/môn, chương/bài, trạng thái có học liệu, tìm kiếm |
| Study room | Header chủ đề + tiến độ, các tab lý thuyết/bài tập/ghi nhớ, CTA tiếp tục |
| Quiz/mock | 1 câu/màn hình mobile, timer, số câu, lựa chọn lớn, cờ đánh dấu, nộp bài |
| Results | Kết quả, độ bao phủ, nhóm lỗi sai, lời giải, luyện lại |
| My study | Lịch kiểm tra, lỗi sai, lịch sử, cài đặt, export/import và xóa dữ liệu |
| Admin (web riêng hoặc CLI) | Danh mục, học liệu, trạng thái, import/preview/publish, lỗi báo cáo |

Mobile bottom nav: Trang chủ / Kiến thức / Ôn tập / Của mình. Desktop dùng sidebar hoặc header + bố cục 2 cột phù hợp. Không ép đăng nhập khi truy cập; lớp lưu cục bộ, có thể bỏ qua onboarding. Mọi màn hình có skeleton/loading, empty, offline, error và retry phù hợp; không fake loading nếu nội dung sẵn.

### 6.2 Ví dụ luồng UI

Home → “Ôn ngay” → lớp 8, Toán → kiểm tra 15 phút, Hằng đẳng thức → 30 phút → kế hoạch 5p lý thuyết, 10p bài tập, 10p luyện nhanh, 5p chữa lỗi. Lý thuyết hiển thị công thức và ví dụ mới; quiz một câu mỗi màn; kết quả ghi số đúng/tổng và chủ đề cần ôn. Không gọi bài luyện 10 phút là đề thi 15 phút đầy đủ.

## 7. Kiến trúc kỹ thuật

Khuyến nghị **React Native + Expo cho mobile, React + Vite + TypeScript cho web**, vì chia sẻ domain logic, schema, API client, design tokens và test trong monorepo. Flutter vẫn phù hợp nếu người phát triển đã thành thạo Dart, nhưng phải duy trì logic ở hai ngôn ngữ (hoặc viết lại/đồng bộ bằng contract tests). Không đặt mục tiêu chia sẻ 100% UI.

```mermaid
flowchart TD
 W[React Web / PWA] --> S[Cloudflare Static Assets]
 M[React Native Expo Android/iOS] --> P[Public Worker API]
 W --> P
 W --> L[IndexedDB]
 M --> N[Local SQLite / preferences]
 P --> D[(D1)]
 P --> R[(R2 optional)]
 A[Admin CLI / Access protected admin] --> D
 A --> B[Publish versioned JSON assets]
 B --> S
 M --> S
```

| Layer | Stack đề xuất |
|---|---|
| Web | React, Vite, TypeScript, React Router, Tailwind, KaTeX, IndexedDB |
| Mobile | React Native, Expo, Expo Router, expo-sqlite; local notifications khi cần |
| Shared | TypeScript, Zod hoặc JSON Schema, quiz/planner/grading domain logic, design tokens |
| Backend | Cloudflare Workers + Hono (tùy chọn), REST JSON, D1 binding |
| Hosting | Workers Static Assets; React SPA routing; nội dung tĩnh ưu tiên asset-first |
| Database | Cloudflare D1, migrations SQL và prepared statements |
| Media | Static assets trước, R2 nếu cần |
| Admin | Wrangler CLI ban đầu; React Admin + Cloudflare Access nếu cần, bảo vệ cả endpoint ghi và mọi đường truy cập trực tiếp |
| CI | Git, GitHub Actions hoặc local scripts, Wrangler deploy; không cần trả tiền build nếu phù hợp môi trường |

Web có thể pre-render trang bài đã xuất bản để SEO; không SSR mọi request. App build và phát hành qua store, không chạy app native trên Workers. Hạ tầng server nằm Cloudflare; dịch vụ phân phối app/store và công cụ biên soạn là ngoại lệ tất yếu, không phải database ngoài.

### 7.1 Repository

```text
ongay/
  apps/web/             # React/Vite
  apps/mobile/          # Expo/RN
  apps/api/             # Worker + REST API
  packages/core/        # planner, quiz generator, grading, mastery
  packages/contracts/   # schemas, types, versioning
  packages/api-client/
  packages/design-tokens/
  content/              # original content JSON, sources (no private PDFs)
  scripts/              # validate, import, export, publish, backup
  migrations/           # D1 SQL migrations
  tests/                # fixtures, golden tests, integration
  docs/
```

### 7.2 D1 data model tối giản

| Bảng | Trường chủ yếu |
|---|---|
| grades | id, number (6..12) |
| subjects | id, grade_id, name, optional, sort_order |
| textbooks | id, subject_id, title, edition, academic_year, source_id |
| chapters | id, textbook_id, title, sort_order |
| lessons | id, chapter_id, title, slug, term nullable, sort_order, status, published_version |
| lesson_versions | lesson_id, version, content_json, source_refs_json, status, verified_at, created_at |
| questions | id, lesson_id, version, knowledge_tag, type, difficulty, payload_json, answer_json, explanation, status |
| sources | id, url, title, publisher, edition, page_ref, rights_status, checked_at |
| reports | id, lesson_id, question_id nullable, content_version, category, message optional, status, created_at |

IDs ổn định không phụ thuộc tên bài; nội dung phiên bản bất biến sau xuất bản; question PK có thể là (id, version), phiên bản gói lesson tham chiếu đúng question versions. Foreign keys; indexes cho grade/subject, textbook/chapter, lesson/status, questions lesson/version/status/type/difficulty và báo cáo trạng thái. Không bảng users, sessions, passwords, cloud_progress. D1 là nguồn dữ liệu chuẩn cho admin; không duy trì hai bản nguồn dữ liệu thủ công.

Ví dụ học liệu (minh họa do AI biên soạn, chưa kiểm duyệt, không phải trích nguyên SGK):

```json
{
  "schemaVersion": 1,
  "lessonId": "math8-identities",
  "grade": 8,
  "subject": "math",
  "title": "Hằng đẳng thức đáng nhớ",
  "edition": "2026",
  "version": 1,
  "status": "draft",
  "sources": [],
  "objectives": ["Nhận biết và áp dụng bình phương một tổng"],
  "theory": [{"tag": "square-sum", "text": "Khai triển bình phương một tổng", "latex": "(a+b)^2=a^2+2ab+b^2"}],
  "questions": [{
    "id": "math8-identities-q001", "version": 1,
    "type": "mcq", "difficulty": "basic", "tag": "square-sum",
    "prompt": "Khai triển (x+3)^2",
    "options": [{"id":"a","text":"x^2+6x+9"},{"id":"b","text":"x^2+9"},{"id":"c","text":"x^2+3x+9"},{"id":"d","text":"x^2-6x+9"}],
    "answer": "a", "explanation": "Áp dụng bình phương một tổng."
  }]
}
```

### 7.3 API & phân phối

| Method / route | Mục đích |
|---|---|
| GET /api/v1/catalog?grade=8 | Danh mục đã xuất bản, chỉ đọc |
| GET /api/v1/lessons/:id | Metadata, trạng thái, phiên bản hiện hành |
| GET /content/manifest.json | Schema/version và URL gói nội dung, không có dữ liệu cá nhân |
| GET /content/:lessonId/:version.json | Gói học liệu công khai, gồm câu hỏi/lời giải, asset hoặc R2 khi cần |
| POST /api/v1/reports | Báo lỗi giới hạn kích thước, validate ID, chống spam; không cần tài khoản |
| POST /admin/api/import | Chỉ admin, dry-run trước import nếu có UI |
| POST /admin/api/publish | Chỉ admin, kiểm tra và xuất bản phiên bản |
| POST /admin/api/withdraw | Chỉ admin, thu hồi, cập nhật manifest |

MVP nhỏ có thể chỉ dùng static catalog + gói JSON và endpoint báo lỗi, bỏ GET động không cần thiết; API contract vẫn duy trì. Mọi gói chỉ xuất bản trạng thái reviewed/published; đáp án công khai vì dùng để tự học, không phục vụ thi chính thức. URL versioned cache dài, manifest cache ngắn có ETag, app fetch khi online. Publish bằng script tạo assets + deploy, hoặc R2 sau này; chỉ cập nhật con trỏ/manifest sau khi gói sẵn sàng. Rollback giữ bản hợp lệ trước đó; lỗi kiến thức nghiêm trọng phải thu hồi và manifest đánh dấu, thông báo client online, invalidate nếu cần; thiết bị offline có thể chưa nhận thu hồi, hiển thị ngày cập nhật và kiểm tra khi kết nối lại.

### 7.4 Local data & privacy

Web IndexedDB, mobile SQLite: settings, study_sessions, attempts, mistake_book, saved_exams, flashcards, cached_packs. LocalStorage chỉ cho preference nhỏ. Không token danh tính người học. Export/import JSON có version, kiểm tra kích thước và schema, người dùng chủ động; không hứa đồng bộ giữa web và app. Cảnh báo nếu xóa dữ liệu trình duyệt/gỡ app/đổi thiết bị thì tiến độ có thể mất. Nhắc cục bộ trên app; web MVP nhắc trong giao diện, không hứa PWA có lịch nhắc chạy nền tin cậy trên mọi thiết bị.

## 8. Knowledge plan — nguồn và chất lượng

### 8.1 Nguồn

- Bộ GDĐT/chương trình môn học và yêu cầu cần đạt, văn bản chỉnh sửa: https://moet.gov.vn/ và Cổng TTĐT Chính phủ.
- NXB Giáo dục Việt Nam: https://nxbgd.vn/ ; cổng tập huấn https://taphuan.nxbgd.vn/ và https://hanhtrangso.nxbgd.vn/ để tra cứu trong phạm vi quyền truy cập.
- SGK/SGV và tài liệu giáo viên có quyền sử dụng; học liệu mở có giấy phép tương thích; nguồn bổ trợ tin cậy. SGK đọc được miễn phí không đồng nghĩa được cấp quyền tái xuất bản hoặc lưu vào kho thương mại. Không crawl vượt hạn chế, không sao chép nguyên văn/hình/đề nếu chưa rõ quyền.
- Học liệu tự biên soạn: tóm tắt bằng lời riêng, ví dụ/câu hỏi mới, bám mục tiêu chương trình; ghi nguồn, trang/phiên bản nếu có, quyền khai thác và ngày đối chiếu. Không coi ChatGPT là nguồn xác minh duy nhất.

### 8.2 Cấu trúc một bài

Tối thiểu: mục tiêu, tóm tắt, 5–10 ý cần nhớ, công thức nếu có, 2–3 ví dụ mới, 5 câu trắc nghiệm, 2 câu miệng, 1–2 tự luận có lời giải, nguồn. Mục tiêu gói đầy đủ về sau: 20 MCQ, 5 miệng, 5 tự luận/thực hành và flashcards. Câu hỏi gắn tag kiến thức, độ khó, dạng câu, đáp án và lời giải. Không ép môn Ngữ văn/tiếng Anh vào cấu trúc toán.

### 8.3 Pipeline một người

1. Tạo catalog từ mục lục/nguồn có quyền; ghi edition, nguồn, trạng thái.
2. Ưu tiên bài có nhu cầu, chọn 20–30 bài pilot ở 1–2 khối/môn mà người vận hành có thể xác minh. Giữ catalog 6–12 mở rộng dần.
3. AI bên ngoài soạn JSON theo schema và yêu cầu cần đạt. Không đưa dữ liệu cá nhân học sinh vào AI.
4. Script validate: schema, ID, đáp án thuộc options, duplicate, độ khó, tag, LaTeX, link/nguồn, quyền, bản nháp. Có thể kiểm tra tính toán bằng test/symbolic tool; các kiểm tra tự động không chứng minh nội dung đúng.
5. Người có chuyên môn đối chiếu và xác minh lời giải/câu hỏi, cập nhật verified_at; nếu không thể xác minh thì giữ draft, không phát hành. Một người không thể đảm bảo chuyên sâu mọi môn; mở rộng theo năng lực hoặc tìm phản biện khi cần.
6. Import D1; preview web/app; publish versioned pack; backup; xử lý báo cáo.

Trạng thái: `missing → draft → reviewed → published`; `needs_update/withdrawn` khi phát hiện thay đổi/lỗi; trạng thái reviewed không tự phát sinh từ AI. Báo cáo của người dùng chỉ hỗ trợ phát hiện sai, không thay thế kiểm duyệt trước khi xuất bản.

### 8.4 Quy mô & công sức

Giả định 68 tổ hợp môn/lớp, 35 bài/tổ hợp = 2.380 bài; 30 câu/bài = 71.400 câu. Đây không phải kiểm kê SGK. Nếu mỗi bài 5 KB lý thuyết và mỗi câu 1 KB, raw text ~83 MB theo đơn vị thập phân; database thực lớn hơn do index, metadata, versions, tiếng Việt UTF-8. Đo kích thước thực ở pilot, cân nhắc tách DB theo khối nếu chạm giới hạn hoặc dùng gói tĩnh/R2. Không lưu PDF/ảnh nặng vào D1.

20 phút/bài x 2.380 = khoảng 793 giờ, ~198 ngày công 4 giờ/ngày (~9 tháng nếu 22 ngày/tháng), mới là giả định; với 30 câu/bài có thể cần lâu hơn đáng kể. Pilot 30 bài x 30–60 phút = 15–30 giờ kiểm tra/biên soạn theo giả định, chưa tính lấy nguồn/lập trình. Không đợi đủ 2.380 bài để ra mắt. Gợi ý mở rộng: Toán → tiếng Anh → KHTN → Vật lí/Hóa/Sinh → Ngữ văn → Lịch sử/Địa lí → các môn khác, điều chỉnh theo nhu cầu và năng lực xác minh.

### 8.5 Update plan

Hàng tuần hoặc theo mùa: kiểm tra thông báo Bộ/NXB, đối chiếu sách mới/đính chính. Khi có thay đổi, tạo phiên bản mới chỉ cho bài/câu hỏi liên quan, kiểm tra phụ thuộc, xuất bản manifest mới. Phiên bản cũ giữ để rollback và giải thích lịch sử; lỗi nghiêm trọng phải thu hồi. Dữ liệu địa lí, lịch sử, pháp luật/địa giới cần kiểm tra theo bản cập nhật; công thức ổn định không cần tái biên soạn hằng tháng. Lịch tự động nhắc quản trị là tùy chọn; chưa cần crawler hoặc update engine.

## 9. Vận hành, bảo mật và chi phí

- Không có tài khoản học sinh không có nghĩa là không xác thực admin. MVP dùng Wrangler/Cloudflare Dashboard và token tối thiểu quyền; nếu có admin web, Cloudflare Access + xác minh quyền ở Worker, khóa các đường trực tiếp/bypass, tách public read và admin write. Bí mật không đưa vào client/repo.
- Validate request, prepared statements, CORS allowlist nếu cần, giới hạn body/field, rate limit báo lỗi, Turnstile web khi spam; không ghi raw thông tin cá nhân vào logs, không dùng fingerprint theo dõi trẻ. Không gắn SDK quảng cáo/analytics cá nhân trong MVP; xem metrics tổng hợp Cloudflare. Công bố privacy policy, nguồn học liệu, disclaimer đề luyện, quy trình yêu cầu sửa/xóa dữ liệu; rà soát yêu cầu pháp lý và store đối với người chưa thành niên trước phát hành.
- CI: lint/types/unit tests/schema validation/build; preview dữ liệu và app trước release, migrate DB có backup. Backup D1 định kỳ bằng Wrangler export, lưu nơi được bảo vệ (local/R2 nếu cần), kiểm tra restore định kỳ. Báo lỗi nghiêm trọng ưu tiên ẩn nội dung. Theo dõi D1/Worker usage, đặt ngưỡng cảnh báo, ưu tiên static assets, tránh gọi Worker cho mọi lượt xem học liệu.
- Thói quen vận hành mục tiêu khi ổn định: 15–30 phút/tuần kiểm tra metrics/chi phí, 30–60 phút báo lỗi, 15–30 phút kiểm tra cập nhật và backup, 3–6 giờ bổ sung học liệu tùy nguồn lực. Không cam kết thời lượng này đủ nếu quy mô lớn hoặc nội dung cần nhiều chuyên môn.

| Khoản | Chi phí dự kiến |
|---|---|
| Cloudflare Workers + Static Assets + D1 | 0 trong hạn mức free; API động có quota |
| D1 Free | 5 triệu rows read/ngày, 100.000 rows write/ngày; 500 MB/database theo tài liệu hiện hành |
| R2 | Chỉ dùng khi cần, kiểm tra hạn mức và billing trước bật |
| AI runtime | 0 vì không tích hợp |
| Biên soạn AI ngoài | Tùy công cụ/gói người vận hành, không tính là free mặc định |
| Tên miền | Tùy chọn; workers.dev cho thử nghiệm |
| Google Play | 25 USD phí đăng ký một lần theo tài liệu chính thức |
| Apple Developer Program | 99 USD/năm theo tài liệu chính thức, chưa tính thuế/phí build nếu phát sinh |
| Công sức/kiểm duyệt/bản quyền | Không bằng 0; tùy quy mô và nguồn hợp pháp |

Không cam kết tổng chi phí 0 khi phát hành native app. Có thể ra mắt web/PWA trước, Android sau, iOS khi phù hợp; Android/iOS đều trong roadmap. Hạn mức và phí kiểm tra lại trước deploy.

## 10. Kế hoạch triển khai và nghiệm thu

Ước lượng dưới đây là kế hoạch, không phải thời gian cam kết. Giả định một developer đã quen TypeScript, dành thời gian đều đặn; nội dung thực tế và kiểm duyệt có thể là đường găng.

| Giai đoạn | Kết quả / Definition of Done | Ước lượng |
|---|---|---|
| 0. Discovery | Chốt scope, prototype, schema, 5 bài mẫu có nguồn; chọn pilot | 1 tuần |
| 1. Foundation | Monorepo, shared core, D1/Worker/static, import/validate/publish CLI, CI | 1–2 tuần |
| 2. Web MVP | 8 màn hình cốt lõi, phiên ôn, quiz, chấm, lỗi sai, local data, báo lỗi | 2–4 tuần |
| 3. Pilot học liệu | 20–30 bài đã kiểm duyệt, có nguồn; thử với 20–50 học sinh phù hợp và có sự đồng ý cần thiết | Song song 2–4 tuần, tùy nguồn |
| 4. Mobile | RN/Expo, local SQLite, API shared, dark mode, offline cơ bản, Android/iOS builds/test | 2–4 tuần |
| 5. Release | Web public, Android khi sẵn sàng, iOS tùy ngân sách; chính sách store, privacy, lỗi và backup | 1–2 tuần công việc, không bao gồm thời gian duyệt store |
| 6. Growth | Mở rộng học liệu từng đợt, thêm flashcard/lịch/QR/offline/export, tối ưu quota | Liên tục |

### 10.1 Acceptance criteria P0

- Chọn lớp 6..12, chỉ hiển thị môn/phạm vi phù hợp; đổi lớp không mất toàn bộ lịch sử cục bộ; bài chưa có được phân biệt rõ.
- Không bắt tài khoản hay gửi hồ sơ cá nhân để ôn; học sinh mở link trực tiếp được.
- Chọn một hoặc nhiều bài, loại kiểm tra, thời gian; kế hoạch có tổng phút chính xác; không sinh câu ngoài phạm vi hoặc trùng ID.
- Câu hỏi MCQ được chấm đúng khi thứ tự options đảo; bài luyện chữa ngay, đề thử chỉ chữa sau nộp; đóng app không làm sai timer/attempt state.
- Kết quả hiển thị mẫu số, loại câu tự đánh giá tách khỏi điểm tự chấm, lỗi sai liên kết đúng chủ đề/phiên bản.
- Dữ liệu nháp không xuất hiện trên public, API ghi admin từ khách bị từ chối; publish/rollback không tạo manifest trỏ tới gói không tồn tại.
- Import sai schema, nguồn thiếu/quyền chưa rõ, đáp án không hợp lệ bị chặn. Test câu hỏi toán/số/đơn vị và tiếng Việt Unicode.
- Web responsive từ màn hình 360px, bàn phím và focus hoạt động, dark mode dễ đọc; app kiểm thử thiết bị Android/iOS thực tế hoặc simulator/emulator trước release.
- Offline đã tải vẫn ôn được nếu tính năng được bật; khi chưa tải có thông báo. App/web phục hồi dữ liệu cục bộ sau restart; có cảnh báo không sync.
- Static content không gọi AI và không bắt Worker xử lý mọi request; test load theo quota. Mục tiêu hiệu năng web LCP <=2.5s p75 khi đủ số liệu; chưa có số liệu thực không tuyên bố đạt.

### 10.2 Rủi ro và quyết định còn mở

| Rủi ro | Xử lý |
|---|---|
| Không có đủ nguồn SGK hợp pháp/đọc được | Dùng chương trình chính thức, học liệu tự biên soạn, chỉ phát hành phần có thể xác minh |
| Kiểm duyệt 7 lớp quá sức | Pilot nhỏ, tăng coverage theo nhu cầu, không gắn nhãn đã hoàn thành |
| App store/chi phí | Web-first, Android-first; kiểm tra chính sách và phí trước phát hành |
| Mất tiến độ local | Export/import, cảnh báo, không hứa đồng bộ |
| Bot/quota | Static/CDN, index, giới hạn POST, theo dõi usage |
| SGK thay đổi | Phiên bản theo đầu sách, nguồn, ngày hiệu lực, publish/withdraw |
| Không đăng nhập | Không thể có thống kê học sinh chính xác, cá nhân hóa chéo thiết bị hoặc chống gian lận thi chính thức; chấp nhận trong MVP |

Quyết định khuyến nghị chưa được người dùng xác nhận riêng: RN/Expo thay vì Flutter; pilot 20–30 bài; web trước app; bảng màu, tên tạm, thứ tự môn, thời lượng, miễn phí không quảng cáo trong MVP. Tất cả có thể sửa. Chưa thu thập đủ SGK, chưa xây code, chưa triển khai Cloudflare, chưa kiểm thử đối thủ end-to-end hay nghiên cứu nhu cầu thực tế.

## 11. Nguồn tham chiếu đã đối chiếu

- Cổng TTĐT Chính phủ, Quyết định 3588/QĐ-BGDĐT: https://xaydungchinhsach.chinhphu.vn/quyet-dinh-so-3588-qd-bgddt-ve-bo-sach-giao-khoa-giao-duc-pho-thong-su-dung-thong-nhat-toan-quoc-119251227145448874.htm
- NXB GDVN, thông báo SGK 2026–2027: https://nxbgd.vn/bai-viet/nha-xuat-ban-giao-duc-viet-nam-thong-bao-ve-viec-su-dung-sach-giao-khoa-nam-hoc-2026-2027
- Cloudflare D1 pricing: https://developers.cloudflare.com/d1/platform/pricing/
- Cloudflare D1 limits: https://developers.cloudflare.com/d1/platform/limits/
- Cloudflare Workers pricing: https://developers.cloudflare.com/workers/platform/pricing/
- Cloudflare static assets: https://developers.cloudflare.com/workers/static-assets/
- Expo monorepo: https://docs.expo.dev/guides/monorepos/
- Apple Developer membership: https://developer.apple.com/help/account/membership/program-enrollment/
- Google Play Console: https://support.google.com/googleplay/android-developer/answer/6112435
- StudyFetch Study Plan: https://www.studyfetch.com/docs/docs/study-planning-progress/study-plan
- Knowt Exam Predictor & Study Plan: https://knowt.com/exam-predictor-and-plan
- Onluyen: https://www.onluyen.vn/gettest.php

**Kết luận:** AI biên soạn bên ngoài → người vận hành kiểm tra → D1 lưu nguồn chuẩn → Cloudflare phát gói học liệu → Web và app tự tạo phiên ôn, chấm câu khách quan, lưu tiến độ cục bộ. Mục tiêu là ít chi phí, dễ vận hành, học nhanh và đúng phạm vi.
