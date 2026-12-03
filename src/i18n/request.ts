import { getRequestConfig } from "next-intl/server";

export const defaultLocale = "en";

export default getRequestConfig(async () => ({
  locale: defaultLocale,
  timeZone: "Asia/Jerusalem",
  messages: (await import(`../../messages/${defaultLocale}.json`)).default,
}));
