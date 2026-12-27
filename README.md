# Nhà Thú Bông
20 trò chơi tiếng Việt cho bé 3 tuổi, chia 3 nhóm: Chăm sóc, Tư duy, Vui chơi. HTML, CSS, JavaScript thuần, không cần mạng khi chơi.

## Mã nguồn
- `web/js/hinh.js`: nhân vật và đồ vật. `am.js`: âm thanh. `tieng.js`: nhạc và tiếng động dựng sẵn. `nen.js`: khung chung (vật, kéo thả, gợi ý, pháo giấy, lưu).
- `tro.js` bong bóng, trốn tìm. `tro2.js` tàu màu, gõ đàn, tô màu. `tro3.js` lật hình, hứng quả, làm kem, mặc đồ. `tro4.js` cho ăn. `tro5.js` quy luật, đếm quả, hình khác, to và nhỏ, ghép tranh. `tro6.js` tắm mát. `tro7.js` ghép bóng. `tro8.js` tô chữ và số (`chu3d.js` vẽ chữ phồng). `tro9.js` múa lân, hộp nhạc.
- `nha.js`: ngôi nhà (NHOM là 3 nhóm trò), nhãn dán, góc bố mẹ, giờ nghỉ.
- `cong-cu/loi.json`: câu đọc; `thu_giong.py` rồi `gop_giong.py` thu thành `web/js/voice-1..3.js`. `lam_anh.py`, `lam_buom.js`: tạo `web/img`. `nhac.py`: tạo `tieng.js`. `bieu_tuong.js`: biểu tượng.
- Hình 3D tự dựng bằng Blender (`pip install bpy`, `khoi3d.py` là hàm chung): `than3d.py` thân tay đuôi thú, `do3d.py` đồ dùng, `buom3d.py` bướm, `lan3d.py` lân và Trung thu, `canh3d.py` 12 phông; `dua3d.py` chuyển hết sang `web/img`. `lam_net.py` phóng hình gốc 256 lên 1024 trước khi `lam_anh.py` cắt.
- Tranh ghép: thêm một dòng vào `DS` trong `tranh.py`, chạy `lam_nv.js` rồi `tranh.py`, chép dòng JSON nó in ra vào `TRANH` trong `tro5.js`.
- Ngẫu nhiên: `T.moi(khóa, danh sách, số lượng)` trong `tro.js` chọn thứ chưa gặp mấy lần gần đây.
- `build-web.sh`: tạo `site/` (bản cài lên màn hình chính). `android/build.sh`: tạo APK. Bản mới phải tăng versionCode và ký đúng khóa `android/ky-app/`.

## Riêng tư
- Bạn nhỏ `be` lấy mặt từ `window.BE = {t, h, c, x}`: mặt thường, há miệng, cười, ảnh vuông để ghép tranh. Không có ảnh thì vẽ mặt. `web/js/be.js` luôn để `null`.
- KHÔNG đưa `rieng-tu/`, `android/ky-app/` hay APK có ảnh lên GitHub. APK không ảnh: `CONG_KHAI=1 ./build.sh`.
- Ảnh chọn trong Góc bố mẹ nằm ở localStorage `ntb-be` của máy.

## Nguồn dùng lại
- Hình 3D: Fluent Emoji của Microsoft (MIT), có chỉnh màu, làm nét bằng Real-ESRGAN (BSD) và ghép mặt. Thân thú, lân, đồ dùng, phông: tự dựng bằng Blender.
- Nhạc cụ: FluidR3 GM SoundFont (MIT). Tiếng động thật: các đoạn CC0 trong bộ ESC-50 (freesound.org).
- Giọng đọc: VieNeu-TTS v3 Turbo (Apache 2.0). Phông Grandstander và Quicksand (OFL).
- Nhạc: "Trống múa lân", "Rước đèn", "Ngắm trăng" tự soạn; Bắc kim thang, Lý cây bông, Inh lả ơi là dân ca, tự phối. KHÔNG đưa vào các bài còn tác quyền (Chiếc đèn ông sao, Rước đèn tháng tám, Thằng Cuội...); bố mẹ tự thêm tệp nhạc trong Góc bố mẹ, tệp nằm trong IndexedDB của máy.
