# KVTM — 12 chậu và hiệu ứng ánh sáng

Repository công khai để Codex đọc tài nguyên game KVTM.

## Trạng thái hiện tại
- `pots.json`: danh mục 12 chậu, tên, file ảnh, quy tắc sao và hiệu ứng.
- `pot-effects.js`: mã hiệu ứng ánh sáng Canvas 2D; chậu không chuyển động.
- `preview.html`: trang demo, cần đủ ảnh PNG tại đường dẫn trong manifest.
- **12 ảnh PNG chưa có trên GitHub**: ảnh gốc hiện nằm trong gói ZIP riêng của cuộc hội thoại ChatGPT. Chưa thể chuyển file nhị phân từ môi trường xử lý ảnh sang GitHub trong phiên này. Không sử dụng ảnh khác thay thế.

## Quy tắc đã duyệt
- Thứ tự: Đất, Đồng, Bạc, Vàng, Pha Lê, Kim Cương, Hồng Ngọc, Ngọc Xanh Biển, Ốc Vàng, Xa-phia, Thiên Nga, Phượng Hoàng.
- Chậu 1–4: cùng form; Đất và Đồng trơn; Bạc và Vàng khắc ô chéo; không hiệu ứng.
- Chậu 5–12: ánh sáng tăng dần độ phức tạp; chậu đứng yên tuyệt đối (không di chuyển, xoay, phóng to/thu nhỏ).
- Tất cả 12 loại chậu có thể nâng cấp 1–10 sao độc lập, không liên quan thứ hạng/chất liệu.
- Ảnh PNG sử dụng tên `assets/pots/chau_01.png` ... `chau_12.png` theo `pots.json`. Ảnh phải đúng thiết kế đã chốt.

## Dùng trong Codex
Đọc `pots.json` và `pot-effects.js` rồi tích hợp vào engine/framework đang sử dụng mà không phá chức năng hiện có. Nếu PNG chưa có, báo rõ thiếu tài nguyên và không tự sinh lại các mẫu khác. Sau khi có PNG, có thể chạy máy chủ tĩnh và mở `preview.html`.

## Prompt cho Codex
> Hãy truy cập https://github.com/nghiaquoc/kvtm-assets và đọc README_CODEX.md, pots.json, pot-effects.js. Tích hợp hệ thống 12 loại chậu vào KVTM, mỗi loại 1–10 sao. Chậu đứng yên; 1–4 không có hiệu ứng, 5–12 có ánh sáng chuyển động tăng dần độ phức tạp. Kiểm tra xem đã có 12 PNG dưới assets/pots chưa; nếu thiếu hãy báo, không thay bằng ảnh khác.
