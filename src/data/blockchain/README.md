# Blockchain Exam Prep — dữ liệu frontend

Hai ngân hàng độc lập, không gộp câu tự luận vào trắc nghiệm. UTF-8, JSON, không cần database/server.

## File chính

| Đường dẫn | Nội dung |
|---|---|
| `mcq/questions.json` | 556 MCQ, câu hỏi và 4 lựa chọn song ngữ, đáp án, phân tích A–D |
| `mcq/sessions/session_XX.json` | 11 ngân hàng theo buổi; cùng ID với ngân hàng chính |
| `mcq/answer_key.csv` | Đáp án để rà soát |
| `mcq/needs_lab_confirmation.json` | 17 câu cần kiểm tra nguồn lab |
| `written/questions.json` | 62 câu tự luận song ngữ; đề, tình huống, lời giải Markdown |
| `written/theory.json` | 25 câu lý thuyết (Q1–25) |
| `written/application.json` | 25 câu phân tích/vận dụng (Q26–50) |
| `written/smart_contract_design.json` | 12 bài thiết kế (Q51–62), barem và lời giải từng mục |
| `config/exam_config.json` | Cấu hình Study Mode/Mock Exam |
| `config/ui_strings.json` | Bộ nhãn giao diện VI/EN cơ bản |
| `integration/exam.mjs` | Hàm sinh đề và chấm điểm tham khảo, dùng trong trình duyệt |
| `integration/test.mjs` | Kiểm thử Node.js, không phụ thuộc thư viện ngoài |
| `reference/` | Đáp án tham khảo và đề tự luận gốc |

Chỉ import hai file `questions.json` làm nguồn chính; các bản chia buổi/chia nhóm là các tập con, không cộng dồn để tránh trùng câu.

## Cấu trúc dữ liệu và triển khai

- Trắc nghiệm: `id` dạng `S07-Q04`, `session`, `number`, `question[lang]`, `options[].id`, `options[].text[lang]`, `options[].analysis[lang]`, `correct_option`, `answer_explanation[lang]`, `source_status`, `editorial_status`. `options[].id` là ID ổn định, không phải nhãn A–D hiển thị khi đã xáo trộn.
- Tự luận: `id` dạng `W-Q51`, `category` là `theory`, `application`, hoặc `smart_contract_design`; `question[lang]` chứa toàn bộ đề; `model_answer[lang]` chứa Markdown (có công thức, code). `rubric` là null cho Q1–50; Q51–62 có sáu mục gồm `criterion[lang]`, `max_points`, `reference_answer[lang]`. Tổng điểm thiết kế 1.5. Không suy diễn điểm tối đa cho phần tự luận thường.
- Study Mode: render theo ngôn ngữ; khi chọn MCQ, so sánh ID lựa chọn với `correct_option`, hiện đúng/sai, giải thích và phân tích tất cả bốn phương án. Tự luận có ô nhập bài và nút xem lời giải. Với thiết kế, hiển thị barem khi xem đáp án.
- Mock Exam: chọn 40 MCQ không trùng, 2 tự luận từ Q1–50, 1 thiết kế từ Q51–62. Mặc định loại các MCQ cần xác minh lab khỏi thi thử, vẫn cho ôn tập tất cả 556 câu. Cho người học bật lại các câu này nếu muốn. Xáo trộn phương án nhưng lưu ID gốc; chuyển VI/EN không làm thay đổi câu hỏi, phương án hay bài làm. Giữ đáp án/lời giải ẩn đến khi nộp bài. Có thể lưu `exam` (ID và thứ tự option), `answers`, `writtenResponses`, `language`, `startedAt`, `durationMinutes`, trạng thái `submitted` trong localStorage. Dùng các ID ổn định cho lịch sử câu sai, bookmark và tiến độ. Chỉ tính đúng/sai tự động với MCQ; dùng tự chấm/thủ công cho tự luận và thiết kế. Không tính tổng trên 10 khi chưa có trọng số chính thức. Thời gian mặc định không giới hạn, cho phép chọn 60/90/120 phút; đây là cấu hình gợi ý, không phải quy định của giảng viên.
- Website frontend-only chứa đáp án phía client nên không phù hợp làm hệ thống thi chính thức cần chống gian lận.

## Kiểm thử

Chạy `node integration/test.mjs` từ thư mục gốc gói dữ liệu. Hàm sinh đề và chấm điểm đã được kiểm tra với 100 lượt tạo đề.

## Giới hạn nội dung

Đề tự luận tiếng Việt được đối chiếu đầy đủ với 62 đề gốc. Lời giải VI/EN lấy từ bản giải trước đó; không phải đáp án chính thức. Code minh họa Q42 chưa được biên dịch. Barem Q51–62 lấy trực tiếp từ bảng điểm đề gốc. Hai ngân hàng trắc nghiệm và tự luận đều giữ nguyên số câu gốc; không có Buổi 2 và không có Q46 Buổi 12. Đã sửa lỗi lẫn tiêu đề phần tự luận vào câu S12-Q52 tiếng Anh. MCQ Buổi 1 được biên soạn riêng; 516 câu còn lại dùng phương án nhiễu dựa trên đáp án các câu liên quan, chưa rà soát ngữ nghĩa từng câu: có thể tồn tại phương án đúng một phần, phương án thiếu tự nhiên hoặc giải thích lặp. Kiểm tra cấu trúc JSON không chứng minh được chất lượng nội dung. Cần biên tập lại nếu muốn dùng như đề thi sát thực tế. 17 câu cần đối chiếu lab (15 cũ và hai câu S01-Q11, S01-Q26 đã được đánh dấu trong bản Buổi 1 trước đó). Các nhãn trạng thái được giữ trong dữ liệu để frontend có thể cảnh báo người học.
