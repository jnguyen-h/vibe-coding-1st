import { createClient } from "@supabase/supabase-js";

// Dùng được ở trình duyệt: chỉ chứa anon key (bị giới hạn bởi RLS).
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);
