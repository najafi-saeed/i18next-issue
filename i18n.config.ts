import type { I18nConfig } from "next-i18next/proxy";

const i18nConfig: I18nConfig = {
  supportedLngs: ["en", "fa"],
  fallbackLng: "en",
  defaultNS: "common",
  ns: ["common"],
  resourceLoader: (language, namespace) =>
    import(`./locales/${language}/${namespace}.json`),
};

export default i18nConfig;
