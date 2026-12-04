"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getCurrentUser } from "@/lib/auth";

export type FormState = { error?: string; notice?: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readCredentials(fd: FormData) {
  return {
    email: String(fd.get("email") ?? "").trim().toLowerCase(),
    password: String(fd.get("password") ?? ""),
  };
}

export async function login(_: FormState, fd: FormData): Promise<FormState> {
  const { email, password } = readCredentials(fd);
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: "invalidLogin" };
  redirect("/");
}

export async function signup(_: FormState, fd: FormData): Promise<FormState> {
  const { email, password } = readCredentials(fd);
  if (!EMAIL_RE.test(email)) return { error: "invalidEmail" };
  if (password.length < 8) return { error: "shortPassword" };

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) return { error: "signupFailed" };
  if (data.session) redirect("/");
  return { notice: "checkEmail" };
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

export async function setPassword(_: FormState, fd: FormData): Promise<FormState> {
  const password = String(fd.get("password") ?? "");
  if (password.length < 8) return { error: "shortPassword" };
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { error: "failed" };
  redirect("/");
}

// Chỉ owner mới mời được. Ghi lời mời trước (database tự kiểm tra quyền),
// rồi mới nhờ Supabase gửi email.
export async function inviteMember(_: FormState, fd: FormData): Promise<FormState> {
  const ctx = await getCurrentUser();
  if (!ctx?.member || ctx.member.role !== "owner") return { error: "forbidden" };

  const email = String(fd.get("email") ?? "").trim().toLowerCase();
  if (!EMAIL_RE.test(email)) return { error: "invalidEmail" };

  const supabase = await createClient();
  const { data: inv, error: insErr } = await supabase
    .from("invitations")
    .insert({ team_id: ctx.member.teamId, email, invited_by: ctx.user.id })
    .select("id")
    .single();
  if (insErr) return { error: insErr.code === "23505" ? "alreadyInvited" : "failed" };

  const { error: sendErr } = await createAdminClient().auth.admin.inviteUserByEmail(email);
  if (sendErr) {
    await supabase.from("invitations").delete().eq("id", inv.id);
    return { error: "sendFailed" };
  }

  revalidatePath("/team");
  return { notice: "invited" };
}
