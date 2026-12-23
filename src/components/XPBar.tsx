import { useTranslation } from "react-i18next";
import { useGameStore, getLevelInfo, getLevelProgress } from "../store/gameStore";

export default function XPBar() {
  const { t, i18n } = useTranslation();
  const xp = useGameStore((s) => s.xp);
  const levelInfo = getLevelInfo(xp);
  const progress = getLevelProgress(xp);
  const isAr = i18n.language === "ar";

  return (
    <div className="flex items-center gap-2">
      <div className="flex flex-col items-end">
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-bold text-lab-neon">
            {isAr ? levelInfo.titleAr : levelInfo.titleEn}
          </span>
          <span className="text-[10px] text-slate-400">Lv.{levelInfo.level}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-24 h-2 bg-lab-surface rounded-full overflow-hidden border border-lab-border">
            <div
              className="h-full bg-gradient-to-r from-lab-neon to-lab-neon2 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-[10px] text-slate-400 font-mono">{xp} {t("game.xp")}</span>
        </div>
      </div>
    </div>
  );
}
