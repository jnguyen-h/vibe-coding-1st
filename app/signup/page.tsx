import Link from "next/link";
import { getTranslations } from "next-intl/server";
import AuthForm from "@/components/AuthForm";
import LanguageSwitch from "@/components/LanguageSwitch";
import { signup } from "@/app/actions/auth";

export default async function SignupPage() {
  const t = await getTranslations("Auth");
  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col gap-6 px-6 py-12">
      <div className="flex justify-end">
        <LanguageSwitch />
      </div>
      <h1 className="text-2xl font-semibold">{t("signupTitle")}</h1>
      <p className="text-sm text-zinc-600">{t("signupHelp")}</p>
      <AuthForm action={signup} submitLabel={t("signupButton")} autoCompleteNew />
      <p className="text-sm text-zinc-600">
        <Link href="/login" className="font-medium underline">
          {t("backToLogin")}
        </Link>
      </p>
    </main>
  );
}
