# Blockchain Prep

Ứng dụng ôn thi Blockchain song ngữ Việt–Anh. Chạy trên trình duyệt và lưu tiến độ, dấu trang, bản nháp, bài thi trên thiết bị hiện tại.

## Chạy tại máy

Cần Node.js 20.19+, 22.12+ hoặc 24 và npm.

```sh
npm ci
npm run dev
```

Mở địa chỉ Vite in trong terminal. Trong phần trắc nghiệm, dùng phím 1–4 để chọn phương án, ← và → để chuyển câu.

## Kiểm thử và build

```sh
node src/data/blockchain/integration/test.mjs
npm run test
npm run lint
npm run build
npm run preview
```

`npm run preview` phục vụ thư mục `dist/` để kiểm tra bản build tại máy. Dừng bằng Ctrl+C.

## Deploy tĩnh

Chạy `npm ci` và `npm run build` trong `blockchain-prep/`, sau đó dùng `dist/` làm thư mục publish. Vite dùng đường dẫn asset tương đối và HashRouter định tuyến bằng phần sau dấu `#`. Ví dụ, URL `/blockchain-prep/#/study/mcq` có thể tải lại trực tiếp khi host phục vụ `dist/index.html` tại `/blockchain-prep/`.

## Cấu trúc

| Đường dẫn | Nội dung |
| --- | --- |
| `src/App.tsx` | Dashboard, điều hướng, giới hạn dữ liệu và vòng đời bài thi |
| `src/study.tsx` | Ôn tập trắc nghiệm và tự luận |
| `src/exam.tsx` | Cấu hình, bài đang làm và kết quả |
| `src/components.tsx` | Phương án, Markdown, lời giải, rubric và điều hướng |
| `src/storage.ts` | Kiểm tra dữ liệu lưu và khôi phục qua sáu key `blockchain-prep:v1:*` |
| `src/i18n.ts`, `src/styles.css` | Giao diện song ngữ và CSS responsive |
| `src/data.ts` | Kiểu dữ liệu và tải động hai ngân hàng |
| `src/data/blockchain/` | Bản sao nguyên byte của package dữ liệu và helper |
| `src/App.test.tsx` | Kiểm thử dữ liệu và luồng tương tác |

## Dữ liệu và cách chấm

- Ngân hàng có 556 câu trắc nghiệm thuộc Buổi 1 và 3–12. Nguồn không có Buổi 2 hoặc S12-Q46.
- 17 câu cần đối chiếu phiếu lab. Tất cả vẫn có trong phần ôn tập. Thi thử mặc định loại nhóm này và cho phép bật lại.
- 50 câu dùng đáp án scan chưa xác minh đầy đủ. 516 câu ngoài Buổi 1 dùng phương án nhiễu được biên soạn từ đáp án liên quan và chưa được rà soát ngữ nghĩa từng câu.
- 62 câu tự luận gồm 25 lý thuyết, 25 phân tích và vận dụng, 12 thiết kế Smart Contract. Đáp án trắc nghiệm và lời giải tự luận mang tính tham khảo. Mã minh họa của W-Q42 chưa được biên dịch. Tài liệu nguồn ghi nhận ranh giới phần tiếng Anh của S12-Q52 đã được sửa trước khi đóng gói.
- Mỗi đề thi có 40 câu trắc nghiệm tự chấm trên 40, hai câu tự luận để tự đánh giá và một câu thiết kế với sáu tiêu chí tổng 1.5. Q1–50 chưa có barem chính thức. Ứng dụng không quy đổi điểm toàn đề sang thang 10.
- Bản build chứa đáp án trong dữ liệu trình duyệt. Việc ẩn lời giải trước khi nộp phục vụ luyện tập.
- Trong **Trắc nghiệm**, chọn một buổi rồi bấm **Làm lại buổi này**. Sau khi xác nhận, web xóa đáp án đã chọn, danh sách câu sai và dấu trang của buổi đó trên thiết bị hiện tại.

