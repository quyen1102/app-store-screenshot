# Tổng quan và Hướng dẫn sử dụng: App Store & Google Play Screenshots Generator

Dựa trên việc đọc và phân tích file `README.md`, dưới đây là báo cáo tổng quan và hướng dẫn sử dụng công cụ.

## 1. Tổng quan (Overview)

**App Store & Google Play Screenshots Generator** là một "kỹ năng" (skill) được thiết kế dành cho các AI coding agents (như Claude Code, Cursor, Windsurf, v.v.). Công cụ này giúp tự động tạo ra các ảnh chụp màn hình (screenshots) mang phong cách quảng cáo, đạt tiêu chuẩn production cho các ứng dụng iOS và Android để đưa lên App Store và Google Play.

### Các tính năng chính:
- **Tự động tạo project:** Khởi tạo một project Next.js tối giản hoặc tích hợp vào project hiện có.
- **Thiết kế chuẩn quảng cáo:** Thiết kế mỗi screenshot như một ấn phẩm quảng cáo, thay vì chỉ là hiển thị giao diện UI đơn thuần, kèm theo các mẫu nội dung (copywriting) đã được chứng minh hiệu quả.
- **Đa nền tảng và độ phân giải:**
  - Hỗ trợ xuất file PNG chất lượng cao cho Apple App Store (6.1", 6.3", 6.5", 6.9").
  - Hỗ trợ Google Play Store (Điện thoại, Tablet 7", Tablet 10", và Feature Graphic 1024x500).
- **Mockup tích hợp:** Khung iPhone (`mockup.png`) được thiết lập sẵn, trong khi khung Android được render thuần bằng CSS.
- **Đa ngôn ngữ & Theme:**
  - Hỗ trợ tạo ảnh theo các ngôn ngữ (locales) khác nhau (bao gồm cả layout RTL cho tiếng Ả Rập/Do Thái).
  - Hỗ trợ thiết lập các theme (ví dụ: clean-light, dark-bold) có thể tái sử dụng.

---

## 2. Hướng dẫn sử dụng (Usage Instructions)

### Bước 1: Cài đặt (Installation)
Cách khuyên dùng nhất là thông qua `npx skills`:

- **Cài đặt cho project hiện tại:**
  ```bash
  npx skills add ParthJadhav/app-store-screenshots
  ```
- **Cài đặt Global (dùng chung cho mọi project):**
  ```bash
  npx skills add ParthJadhav/app-store-screenshots -g
  ```
- **Cài đặt thủ công (Git Clone):**
  ```bash
  git clone https://github.com/ParthJadhav/app-store-screenshots ~/.claude/skills/app-store-screenshots
  ```

### Bước 2: Kích hoạt công cụ qua AI Agent
Chỉ cần yêu cầu AI Agent của bạn (ví dụ: Claude Code) tạo ảnh screenshot bằng một prompt cụ thể. Hãy cung cấp đủ các thông tin ngữ cảnh để AI thiết kế chính xác nhất.

**Các thông tin nên có trong Prompt:**
- Mô tả ứng dụng trong một câu.
- Liệt kê 3-5 tính năng ưu tiên.
- Phong cách hình ảnh mong muốn (ví dụ: clean, minimal, dark backgrounds, v.v.).
- Số lượng ảnh (slides) cần thiết.
- Yêu cầu về đa ngôn ngữ, layout RTL hoặc theme nếu có.

**Ví dụ một câu lệnh (Prompt):**
> *Build App Store screenshots for my habit tracker. The app helps people stay consistent with simple daily routines. I want 6 slides, clean/minimal style, warm neutrals, and a calm premium feel.*

### Bước 3: Cấu trúc Project sinh ra
Sau khi AI chạy, một cấu trúc project sẽ được tự động tạo ra:
- `public/mockup.png`: Khung iPhone.
- `public/app-icon.png`: Icon của ứng dụng bạn cần thay thế vào.
- `public/screenshots/`: Nơi lưu ảnh xuất ra.
- `src/app/page.tsx`: File duy nhất chứa toàn bộ code generator.

### Bước 4: Xuất ảnh (Exporting)
1. Khởi chạy server phát triển: `npm run dev` (hoặc yarn/bun tương ứng).
2. Mở trình duyệt truy cập vào localhost.
3. Click trực tiếp vào bất kỳ screenshot nào trên trình duyệt để xuất nó dưới dạng file PNG.

## 3. Checklist Kiểm tra Chất lượng Trước Khi Xuất
- **Tiêu đề:** Đọc và hiểu được trong 1 giây.
- **Slide 1:** Thể hiện rõ nhất giá trị cốt lõi của ứng dụng.
- **Layout:** Các slide liền kề không nên dùng chung một kiểu đặt vị trí điện thoại.
- **Tính năng:** Mọi text, screenshot, framing vẫn hiển thị tốt và không bị biến dạng khi thay đổi kích thước xuất ảnh.
