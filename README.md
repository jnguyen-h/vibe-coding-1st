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
| `SUPABASE_SERVICE_ROLE_KEY` | Khóa quản trị, dùng để gửi email mời | **Bí mật**, chỉ đặt trên máy chủ, không bao giờ để lộ ra trình duyệt |
| `ANTHROPIC_API_KEY` | Gọi Claude API | **Bí mật**, chỉ đặt trên máy chủ |

Trên Railway, đặt các biến này trong mục **Variables** của service. Không đưa khóa vào code hay chat.

## Cài đặt Supabase (làm một lần)

1. **Chạy file SQL:** mở file `supabase/migrations/0001_team_and_members.sql` (trên GitHub bấm *Copy raw file*), rồi vào Supabase → *SQL Editor* → *New query* → dán **nội dung** file (không phải tên file) → *Run*. Dòng đầu tiên trong ô phải là `-- Bước 1: đội, thành viên...`. File này tạo bảng đội, thành viên, lời mời và các quy tắc quyền xem.
2. **Lấy khóa:** Project Settings → *API*. Chép *Project URL*, khóa *anon public* và khóa *service_role* vào `.env.local` (trên máy) hoặc Variables của Railway.
3. **Địa chỉ trang web:** Authentication → *URL Configuration* → đặt *Site URL* là địa chỉ app (`http://localhost:3000` khi chạy trên máy, địa chỉ Railway khi chạy thật).
4. **Sửa mẫu email** (Authentication → *Email Templates*), để link trong email đưa người dùng về đúng app:
   - **Invite user**: đổi link thành `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=invite`
   - **Confirm signup**: đổi link thành `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=signup`
5. **Tạo owner:** mở `/signup`, tạo tài khoản đầu tiên. Người đầu tiên tự thành owner của đội. Sau đó owner vào trang *Nhóm* để mời nhân viên.

Người tự đăng ký mà không có lời mời sẽ không vào được đội nào và không thấy dữ liệu gì. Sau khi tạo owner, bạn có thể tắt *Allow new users to sign up* trong Authentication → Sign In / Providers; lời mời qua email vẫn hoạt động.

## Đưa lên Railway

Nối repo GitHub này với một service mới trên Railway. Railway tự build bằng `npm run build` và chạy `npm start` (tự dùng cổng Railway cấp). Dùng `/api/health` làm đường kiểm tra sức khỏe.

## Ngôn ngữ

Mặc định tiếng Việt, nút VI / EN ở góc trên. Chữ nằm trong `messages/vi.json` và `messages/en.json`.
