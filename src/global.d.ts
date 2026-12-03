import type messages from "../messages/en.json";

// Type safe message keys: t("hero.subtitle") is checked against messages/en.json.
declare module "next-intl" {
  interface AppConfig {
    Locale: "en";
    Messages: typeof messages;
  }
}
