"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { inviteMember } from "@/app/actions/auth";

export default function InviteForm() {
  const t = useTranslations("Team");
  const ta = useTranslations("Auth");
  const [state, formAction, pending] = useActionState(inviteMember, {});

  return (
    <form action={formAction} className="flex flex-col gap-3">
      <div className="flex gap-2">
        <input
          name="email"
          type="email"
          required
          placeholder={t("invitePlaceholder")}
          aria-label={ta("email")}
          className="flex-1 rounded-md border border-zinc-300 px-3 py-2 text-sm"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
        >
          {t("invite")}
        </button>
      </div>
      {state.error && (
        <p role="alert" className="text-sm text-red-600">
          {t(`errors.${state.error}`)}
        </p>
      )}
      {state.notice && <p className="text-sm text-green-700">{t("invited")}</p>}
    </form>
  );
}
