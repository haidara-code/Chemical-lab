// ============================================================
//  إعداد الترجمة — i18next setup
// ============================================================

import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import ar from "./ar";
import en from "./en";

export const LANGUAGES = {
  ar: { label: "العربية", dir: "rtl" as const, flag: "🇸🇦" },
  en: { label: "English", dir: "ltr" as const, flag: "🇬🇧" },
};

export type Language = keyof typeof LANGUAGES;

i18n.use(initReactI18next).init({
  resources: {
    ar: { translation: ar },
    en: { translation: en },
  },
  lng: typeof localStorage !== "undefined" ? localStorage.getItem("lang") || "ar" : "ar",
  fallbackLng: "ar",
  interpolation: { escapeValue: false },
});

// تطبيق اتجاه الصفحة
export function setLanguage(lang: Language) {
  i18n.changeLanguage(lang);
  localStorage.setItem("lang", lang);
  const dir = LANGUAGES[lang].dir;
  document.documentElement.dir = dir;
  document.documentElement.lang = lang;
}

// تطبيق الاتجاه عند البدء
if (typeof document !== "undefined") {
  const currentLang = (i18n.language as Language) || "ar";
  document.documentElement.dir = LANGUAGES[currentLang]?.dir || "rtl";
  document.documentElement.lang = currentLang;
}

export default i18n;
