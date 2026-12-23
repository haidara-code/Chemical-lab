import { useTranslation } from "react-i18next";
import { setLanguage, type Language } from "../i18n";

export default function LanguageToggle() {
  const { i18n } = useTranslation();
  const current = (i18n.language as Language) || "ar";

  const toggle = () => {
    const next: Language = current === "ar" ? "en" : "ar";
    setLanguage(next);
  };

  return (
    <button
      onClick={toggle}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-lab-card border border-lab-border
                 hover:border-lab-neon/50 transition-all text-sm font-semibold"
      aria-label="Toggle language"
    >
      <span className="text-base">{current === "ar" ? "🇸🇦" : "🇬🇧"}</span>
      <span className="text-lab-neon">{current === "ar" ? "ع" : "EN"}</span>
    </button>
  );
}
