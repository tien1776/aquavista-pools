# AQUAVISTA — Swimming Pool Construction

Landing page một trang cho công ty xây dựng hồ bơi **AQUAVISTA** (Newport Beach, California). Trang giới thiệu 4 loại hồ bơi (bấm vào từng card để xem chi tiết kèm gallery nhiều góc nhìn), dải ảnh công trường thực tế, vật liệu hoàn thiện, quy trình 5 bước, dự án đã làm, chi phí tham khảo, đánh giá khách hàng và form liên hệ.

## Công nghệ

- [Vite 8](https://vite.dev/) + [React 19](https://react.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/) qua plugin `@tailwindcss/vite`
- Không dùng thư viện UI ngoài; icon là SVG tự viết
- Font: Cormorant Garamond + Inter (Google Fonts)

## Chạy dự án

Yêu cầu Node.js 20+.

```bash
npm install
npm run dev      # chạy dev server tại http://localhost:5173
npm run build    # build production vào dist/
npm run preview  # xem thử bản build
```

## Cấu trúc

```
index.html          # entry HTML
vite.config.js      # cấu hình Vite + React + Tailwind
src/
  main.jsx          # mount React
  App.jsx           # toàn bộ section, card, dialog chi tiết hồ bơi
  data.js           # nội dung, ảnh, danh sách hồ bơi / vật liệu / dự án / gói giá
  index.css         # theme Tailwind, token màu, animation, reduced-motion
public/
  favicon.svg
  robots.txt
```

## Hình ảnh

Ảnh được hotlink từ CDN của Pexels và Wikimedia Commons (giấy phép CC), không có asset ảnh local. Hàm `px()` trong `src/data.js` nhận **ID ảnh Pexels** hoặc **URL đầy đủ**:

```js
px(8134750)            // https://images.pexels.com/photos/8134750/...
px("https://upload.wikimedia.org/...") // dùng nguyên URL
```

Muốn đổi ảnh, sửa trong `src/data.js` (`collections`, `buildStages`, `finishes`, `projects`...).

## Ghi chú

- Đây là trang demo với thương hiệu hư cấu AQUAVISTA; giá, chứng nhận (C-53, CA #B-1048821) và địa chỉ chỉ là nội dung minh hoạ.
- Không có backend: form liên hệ chỉ hiển thị trạng thái đã gửi.
- Thiết kế responsive (đã kiểm tra ở 1440px và 390px), tôn trọng `prefers-reduced-motion`.
