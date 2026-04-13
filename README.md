# 🌻 Animated Sunflowers Garden (Vườn Hoa Mặt Trời)

Một dự án Web Animation tuyệt đẹp sử dụng thuần HTML, CSS, và JavaScript để tạo ra một khu vườn hoa mặt trời sinh động. Được thiết kế với màu sắc tươi sáng, các chuyển động nhẹ nhàng và chân thực, tạo cảm giác yên bình.

## ✨ Tính Năng Nổi Bật

- **Mặt trời và bầu trời**: Nền trời xanh nhạt với mặt trời tỏa nắng mờ ảo (glowing sun) bằng CSS Radial Gradient.
- **Mây trôi tự nhiên (Realistic Clouds)**: Được ghép từ nhiều hình khối tròn (puffs) và sử dụng gradient, box-shadow để tạo độ phồng 3D sâu sắc. Mây trôi lững lờ theo cả hai hướng nhờ tính năng vô hạn của CSS Keyframes.
- **Hoa nở (Blooming Effect)**: Hoạt ảnh CSS phức tạp từ việc thân cây mọc lên đến khi cánh hoa mở ra mượt mà.
- **Hoa xuyến chi/lắc lư (Swaying)**: Các bông hoa liên tục đung đưa trong gió ở các góc độ và chu kì thời gian khác nhau để tránh sự trùng lặp nhàm chán.
- **Phấn hoa lấp lánh (Pollen Particles)**: JavaScript được sử dụng để điều khiển việc xịt phấn hoa liên tục (hạt tròn phát sáng vàng cam) bay lên từ nhụy mờ mờ và tự động tan biến đi sau một lúc.

## 📂 Cấu Trúc Thư Mục

```text
bông hoa/
├── index.html     — Bộ khung giao diện và cấu trúc DOM HTML
├── style.css      — Trình bày giao diện, hoạt ảnh mây, hoa bay, xoay
├── script.js      — Chỉnh thời gian hoa bung cánh và xuất phấn hoa bắt mắt
└── README.md      — File hướng dẫn (bạn đang đọc!)
```

- `index.html`: Chứa khung xương của trang, cấu trúc các bông hoa, mây, cỏ, ...
- `style.css`: Nơi tạo ra toàn bộ vẻ đẹp của khu vườn. Xử lý phong cách, thiết kế màu sắc và các hiệu ứng động mạnh mẽ (Keyframes) cho mây và hoa.
- `script.js`: Xử lý logic tạo khoảng trễ khi tải trang để chuyển hiệu ứng và phần tạo ra động lượng cho các hạt phấn hoa bay lên từ nhụy hoa.

## 🚀 Cách Sử Dụng

1. Bạn không cần bất cứ cài đặt đặc biệt nào (như Node.js hay Server).
2. Chỉ cần mở tệp `index.html` bằng bất kỳ trình duyệt web hiện đại nào (Google Chrome, Microsoft Edge, Firefox, Safari,...).
3. Thưởng thức hoạt ảnh. Xin lưu ý mất khoảng 3 đến 4 giây để hoa bung nở một cách từ từ nhất, cho các hiệu ứng hạt bắt đầu nhảy múa.

---
*Developed with endless creativity & coding passion.*
