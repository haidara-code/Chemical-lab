import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { useGameStore } from "../store/gameStore";
import { MISSIONS, BADGES, DIFFICULTY_LABELS_AR, DIFFICULTY_LABELS_EN, DIFFICULTY_COLORS } from "../data/missions";
import { REACTION_MAP, CHEMISTRY_TYPE_LABELS_AR, CHEMISTRY_TYPE_LABELS_EN, CHEMISTRY_TYPE_COLORS } from "../data/reactions";

export default function MissionsPage() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";

  const completedMissions = useGameStore((s) => s.completedMissions);
  const discoveredReactionIds = useGameStore((s) => s.discoveredReactionIds);
  const earnedBadges = useGameStore((s) => s.earnedBadges);

  const [showHint, setShowHint] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<"all" | "easy" | "medium" | "hard" | "expert">("all");

  const completedCount = MISSIONS.filter((m) => completedMissions.includes(m.id)).length;
  const allCompleted = completedCount === MISSIONS.length;

  const filteredMissions = activeFilter === "all" ? MISSIONS : MISSIONS.filter((m) => m.difficulty === activeFilter);

  const difficultyFilters = [
    { id: "all", labelAr: "الكل", labelEn: "All" },
    { id: "easy", labelAr: "سهل", labelEn: "Easy" },
    { id: "medium", labelAr: "متوسط", labelEn: "Medium" },
    { id: "hard", labelAr: "صعب", labelEn: "Hard" },
    { id: "expert", labelAr: "خبير", labelEn: "Expert" },
  ] as const;

  return (
    <div className="max-w-4xl mx-auto px-4 py-4">
      <div className="mb-4">
        <h1 className="text-xl font-bold neon-text flex items-center gap-2 mb-1">
          🏆 {t("missions.title")}
        </h1>
        <p className="text-sm text-slate-400">{t("missions.subtitle")}</p>
      </div>

      {/* Missions progress */}
      <div className="glass-card p-3 mb-4">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] text-slate-400 font-semibold">
            {isAr ? "تقدم المهام" : "Missions Progress"}
          </span>
          <span className="text-[10px] text-lab-neon font-bold">
            {completedCount} / {MISSIONS.length}
          </span>
        </div>
        <div className="h-2 bg-lab-surface rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(completedCount / MISSIONS.length) * 100}%` }}
            transition={{ duration: 0.5 }}
            className="h-full bg-gradient-to-r from-lab-neon to-lab-neon2 rounded-full"
          />
        </div>
      </div>

      {/* All completed message */}
      {allCompleted && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card neon-border p-4 mb-4 text-center"
        >
          <div className="text-4xl mb-2">🎉🏆🎉</div>
          <p className="text-sm font-bold text-lab-neon">{t("missions.completedAll")}</p>
        </motion.div>
      )}

      {/* Difficulty filter */}
      <div className="flex gap-1.5 mb-4 overflow-x-auto pb-1">
        {difficultyFilters.map((f) => (
          <button
            key={f.id}
            onClick={() => setActiveFilter(f.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              activeFilter === f.id
                ? "bg-lab-neon text-lab-bg"
                : "bg-lab-surface border border-lab-border text-slate-400 hover:border-lab-neon/30"
            }`}
          >
            {isAr ? f.labelAr : f.labelEn}
          </button>
        ))}
      </div>

      {/* Missions list */}
      <div className="grid sm:grid-cols-2 gap-3 mb-6">
        {filteredMissions.map((mission, index) => {
          const isCompleted = completedMissions.includes(mission.id);
          const targetReaction = REACTION_MAP[mission.targetReactionId];
          const isDiscovered = targetReaction && discoveredReactionIds.includes(mission.targetReactionId);
          const hintVisible = showHint === mission.id;
          const diffColor = DIFFICULTY_COLORS[mission.difficulty];
          const diffLabel = isAr ? DIFFICULTY_LABELS_AR[mission.difficulty] : DIFFICULTY_LABELS_EN[mission.difficulty];

          return (
            <motion.div
              key={mission.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`glass-card p-4 relative overflow-hidden ${isCompleted ? "neon-border" : ""}`}
              style={{ borderLeft: `3px solid ${diffColor}` }}
            >
              {/* Header */}
              <div className="flex items-start gap-2 mb-2">
                <span className="text-2xl">
                  {isCompleted ? "🎯" : isDiscovered ? "⭐" : "🔒"}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className={`text-sm font-bold ${isCompleted ? "text-lab-neon" : "text-white"}`}>
                      {isAr ? mission.titleAr : mission.titleEn}
                    </h3>
                    <span
                      className="text-[9px] font-bold rounded-full px-1.5 py-0.5"
                      style={{ background: `${diffColor}25`, color: diffColor }}
                    >
                      {diffLabel}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed mt-0.5">
                    {isAr ? mission.descriptionAr : mission.descriptionEn}
                  </p>
                </div>
                {isCompleted && (
                  <span className="text-xl">✅</span>
                )}
              </div>

              {/* Reaction type */}
              {targetReaction && (
                <div className="mb-2">
                  <span
                    className="text-[9px] font-bold rounded-full px-2 py-0.5 inline-block"
                    style={{
                      background: `${CHEMISTRY_TYPE_COLORS[targetReaction.chemistryType]}20`,
                      color: CHEMISTRY_TYPE_COLORS[targetReaction.chemistryType],
                    }}
                  >
                    🏷️ {isAr ? CHEMISTRY_TYPE_LABELS_AR[targetReaction.chemistryType] : CHEMISTRY_TYPE_LABELS_EN[targetReaction.chemistryType]}
                  </span>
                </div>
              )}

              {/* Status + reward */}
              <div className="flex items-center gap-2 mb-2">
                <span
                  className={`text-[10px] font-bold rounded-full px-2 py-0.5 ${
                    isCompleted ? "bg-lab-safe/20 text-lab-safe" : "bg-lab-surface text-slate-400"
                  }`}
                >
                  {isCompleted ? t("missions.completed") : t("missions.inProgress")}
                </span>
                <span className="text-[10px] text-yellow-400 font-bold">
                  +{mission.xpReward} {t("missions.xp")}
                </span>
              </div>

              {/* Hint */}
              {!isCompleted && (
                <div className="border-t border-lab-border/50 pt-2">
                  <button
                    onClick={() => setShowHint(hintVisible ? null : mission.id)}
                    className="text-[10px] text-lab-neon2 font-semibold hover:underline"
                  >
                    {hintVisible ? "🙈" : "💡"} {t("missions.showHint")}
                  </button>
                  {hintVisible && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="text-xs text-slate-400 mt-1 italic"
                    >
                      {isAr ? mission.hintAr : mission.hintEn}
                    </motion.p>
                  )}
                </div>
              )}

              {/* Go to lab button */}
              {!isCompleted && (
                <Link
                  to="/lab"
                  className="btn-secondary w-full text-center text-xs mt-2 block py-1.5"
                >
                  🧪 {isAr ? "اذهب للمختبر" : "Go to Lab"}
                </Link>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Badges section */}
      <div className="mb-4">
        <h2 className="text-sm font-bold text-lab-neon mb-3 flex items-center gap-2">
          🏅 {t("badges.title")}
          <span className="text-[10px] text-slate-500 font-normal">
            ({earnedBadges.length}/{BADGES.length})
          </span>
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {BADGES.map((badge) => {
            const earned = earnedBadges.includes(badge.id);
            return (
              <motion.div
                key={badge.id}
                whileHover={earned ? { scale: 1.03 } : {}}
                className={`rounded-xl p-3 border text-center transition-all ${
                  earned
                    ? "bg-lab-card border-lab-neon/40 neon-border"
                    : "bg-lab-surface/30 border-lab-border/30 opacity-50"
                }`}
              >
                <div className={`text-2xl mb-1 ${earned ? "" : "grayscale"}`}>
                  {earned ? badge.emoji : "🔒"}
                </div>
                <div className="text-[10px] font-bold text-white">
                  {isAr ? badge.nameAr : badge.nameEn}
                </div>
                <div className="text-[9px] text-slate-400 leading-tight mt-0.5">
                  {isAr ? badge.descriptionAr : badge.descriptionEn}
                </div>
                <div className={`text-[8px] mt-1 font-bold ${earned ? "text-lab-safe" : "text-slate-500"}`}>
                  {earned ? t("badges.earned") : t("badges.locked")}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
