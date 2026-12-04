import { getTranslations } from "next-intl/server";
import AuthForm from "@/components/AuthForm";
import { setPassword } from "@/app/actions/auth";

export default async function SetPasswordPage() {
  const t = await getTranslations("Auth");
  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col gap-6 px-6 py-12">
      <h1 className="text-2xl font-semibold">{t("setPasswordTitle")}</h1>
      <p className="text-sm text-zinc-600">{t("setPasswordHelp")}</p>
      <AuthForm
        action={setPassword}
        submitLabel={t("setPasswordButton")}
        withEmail={false}
        autoCompleteNew
      />
    </main>
  );
}
