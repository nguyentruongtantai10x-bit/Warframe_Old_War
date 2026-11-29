# Sương Lĩnh — Web Front-End (Lab 6)

Web Next.js gọi Game API ở `GameApi/`. Project nằm riêng cạnh Back-End; dùng JavaScript + CSS thuần, không TypeScript/Tailwind.

## Chạy

```powershell
# API phải chạy trước
& "C:\Users\Admin\.dotnet9\dotnet.exe" run --project "GameApi\GameApi.csproj" --no-launch-profile --urls "http://localhost:5080"

# Web
cd fegame
cmd /c npm run dev
```

Mở `http://localhost:3000`. Không dùng `127.0.0.1` — CORS chỉ cho `localhost:3000`.

`.env.local` đã có `NEXT_PUBLIC_API_URL=http://localhost:5080`; đổi thì restart `npm run dev`.

## Các trang

| Đường dẫn | Chức năng |
|---|---|
| `/` | Trang chủ quảng bá game |
| `/dang-nhap` | Đăng ký + đăng nhập, lưu token vào localStorage |
| `/tai-khoan` | Xem / tạo / xóa nhân vật, đăng xuất |
| `/nguon-anh` | Nguồn ảnh minh họa |

Chỉ `lib/api.js` gọi `fetch`. Token gửi qua header `Authorization: Bearer ...`. Phản hồi `204` trả `null`. Lỗi `401` tự xóa token và chuyển về `/dang-nhap`.

## Kiểm thử

```powershell
cd fegame
cmd /c npm test
cmd /c npm run lint
cmd /c npm run build
```

`npm test`: 6 ca cho `lib/api.js` — token round-trip, Bearer header, 204, 401 rỗng, lỗi validation, lỗi mạng.

## Nộp bài

Xóa `node_modules` và `.next` trước khi nén; giữ `.env.example`. Ảnh SVG trong `public/images` là tác phẩm gốc, ghi nguồn tại `/nguon-anh`.
