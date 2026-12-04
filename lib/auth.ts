import { createClient } from "@/lib/supabase/server";

export type Role = "owner" | "member";

// Người đang đăng nhập + đội và vai trò của họ (null nếu chưa đăng nhập).
// `member` là null nếu có tài khoản nhưng chưa được mời vào đội nào.
export async function getCurrentUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: member } = await supabase
    .from("members")
    .select("team_id, role, teams(name)")
    .eq("user_id", user.id)
    .maybeSingle();

  return {
    user,
    member: member
      ? {
          teamId: member.team_id as string,
          role: member.role as Role,
          teamName: (member.teams as unknown as { name: string } | null)?.name ?? "",
        }
      : null,
  };
}
