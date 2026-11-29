# Lab 6 Web — Short Design

## Intent

Trang chủ quảng bá game RPG `Sương Lĩnh` cho Lab 6, bước đầu của web FE tách riêng khỏi Back-End. Chưa cần gọi API ở trang này.

## Goals

- Project Next.js App Router, JavaScript + CSS thuần, không TypeScript/Tailwind.
- `fegame/` nằm cạnh `GameApi/`.
- Trang `/` có: hero (tên game + thể loại + 2 nút), thế giới, 3 lớp nhân vật, chỉ số thật từ API, 3 bước vào game.
- Header/footer dùng `Link`; `lang="vi"`; font có subset tiếng Việt.
- Responsive 1920/1366/390, không cuộn ngang; focus-visible rõ.

## Non-goals

- Chưa làm `/dang-nhap`, `/tai-khoan`, `/nguon-anh`, `lib/api.js`.
- Chưa gọi API, chưa CORS phía web.

## Visual plan

**Palette**
- Ink `#0E1113`, surface `#161B1E`, brass `#C7A15A`, bone `#E8E2D4`, ash `#8C9490`, rust `#9C4F3C`.

**Type**
- `Barlow Condensed` cho tiêu đề/crest chữ, `Barlow` cho thân. Cả hai khai `subset: ['vietnamese']`.

**Layout**
- Hero: nền sương mù bằng gradient + SVG đường nét, cột nội dung căn trái lệch giữa, một vạch đồng đứng làm trục. Không dùng card bo góc mềm kiểu SaaS.
- Các phần sau: lưới 3 cột cho 3 lớp, xuống 1 cột dưới 960px. Bước 1-2-3 đánh số vì đây là trình tự thật.
- Chữ giới hạn ~70 ký tự/dòng.

**Principles**
- Một điểm nhấn: crest/hero. Phần còn lại im lặng.
- Màu và khoảng cách khai báo trong `app/tokens.css`, dùng biến ở mọi nơi khác.
- Ảnh minh họa tự tạo bằng SVG/CSS trong `public/images`, có `alt`, ghi nguồn ở `/nguon-anh` khi làm trang đó. Không dùng ảnh game thương mại.

## Approach

Tạo project bằng `create-next-app` với cờ `--js --eslint --no-tailwind --no-src-dir --app`. Xóa nội dung mẫu, viết `layout.js`, `page.js`, `tokens.css`, `globals.css`. Kiểm chứng bằng `npm run lint` và `npm run build`.
