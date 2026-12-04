import Link from "next/link";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import LanguageSwitch from "@/components/LanguageSwitch";
import { getCurrentUser } from "@/lib/auth";
import { logout } from "@/app/actions/auth";

export default async function Home() {
  const ctx = await getCurrentUser();
  if (!ctx) redirect("/login");
  const t = await getTranslations("Home");

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-6 px-6 py-12">
      <div className="flex items-center justify-between">
        <span className="text-sm text-zinc-600">{ctx.user.email}</span>
        <div className="flex items-center gap-3">
          <LanguageSwitch />
          <form action={logout}>
            <button className="text-sm underline">{t("logout")}</button>
          </form>
        </div>
      </div>
      <h1 className="text-3xl font-semibold tracking-tight">{t("title")}</h1>

      {ctx.member ? (
        <>
          <p className="text-lg text-zinc-700">
            {t("welcome", { team: ctx.member.teamName })}{" "}
            <span className="rounded bg-zinc-100 px-2 py-0.5 text-sm" data-testid="role">
              {t(`role.${ctx.member.role}`)}
            </span>
          </p>
          {ctx.member.role === "owner" && (
            <Link href="/team" className="w-fit rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium">
              {t("teamLink")}
            </Link>
          )}
          <p className="rounded-md bg-zinc-100 px-4 py-3 text-sm text-zinc-600">{t("status")}</p>
        </>
      ) : (
        <p className="rounded-md bg-amber-50 px-4 py-3 text-amber-900">{t("notInvited")}</p>
      )}
    </main>
  );
}
