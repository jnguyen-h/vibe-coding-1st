import Link from "next/link";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import InviteForm from "@/components/InviteForm";
import { getCurrentUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

export default async function TeamPage() {
  const ctx = await getCurrentUser();
  if (!ctx) redirect("/login");
  // Member không có trang này.
  if (ctx.member?.role !== "owner") redirect("/");

  const t = await getTranslations("Team");
  const supabase = await createClient();
  const [{ data: members }, { data: pending }] = await Promise.all([
    supabase.from("members").select("user_id, email, role").order("created_at"),
    supabase.from("invitations").select("id, email").eq("status", "pending").order("created_at"),
  ]);

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-6 px-6 py-12">
      <Link href="/" className="text-sm underline">
        {t("back")}
      </Link>
      <h1 className="text-2xl font-semibold">{t("title")}</h1>

      <section className="flex flex-col gap-2">
        <h2 className="font-medium">{t("members")}</h2>
        <ul className="divide-y divide-zinc-200 rounded-md border border-zinc-200">
          {members?.map((m) => (
            <li key={m.user_id} className="flex justify-between px-4 py-2 text-sm">
              <span>{m.email}</span>
              <span className="text-zinc-600">{t(`role.${m.role}`)}</span>
            </li>
          ))}
        </ul>
      </section>

      {pending && pending.length > 0 && (
        <section className="flex flex-col gap-2">
          <h2 className="font-medium">{t("pending")}</h2>
          <ul className="divide-y divide-zinc-200 rounded-md border border-zinc-200">
            {pending.map((p) => (
              <li key={p.id} className="px-4 py-2 text-sm text-zinc-600">
                {p.email}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="flex flex-col gap-2">
        <h2 className="font-medium">{t("inviteTitle")}</h2>
        <InviteForm />
      </section>
    </main>
  );
}
