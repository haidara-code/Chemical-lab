import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useGameStore, getLevelInfo, getLevelProgress, LEVELS } from "../store/gameStore";
import { REACTIONS, CHEMISTRY_TYPE_LABELS_AR, CHEMISTRY_TYPE_LABELS_EN, CHEMISTRY_TYPE_COLORS, type ChemistryType } from "../data/reactions";
import { BADGES } from "../data/missions";
import { MATERIAL_MAP } from "../data/materials";

export default function StatsPage() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";

  const xp = useGameStore((s) => s.xp);
  const earnedBadges = useGameStore((s) => s.earnedBadges);
  const discoveredReactionIds = useGameStore((s) => s.discoveredReactionIds);
  const notebook = useGameStore((s) => s.notebook);
  const totalExperiments = useGameStore((s) => s.totalExperiments);
  const quizCorrectCount = useGameStore((s) => s.quizCorrectCount);
  const completedMissions = useGameStore((s) => s.completedMissions);

  const levelInfo = getLevelInfo(xp);
  const progress = getLevelProgress(xp);

  // Reaction type distribution
  const discoveredReactions = REACTIONS.filter((r) => discoveredReactionIds.includes(r.id));
  const typeDistribution = discoveredReactions.reduce((acc, r) => {
    acc[r.chemistryType] = (acc[r.chemistryType] || 0) + 1;
    return acc;
  }, {} as Record<ChemistryType, number>);

  const typeEntries = Object.entries(typeDistribution).sort((a, b) => b[1] - a[1]);
  const maxTypeCount = Math.max(...Object.values(typeDistribution), 1);

  // Most used materials
  const materialUsage = notebook.reduce((acc, entry) => {
    const reaction = REACTIONS.find((r) => r.id === entry.reactionId);
    if (reaction) {
      reaction.reactants.forEach((rid) => {
        acc[rid] = (acc[rid] || 0) + 1;
      });
    }
    return acc;
  }, {} as Record<string, number>);

  const topMaterials = Object.entries(materialUsage)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);
  const maxMaterialUsage = Math.max(...Object.values(materialUsage), 1);

  const stats = [
    { icon: "⚡", value: xp, label: t("home.xp"), color: "#00e5ff" },
    { icon: "🎯", value: levelInfo.level, label: t("home.level"), color: "#7c4dff" },
    { icon: "🔬", value: `${discoveredReactionIds.length}/${REACTIONS.length}`, label: t("home.discovered"), color: "#2ed573" },
    { icon: "🏆", value: `${earnedBadges.length}/${BADGES.length}`, label: t("home.badges"), color: "#ffa502" },
    { icon: "⚗️", value: totalExperiments, label: isAr ? "تجارب" : "Experiments", color: "#a3e635" },
    { icon: "🧠", value: quizCorrectCount, label: isAr ? "إجابات صحيحة" : "Correct Answers", color: "#fb7185" },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-4">
      <h1 className="text-xl font-bold neon-text flex items-center gap-2 mb-4">
        📈 {isAr ? "الإحصائيات" : "Statistics"}
      </h1>

      {/* Overview stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-4 mb-4"
      >
        <div className="grid grid-cols-3 gap-3">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="bg-lab-surface/50 rounded-xl p-3 border border-lab-border/50 text-center"
            >
              <div className="text-xl mb-1">{stat.icon}</div>
              <div className="text-lg font-bold" style={{ color: stat.color }}>{stat.value}</div>
              <div className="text-[9px] text-slate-400 leading-tight">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Level progress */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-4 mb-4"
      >
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-sm font-bold text-lab-neon">{isAr ? "تقدم المستوى" : "Level Progress"}</h2>
          <span className="text-xs font-bold text-lab-neon">
            {isAr ? levelInfo.titleAr : levelInfo.titleEn} (Lv.{levelInfo.level})
          </span>
        </div>
        <div className="h-3 bg-lab-surface rounded-full overflow-hidden mb-2">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.8 }}
            className="h-full bg-gradient-to-r from-lab-neon to-lab-neon2 rounded-full"
          />
        </div>
        <div className="flex justify-between text-[10px] text-slate-500">
          <span>{xp} XP</span>
          <span>{levelInfo.maxXp === 99999 ? "MAX" : `${levelInfo.maxXp} XP`}</span>
        </div>

        {/* All levels ladder */}
        <div className="flex items-center gap-1 mt-3">
          {LEVELS.map((lvl) => {
            const reached = xp >= lvl.minXp;
            const isCurrent = lvl.level === levelInfo.level;
            return (
              <div
                key={lvl.level}
                className={`flex-1 h-2 rounded-full transition-all ${
                  reached ? "bg-lab-neon" : "bg-lab-surface"
                } ${isCurrent ? "ring-2 ring-lab-neon ring-offset-1 ring-offset-lab-bg" : ""}`}
                title={isAr ? lvl.titleAr : lvl.titleEn}
              />
            );
          })}
        </div>
      </motion.div>

      {/* Reaction type distribution */}
      {typeEntries.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-4 mb-4"
        >
          <h2 className="text-sm font-bold text-lab-neon mb-3">{isAr ? "توزيع أنواع التفاعلات" : "Reaction Type Distribution"}</h2>
          <div className="flex flex-col gap-2">
            {typeEntries.map(([type, count]) => {
              const chemistryType = type as ChemistryType;
              const label = isAr ? CHEMISTRY_TYPE_LABELS_AR[chemistryType] : CHEMISTRY_TYPE_LABELS_EN[chemistryType];
              const color = CHEMISTRY_TYPE_COLORS[chemistryType];
              const pct = (count / maxTypeCount) * 100;
              return (
                <div key={type} className="flex items-center gap-2">
                  <span className="text-[10px] text-slate-400 w-32 truncate">{label}</span>
                  <div className="flex-1 h-5 bg-lab-surface rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.5 }}
                      className="h-full rounded-full flex items-center justify-end pr-2"
                      style={{ background: color }}
                    >
                      <span className="text-[9px] font-bold text-lab-bg">{count}</span>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Most used materials */}
      {topMaterials.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-4 mb-4"
        >
          <h2 className="text-sm font-bold text-lab-neon mb-3">{isAr ? "أكثر المواد استخدامًا" : "Most Used Materials"}</h2>
          <div className="flex flex-col gap-2">
            {topMaterials.map(([mid, count]) => {
              const m = MATERIAL_MAP[mid];
              if (!m) return null;
              const pct = (count / maxMaterialUsage) * 100;
              return (
                <div key={mid} className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full" style={{ background: m.color }} />
                  <span className="text-[10px] text-slate-300 w-28 truncate">{isAr ? m.nameAr : m.nameEn}</span>
                  <div className="flex-1 h-4 bg-lab-surface rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.5 }}
                      className="h-full rounded-full"
                      style={{ background: m.color }}
                    />
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono w-6 text-right">{count}</span>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Badges progress */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card p-4 mb-4"
      >
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold text-lab-neon">🏅 {t("badges.title")}</h2>
          <Link to="/missions" className="text-[10px] text-lab-neon hover:underline">
            {isAr ? "عرض الكل ←" : "View all ←"}
          </Link>
        </div>
        <div className="grid grid-cols-5 sm:grid-cols-7 gap-2">
          {BADGES.map((badge) => {
            const earned = earnedBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`rounded-lg p-2 border text-center ${
                  earned ? "bg-lab-card border-lab-neon/30" : "bg-lab-surface/30 border-lab-border/30 opacity-40"
                }`}
                title={isAr ? badge.nameAr : badge.nameEn}
              >
                <div className={`text-lg ${earned ? "" : "grayscale"}`}>{earned ? badge.emoji : "🔒"}</div>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Missions progress */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-card p-4"
      >
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-sm font-bold text-lab-neon">🎯 {t("missions.title")}</h2>
          <Link to="/missions" className="text-[10px] text-lab-neon hover:underline">
            {isAr ? "عرض الكل ←" : "View all ←"}
          </Link>
        </div>
        <div className="text-xs text-slate-400">
          {completedMissions.length} / 15 {isAr ? "مهمة مكتملة" : "missions completed"}
        </div>
        <div className="h-2 bg-lab-surface rounded-full overflow-hidden mt-2">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(completedMissions.length / 15) * 100}%` }}
            className="h-full bg-gradient-to-r from-lab-neon to-lab-neon2 rounded-full"
          />
        </div>
      </motion.div>
    </div>
  );
}
