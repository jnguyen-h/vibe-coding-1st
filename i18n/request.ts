import { cookies } from "next/headers";
import { getRequestConfig } from "next-intl/server";

export const locales = ["vi", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "vi";

// Ngôn ngữ lấy từ cookie "locale"; không có thì dùng tiếng Việt.
export default getRequestConfig(async () => {
  const stored = (await cookies()).get("locale")?.value;
  const locale: Locale = locales.includes(stored as Locale)
    ? (stored as Locale)
    : defaultLocale;

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
