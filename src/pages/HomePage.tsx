import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { useGameStore, getLevelInfo } from "../store/gameStore";
import { BADGES } from "../data/missions";
import { REACTIONS } from "../data/reactions";
import { MATERIALS } from "../data/materials";
import { ELEMENTS } from "../data/periodicTable";

export default function HomePage() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";

  const xp = useGameStore((s) => s.xp);
  const earnedBadges = useGameStore((s) => s.earnedBadges);
  const discoveredReactionIds = useGameStore((s) => s.discoveredReactionIds);
  const totalExperiments = useGameStore((s) => s.totalExperiments);
  const levelInfo = getLevelInfo(xp);

  const stats = [
    { icon: "⚡", value: xp, label: t("home.xp"), color: "#00e5ff" },
    { icon: "🎯", value: levelInfo.level, label: t("home.level"), color: "#7c4dff" },
    { icon: "🔬", value: `${discoveredReactionIds.length}/${REACTIONS.length}`, label: t("home.discovered"), color: "#2ed573" },
    { icon: "🏆", value: `${earnedBadges.length}/${BADGES.length}`, label: t("home.badges"), color: "#ffa502" },
  ];

  const features = [
    { icon: "🧪", text: t("home.feature1"), sub: `${MATERIALS.length}+ ${isAr ? "مادة" : "materials"}` },
    { icon: "🔥", text: t("home.feature2"), sub: `${REACTIONS.length}+ ${isAr ? "تفاعل" : "reactions"}` },
    { icon: "📊", text: t("home.feature3"), sub: `${ELEMENTS.length} ${isAr ? "عنصر" : "elements"}` },
    { icon: "📓", text: t("home.feature4"), sub: isAr ? "سجل تلقائي" : "Auto log" },
    { icon: "🏆", text: t("home.feature5"), sub: `${BADGES.length} ${isAr ? "شارة" : "badges"}` },
    { icon: "🛡️", text: t("home.feature6"), sub: isAr ? "محاكاة آمنة" : "Safe sim" },
  ];

  const quickLinks = [
    { to: "/lab", icon: "🧪", labelAr: "المختبر", labelEn: "Lab", color: "#00e5ff" },
    { to: "/periodic", icon: "📊", labelAr: "الجدول الدوري", labelEn: "Periodic Table", color: "#7c4dff" },
    { to: "/missions", icon: "🏆", labelAr: "المهام", labelEn: "Missions", color: "#ffa502" },
    { to: "/stats", icon: "📈", labelAr: "الإحصائيات", labelEn: "Stats", color: "#2ed573" },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-6"
      >
        <motion.div
          animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="text-7xl mb-3 inline-block"
        >
          🧪
        </motion.div>
        <h1 className="text-2xl sm:text-3xl font-black neon-text mb-2">
          {t("home.welcome")}
        </h1>
        <p className="text-sm text-slate-400 max-w-lg mx-auto leading-relaxed">
          {t("home.intro")}
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-4 mb-4"
      >
        <div className="flex items-center justify-between mb-3">
          <div className="text-xs text-slate-400 font-bold">{t("home.stats")}</div>
          <Link to="/stats" className="text-[10px] text-lab-neon hover:underline">
            {isAr ? "تفاصيل ←" : "Details ←"}
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15 + i * 0.05 }}
              className="bg-lab-surface/50 rounded-xl p-3 border border-lab-border/50 text-center"
            >
              <div className="text-2xl mb-1">{stat.icon}</div>
              <div className="text-lg font-bold" style={{ color: stat.color }}>{stat.value}</div>
              <div className="text-[10px] text-slate-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>
        {/* Level title */}
        <div className="mt-3 text-center">
          <span className="text-xs text-slate-500">
            {isAr ? "المستوى الحالي:" : "Current level:"}{" "}
            <span className="font-bold text-lab-neon">
              {isAr ? levelInfo.titleAr : levelInfo.titleEn}
            </span>
          </span>
          {totalExperiments > 0 && (
            <span className="text-xs text-slate-500 mx-2">
              • {isAr ? "تجارب:" : "Experiments:"} <span className="text-lab-acid font-bold">{totalExperiments}</span>
            </span>
          )}
        </div>
      </motion.div>

      {/* Quick links */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4"
      >
        {quickLinks.map((link, i) => (
          <Link
            key={link.to}
            to={link.to}
            className="glass-card p-4 flex flex-col items-center gap-2 hover:scale-105 transition-transform group"
          >
            <div className="text-3xl group-hover:scale-110 transition-transform">{link.icon}</div>
            <div className="text-xs font-bold" style={{ color: link.color }}>
              {isAr ? link.labelAr : link.labelEn}
            </div>
          </Link>
        ))}
      </motion.div>

      {/* Features */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card p-4 mb-4"
      >
        <h2 className="text-sm font-bold text-lab-neon mb-3">{t("home.featuresTitle")}</h2>
        <div className="grid sm:grid-cols-2 gap-2">
          {features.map((f, i) => (
            <div key={i} className="flex items-center gap-3 bg-lab-surface/50 rounded-lg p-2.5 border border-lab-border/50">
              <span className="text-lg">{f.icon}</span>
              <div className="flex-1">
                <span className="text-xs text-slate-200">{f.text}</span>
                <div className="text-[10px] text-lab-neon font-bold">{f.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        className="text-center mb-4"
      >
        <Link to="/lab" className="btn-primary inline-flex items-center gap-2 text-base px-8 py-3 animate-glow-pulse">
          🔬 {t("home.startNow")}
        </Link>
      </motion.div>

      {/* Warning */}
      <div className="bg-lab-warning/10 border border-lab-warning/30 rounded-xl p-3 text-center">
        <p className="text-xs text-yellow-200/90 leading-relaxed">{t("home.warning")}</p>
      </div>
    </div>
  );
}
