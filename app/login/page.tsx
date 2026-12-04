import Link from "next/link";
import { getTranslations } from "next-intl/server";
import AuthForm from "@/components/AuthForm";
import LanguageSwitch from "@/components/LanguageSwitch";
import { login } from "@/app/actions/auth";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const t = await getTranslations("Auth");
  const { error } = await searchParams;
  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col gap-6 px-6 py-12">
      <div className="flex justify-end">
        <LanguageSwitch />
      </div>
      <h1 className="text-2xl font-semibold">{t("loginTitle")}</h1>
      {error === "link" && <p className="text-sm text-red-600">{t("errors.badLink")}</p>}
      <AuthForm action={login} submitLabel={t("loginButton")} />
      <p className="text-sm text-zinc-600">
        {t("firstTime")}{" "}
        <Link href="/signup" className="font-medium underline">
          {t("signupLink")}
        </Link>
      </p>
    </main>
  );
}
