# CRM cho đội sales

CRM nhỏ cho đội sales 3–10 người ở Việt Nam. Kế hoạch đầy đủ nằm trong [docs/plan.md](docs/plan.md).

Công nghệ: Next.js, Supabase (database + đăng nhập), Railway (đưa lên mạng), Claude API (AI).

## Chạy trên máy

```bash
npm install
cp .env.example .env.local   # rồi điền giá trị thật
npm run dev
```

Mở http://localhost:3000. Kiểm tra app còn sống: http://localhost:3000/api/health (trả về `ok`).

## Biến môi trường

| Tên | Dùng để | Ghi chú |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Địa chỉ dự án Supabase | Công khai được |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Khóa công khai của Supabase | Công khai được |
| `ANTHROPIC_API_KEY` | Gọi Claude API | **Bí mật**, chỉ đặt trên máy chủ |

Trên Railway, đặt các biến này trong mục **Variables** của service. Không đưa khóa vào code hay chat.

## Đưa lên Railway

Nối repo GitHub này với một service mới trên Railway. Railway tự build bằng `npm run build` và chạy `npm start` (tự dùng cổng Railway cấp). Dùng `/api/health` làm đường kiểm tra sức khỏe.

## Ngôn ngữ

Mặc định tiếng Việt, nút VI / EN ở góc trên. Chữ nằm trong `messages/vi.json` và `messages/en.json`.
