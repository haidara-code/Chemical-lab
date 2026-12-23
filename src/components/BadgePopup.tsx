import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useGameStore } from "../store/gameStore";
import { BADGE_MAP } from "../data/missions";

export default function BadgePopup() {
  const { i18n } = useTranslation();
  const recentBadge = useGameStore((s) => s.recentBadge);
  const clearRecentBadge = useGameStore((s) => s.clearRecentBadge);
  const isAr = i18n.language === "ar";

  useEffect(() => {
    if (recentBadge) {
      const timer = setTimeout(() => clearRecentBadge(), 4000);
      return () => clearTimeout(timer);
    }
  }, [recentBadge, clearRecentBadge]);

  const badge = recentBadge ? BADGE_MAP[recentBadge] : null;

  return (
    <AnimatePresence>
      {badge && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -50, scale: 0.8 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="fixed top-20 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
        >
          <div className="glass-card neon-border px-5 py-3 flex items-center gap-3 shadow-2xl">
            <motion.span
              className="text-4xl"
              animate={{ rotate: [0, -10, 10, -10, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: 0.6 }}
            >
              {badge.emoji}
            </motion.span>
            <div className="flex flex-col">
              <span className="text-xs text-lab-neon font-bold uppercase tracking-wide">
                {isAr ? "شارة جديدة!" : "New Badge!"}
              </span>
              <span className="text-sm font-bold text-white">
                {isAr ? badge.nameAr : badge.nameEn}
              </span>
              <span className="text-[10px] text-slate-300">
                {isAr ? badge.descriptionAr : badge.descriptionEn}
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
