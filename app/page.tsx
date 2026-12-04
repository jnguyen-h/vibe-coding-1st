import { getTranslations } from "next-intl/server";
import LanguageSwitch from "@/components/LanguageSwitch";

export default async function Home() {
  const t = await getTranslations("Home");
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-6 px-6 py-12">
      <div className="flex justify-end">
        <LanguageSwitch />
      </div>
      <h1 className="text-3xl font-semibold tracking-tight">{t("title")}</h1>
      <p className="text-lg leading-8 text-zinc-700">{t("intro")}</p>
      <p className="rounded-md bg-zinc-100 px-4 py-3 text-sm text-zinc-600">
        {t("status")}
      </p>
    </main>
  );
}
