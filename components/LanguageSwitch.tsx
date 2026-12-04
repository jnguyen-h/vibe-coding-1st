"use client";

import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { setLocale } from "@/app/actions/locale";

const options = [
  { code: "vi", label: "VI" },
  { code: "en", label: "EN" },
];

export default function LanguageSwitch() {
  const current = useLocale();
  const t = useTranslations("Language");
  const [pending, startTransition] = useTransition();

  return (
    <div
      role="group"
      aria-label={t("label")}
      className="inline-flex overflow-hidden rounded-md border border-zinc-300 text-sm"
    >
      {options.map(({ code, label }) => (
        <button
          key={code}
          type="button"
          disabled={pending}
          aria-pressed={current === code}
          onClick={() => startTransition(() => setLocale(code))}
          className={
            current === code
              ? "bg-zinc-900 px-3 py-1 font-medium text-white"
              : "bg-white px-3 py-1 text-zinc-700 hover:bg-zinc-100"
          }
        >
          {label}
        </button>
      ))}
    </div>
  );
}
