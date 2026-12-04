"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import type { FormState } from "@/app/actions/auth";

type Props = {
  action: (state: FormState, fd: FormData) => Promise<FormState>;
  submitLabel: string;
  withEmail?: boolean;
  autoCompleteNew?: boolean;
};

export default function AuthForm({ action, submitLabel, withEmail = true, autoCompleteNew }: Props) {
  const t = useTranslations("Auth");
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <form action={formAction} className="flex flex-col gap-4">
      {withEmail && (
        <label className="flex flex-col gap-1 text-sm">
          {t("email")}
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className="rounded-md border border-zinc-300 px-3 py-2"
          />
        </label>
      )}
      <label className="flex flex-col gap-1 text-sm">
        {t("password")}
        <input
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete={autoCompleteNew ? "new-password" : "current-password"}
          className="rounded-md border border-zinc-300 px-3 py-2"
        />
      </label>
      {state.error && (
        <p role="alert" className="text-sm text-red-600">
          {t(`errors.${state.error}`)}
        </p>
      )}
      {state.notice && <p className="text-sm text-green-700">{t(`notices.${state.notice}`)}</p>}
      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-zinc-900 px-4 py-2 font-medium text-white disabled:opacity-50"
      >
        {submitLabel}
      </button>
    </form>
  );
}
