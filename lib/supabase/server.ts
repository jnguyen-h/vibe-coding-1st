import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// Dùng trên máy chủ (trang, route, server action). Chạy bằng quyền của người đang đăng nhập.
export async function createClient() {
  const cookieStore = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll: (items) => {
          try {
            items.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // Gọi từ Server Component thì không ghi cookie được; bỏ qua.
          }
        },
      },
    },
  );
}
