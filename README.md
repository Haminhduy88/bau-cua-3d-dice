# Bầu Cua Cá Cọp — 3D Dice Web App (PWA)

Ứng dụng web lắc 3 viên xí ngầu **Bầu Cua Cá Cọp** đi kèm bộ bàn in 3D của **Duy Print3D** (`MakerWorld @HaDuy`).

## Tính năng
- **Đồng bộ 100% hình ảnh** 6 linh vật (Bầu, Cua, Cá, Cọp, Tôm, Gà) trích xuất trực tiếp từ file in 3D `file up mkw.3mf`.
- **3 viên xí ngầu 3D thực thụ** + **Bát úp sơn mài** hỗ trợ kéo tay để **nặn/hé bát** hoặc bấm **Mở bát**, cộng thêm chế độ **Lắc nhanh**.
- **Âm thanh xóc đĩa & mở bát** tổng hợp bằng Web Audio API (100% offline, không phụ thuộc mạng).
- **Lắc điện thoại để xóc** (`DeviceMotionEvent`) + **Giữ sáng màn hình** (`Wake Lock API`) khi đặt làm chén lắc cố định trên bàn.
- **Song ngữ Tiếng Việt / English** cho cả người chơi Việt Nam và khách quốc tế trên MakerWorld.
- **PWA Offline**: bấm *Thêm vào màn hình chính* trên Android/iPhone để dùng như app thật, không quảng cáo.

## Cách đưa lên GitHub Pages (miễn phí 0 đồng)
1. Tạo 1 repository public mới trên GitHub (ví dụ: `bau-cua-3d-dice`).
2. Upload toàn bộ file trong thư mục này lên nhánh `main`.
3. Vào **Settings → Pages → Source: Deploy from a branch (`main` / `/ (root)`) → Save**.
4. Sau ~1 phút sẽ có link dạng `https://haminhduy88.github.io/bau-cua-3d-dice/` (có sẵn HTTPS để dùng cảm biến lắc điện thoại, Wake Lock và PWA).
5. Tạo mã QR từ link đó để dán vào mô tả MakerWorld hoặc in nổi/chìm lên mặt sau bàn Bầu Cua.
