# Hỷ Thư — Web thiệp cưới online

Web thiệp cưới tĩnh (HTML/CSS/JS thuần), không cần build, không cần server — mở là chạy.
Gồm 41 mẫu thiệp, trình tạo thiệp có xem trước trực tiếp, xuất link + mã QR gửi khách,
trang thiệp thật có RSVP / lời chúc / QR mừng cưới / nhạc nền / đếm ngược, và trang trình chiếu cho màn hình tiệc.

Bản đang chạy: https://hythu-x7k2.web.zaka.live

---

## 1. Chạy thử trên máy

Không cần cài gì thêm. Cách đơn giản nhất là mở bằng một static server tại thư mục gốc:

```bash
# Python 3 (có sẵn trên macOS/Linux)
python3 -m http.server 8080

# hoặc Node.js
npx serve .
```

Rồi mở `http://localhost:8080`.

> Nên chạy qua server chứ đừng mở file `index.html` trực tiếp bằng `file://`,
> vì tính năng lưu thiệp và link chia sẻ dùng `localStorage` / URL — qua `file://` sẽ bị chặn.

---

## 2. Cấu trúc thư mục

```
.
├── index.html            Trang chủ (hero, 41 mẫu, gallery, tính năng, 5 bước, bảng giá, FAQ)
├── mau.html              Thư viện 41 mẫu thiệp — lọc theo phong cách, tìm theo tên, xem trước
├── tao-thiep.html        Trình tạo thiệp (form 2 cột, xem trước trực tiếp, xuất link + QR)
├── thiep.html            Trang thiệp thật của khách mở (RSVP, lời chúc, QR mừng cưới, nhạc, đếm ngược)
├── quan-ly.html          Quản lý thiệp đã tạo (danh sách khách mời, link riêng từng khách, RSVP, lời chúc)
├── trinh-chieu.html      Trình chiếu ảnh cưới cho màn hình ở tiệc (←/→ hoặc space để chuyển)
├── dang-nhap.html        Đăng nhập
├── dang-ky.html          Đăng ký
│
└── assets/
    ├── css/site.css      Toàn bộ style + design system (biến màu ở đầu file)
    ├── js/data.js        Dữ liệu 41 mẫu + theme màu + tiện ích dùng chung (HYTHU)
    ├── js/site.js        Header, menu mobile, hiệu ứng chung
    ├── js/invite.js      Render thiệp, QR VietQR, file .ics, xử lý link chia sẻ
    └── img/              41 ảnh bìa thiệp (cover.webp, cover-1..40.webp) + ảnh cưới mẫu
```

Không có dependency, không có `package.json`, không có bước build. Sửa file là thấy thay đổi ngay.

---

## 3. Dữ liệu hoạt động thế nào

Đây là bản **front-end thuần**, toàn bộ dữ liệu nằm ở phía người dùng:

- **Thiệp đã tạo** lưu trong `localStorage` của trình duyệt (key do `HYTHU.store` quản lý).
- **Link gửi khách** mang theo toàn bộ nội dung thiệp đã nén trong `#d=` của URL (base64), nên khách mở trên máy nào cũng xem được, không cần database.
- **RSVP + lời chúc** lưu ở `localStorage` của chính máy khách mở thiệp.
- **Link khách mời riêng** dùng tham số `?g=Tên` để thiệp hiện đúng "Kính mời …".

Hệ quả cần biết: dữ liệu không đồng bộ giữa các máy. Muốn RSVP/lời chúc chạy về một chỗ
(email, Zalo, Google Sheet, database), cần thêm backend hoặc một form service — phần này chưa có.

---

## 4. Đưa lên GitHub

```bash
git init
git add .
git commit -m "Hỷ Thư — web thiệp cưới online"
git branch -M main
git remote add origin https://github.com/<tài-khoản>/<tên-repo>.git
git push -u origin main
```

### Bật GitHub Pages

1. Vào repo → **Settings** → **Pages**
2. **Source**: `Deploy from a branch`
3. **Branch**: `main` / thư mục `/ (root)` → **Save**
4. Đợi ~1 phút, web sẽ chạy ở `https://<tài-khoản>.github.io/<tên-repo>/`

File `.nojekyll` đã có sẵn trong repo để GitHub Pages không xử lý qua Jekyll.

> Lưu ý: GitHub Pages là **tên miền phụ của tài khoản** (`/tên-repo/`). Toàn bộ link trong web
> đang dùng đường dẫn tương đối nên chạy được cả ở thư mục con. Riêng link chia sẻ thiệp
> sẽ trỏ theo domain đang mở, không cần sửa gì.

### Dùng tên miền riêng

Thêm file `CNAME` ở thư mục gốc, nội dung là domain của bạn (ví dụ `thiepcuoi.com`),
rồi trỏ bản ghi DNS về GitHub Pages.

---

## 5. Muốn sửa gì thì sửa ở đâu

| Muốn đổi | Sửa tại |
|---|---|
| Màu chủ đạo, font, bo góc, khoảng cách | `assets/css/site.css` — biến CSS ở đầu file (`:root`) |
| Tên thương hiệu "Hỷ Thư", logo, text trang chủ | `index.html` (header + hero) |
| Thêm / bớt mẫu thiệp, đổi tên, đổi phong cách | `assets/js/data.js` — mảng `raw` và object `themes` |
| Ảnh bìa mẫu thiệp | `assets/img/cover-*.webp` (giữ đúng tên file, nên nén webp ~1200px) |
| Nội dung bảng giá | `index.html` — section `#pricing` |
| Form tạo thiệp (các trường nhập) | `tao-thiep.html` |
| Giao diện trang thiệp khách mở | `assets/js/invite.js` (phần render) + `<style>` trong `thiep.html` |
| Câu hỏi FAQ | `index.html` — section `#faq` |

Thêm một mẫu thiệp mới: thêm 1 dòng vào mảng `raw` trong `data.js`
(`['id-mau','Tên mẫu','Hiện đại',<số ảnh>,<lượt xem>,<isNew>,<'free'|'basic'|'premium'>]`)
và bỏ ảnh `assets/img/cover-<số ảnh>.webp` tương ứng.

---

## 6. Ghi chú kỹ thuật

- Toàn bộ là static, không framework, không tracking, không gọi API bên thứ ba (trừ Google Fonts).
- Ảnh dùng `.webp` để nhẹ — tổng thư mục `assets/img` khoảng 2 MB cho 41 mẫu.
- QR mừng cưới sinh bằng VietQR (chuẩn Napas 247), chỉ cần BIN ngân hàng + số tài khoản.
- Font: Be Vietnam Pro (nội dung) + Cormorant Garamond (tiêu đề), tải từ Google Fonts.
  Nếu cần chạy offline hoàn toàn, tải font về `assets/fonts/` và thay `<link>` trong các file HTML.
- Đã test trên Chrome/Safari/Firefox và màn hình 390px (điện thoại).

---

## 7. Giấy phép / bản quyền

Ảnh cưới trong `assets/img` là ảnh mẫu minh hoạ. Trước khi dùng cho khách hàng thật,
thay bằng ảnh do bạn có quyền sử dụng.
