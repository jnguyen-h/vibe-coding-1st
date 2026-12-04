import { createClient } from "@supabase/supabase-js";

// Khóa "service role" có toàn quyền, bỏ qua mọi quy tắc quyền xem.
// CHỈ dùng trong server action / route, chỉ để làm việc quản trị (vd gửi lời mời).
export function createAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
}
