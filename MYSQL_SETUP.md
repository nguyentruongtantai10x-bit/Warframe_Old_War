# MySQL setup — ASM1 / Lab 5

## Trạng thái máy hiện tại

```
Service:      MySQL2610        Running
Cài tại:      C:\Users\Admin\AppData\Local\Programs\MySQL\MySQL Workbench\MySQL Workbench.exe
Phiên bản:    MySQL Workbench 26.10.1 (MSI 26.10.0.1)
Cổng:         3306
Version:      26.10.0 MySQL Community Server - GPL
User:         root
Password:     123456
Database:     game_asm1_demo
Bảng:         accounts, characters, __efmigrationshistory
```

MySQL **đã cài và chạy**. Không cần cài lại.

## API dùng gì

`GameApi/appsettings.json`:

```
server=localhost;port=3306;database=game_asm1_demo;user=root;password=123456;
```

EF migration đã tạo bảng. Không tạo migration mới cho Lab 5.

## Kết nối trong MySQL Workbench (sau khi cài Workbench)

1. Mở Workbench → `+` (**New Connection**).
2. Connection Name: `GameASM1`
3. Hostname: `localhost`
4. Port: `3306`
5. Username: `root`
6. Password: `123456` → **Store in Vault** nếu muốn.
7. **Test Connection** → **OK**.
8. Double-click connection → trong Schema panel chọn `game_asm1_demo`.

Không dùng `127.0.0.1` cho web FE; CORS chỉ cho `http://localhost:3000`.

## Dùng CLI nếu chưa có Workbench

```powershell
& "C:\Program Files\MySQL\MySQL Server 26.10\bin\mysql.exe" -u root -p123456 game_asm1_demo
```

Các lệnh trong prompt:

```sql
SHOW TABLES;
SELECT Id, Username, CreatedAt FROM Accounts ORDER BY Id;
SELECT Id, Name, Class, Level, Hp, AccountId FROM Characters ORDER BY Id;
```

Script có sẵn: `GameApi/sql/check.sql`.

## Ảnh nộp bài

Lab 5 yêu cầu ảnh bảng `Characters` **trước và sau** khi xóa nhân vật:
- Trước: chạy `source GameApi/sql/check.sql` (hoặc mở bảng trong Workbench).
- Sau: xóa bằng Swagger `DELETE /api/characters/{id}`, rồi chạy lại câu lệnh.

## Bảo mật

`root/123456` là cấu hình local theo PDF. Nếu đẩy repo lên GitHub công khai, thay password và JWT key bằng placeholder trước khi push.
