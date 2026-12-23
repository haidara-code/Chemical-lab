import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LanguageToggle from "./LanguageToggle";
import XPBar from "./XPBar";

export default function Header() {
  const { t } = useTranslation();

  return (
    <header className="sticky top-0 z-30 bg-lab-bg/80 backdrop-blur-lg border-b border-lab-border">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="text-3xl group-hover:scale-110 transition-transform">🧪</div>
          <div className="flex flex-col">
            <span className="text-sm font-bold neon-text leading-tight">
              {t("app.title")}
            </span>
            <span className="text-[10px] text-slate-400 leading-tight hidden sm:block">
              {t("app.subtitle")}
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <XPBar />
          <LanguageToggle />
        </div>
      </div>
    </header>
  );
}
