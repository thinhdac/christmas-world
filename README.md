# Christmas World
**Chạy:** `python -m http.server` trong thư mục này, mở http://localhost:8000 (cần mạng).
**Trước khi giải nén đè:** sao lưu `config.js` của bạn. `config.backup.js` là cấu hình gốc của bản trước, không chứa chỗ bạn tự sửa.

## Cấu hình
- `password.config.js`: mật khẩu 010308 (giữ dạng chuỗi) và gợi ý. Bản trước lưu ở password.config.backup.js (kiểm tra ở phía client, không phải bảo mật thật).
- `config.js`: thoại, thư, ảnh, nhạc .
- `models.config.js`: đường dẫn, chiều cao, tên animation của nhân vật.
- Ảnh: `assets/images/` gồm gate.jpg, 1.jpg–4.jpg.

## Nhân vật 3D (CHƯA kèm theo, bạn cần tải)
1. Vào mixamo.com, đăng nhập Adobe ID, chọn nhân vật. Tải FBX Binary, T-pose, lưu thành `assets/models/girl/girl.fbx` (tương tự `guy/guy.fbx`, `santa/santa.fbx`).
2. Tải từng animation: FBX, "Without Skin", bật "In Place" nếu có. Đặt cùng thư mục:
   - girl: idle, walk, run, jump, turn (.fbx)
   - guy: idle, walk, run, wave, talk, turn
   - santa: idle, walk
3. Tải lại trang. Thiếu model hoặc idle thì game giữ nhân vật tạm (xem Console F12).

GLB cũng dùng được: đổi `file` thành tên .glb, giá trị trong `anims` là tên clip.
Tóc và trang phục không có mô phỏng vật lý. Không phát tán file FBX gốc của Mixamo (đừng đặt lên link công khai).

## Điều khiển
- Nhạc nền: chép file của bạn vào đúng `assets/music.mp3` (ZIP không kèm file nhạc). Game không còn tự tạo nhạc.
- Bộ gõ tiếng Việt: nên chuyển sang E (Alt+Z) khi chơi. Mở với ?fps để xem mã phím trình duyệt nhận được.
- Đi: WASD hoặc phím mũi tên (theo hướng camera), giữ hai phím để đi chéo. Shift chạy nhanh, Space nhảy (đang có hộp thoại thì Space qua thoại).
- E tương tác, kéo chuột xoay camera, lăn chuột zoom, Esc đóng ảnh hoặc bỏ qua cinematic.
- Điện thoại: joystick (đẩy nhẹ để đi chậm), ⚡ chạy nhanh, ▲ nhảy, ✋ tương tác.
- Xem FPS trên máy của bạn: http://localhost:8000/?fps

## Đã hoàn thành
Điều khiển bàn phím; chân có đầu gối (động học ngược), khuỷu tay, idle, chạy, lấy đà và tiếp đất; tóc, váy lay; bướm đậu hoa; tia nắng; cỏ gió theo đợt; cây thông mới có LOD và instancing; ẩn vật thể xa; gộp cành cây Noel; bóng đổ và phản chiếu cập nhật thưa hơn; PC không tự hạ dưới mức Vừa.

## Kiểm thử (Chromium headless, Linux, 1 nhân CPU, không GPU: SwiftShader)
- Đạt: mật khẩu sai/đúng; WASD, mũi tên, chéo, thả phím, mất focus, gõ trong ô nhập, joystick (bằng chuột), ba nút cảm ứng (bằng click); hành trình đến thư và chơi lại; không lỗi JavaScript (chỉ cảnh báo thiếu model).
- Trượt chân đo được: 4-5% so với quãng đường thân.

| Cảnh 640x400 | FPS cũ → mới | Tam giác | Draw call |
|---|---|---|---|
| Đồng cỏ, Vừa | 3.3 → 3.5 | 1,47 → 0,82 triệu | 1637 → 341 |
| Đồng cỏ, Thấp | 5.8 → 5.4 | 0,64 → 0,61 triệu | 702 → 338 |
| Làng, Vừa | 3.8 → 4.7 | 1,10 → 0,80 triệu | 998 → 483 |

FPS này là vẽ bằng CPU, không đại diện cho máy thật.

## Chưa kiểm tra
Cảm ứng và đa chạm trên điện thoại thật, FPS có GPU, âm thanh, cảm giác chuyển động khi xem liên tục, xuyên hình của tóc/tay/váy ở mọi tư thế, nạp model FBX/GLB.

## Chưa hoàn thành
Model người thật có rig (nhân vật vẫn là tạm); người dẫn đường và ông già Noel chưa có khớp gối; bàn phím chưa có chế độ đi chậm; LOD mới áp dụng cho cây thông và cỏ, vật khác chỉ ẩn khi xa; texture compression.
