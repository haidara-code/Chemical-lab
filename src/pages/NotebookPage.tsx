import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { useGameStore } from "../store/gameStore";
import { MATERIAL_MAP } from "../data/materials";
import { REACTIONS, CHEMISTRY_TYPE_LABELS_AR, CHEMISTRY_TYPE_LABELS_EN, CHEMISTRY_TYPE_COLORS } from "../data/reactions";

export default function NotebookPage() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";

  const notebook = useGameStore((s) => s.notebook);
  const discoveredReactionIds = useGameStore((s) => s.discoveredReactionIds);
  const clearNotebook = useGameStore((s) => s.clearNotebook);
  const [filter, setFilter] = useState<string>("all");

  const uniqueReactions = REACTIONS.filter((r) => discoveredReactionIds.includes(r.id));

  // Get all chemistry types for filter
  const discoveredTypes = Array.from(new Set(uniqueReactions.map((r) => r.chemistryType)));

  const filteredReactions = filter === "all" ? uniqueReactions : uniqueReactions.filter((r) => r.chemistryType === filter);

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return isAr
      ? date.toLocaleDateString("ar", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })
      : date.toLocaleDateString("en", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-4">
      <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
        <div>
          <h1 className="text-xl font-bold neon-text flex items-center gap-2">
            📓 {t("notebook.title")}
          </h1>
          <p className="text-sm text-slate-400">{t("notebook.subtitle")}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 bg-lab-card rounded-lg px-3 py-1.5 border border-lab-border">
            {discoveredReactionIds.length} {t("notebook.count")}
          </span>
          {notebook.length > 0 && (
            <button onClick={clearNotebook} className="btn-danger text-xs px-3 py-1.5">
              🗑️ {t("notebook.clear")}
            </button>
          )}
        </div>
      </div>

      {/* Progress bar */}
      <div className="glass-card p-3 mb-4">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] text-slate-400 font-semibold">
            {isAr ? "تقدم الاكتشاف" : "Discovery Progress"}
          </span>
          <span className="text-[10px] text-lab-neon font-bold">
            {discoveredReactionIds.length} / {REACTIONS.length}
          </span>
        </div>
        <div className="h-2 bg-lab-surface rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(discoveredReactionIds.length / REACTIONS.length) * 100}%` }}
            transition={{ duration: 0.5 }}
            className="h-full bg-gradient-to-r from-lab-neon to-lab-neon2 rounded-full"
          />
        </div>
      </div>

      {/* Filter by type */}
      {discoveredTypes.length > 0 && (
        <div className="flex gap-1.5 mb-4 overflow-x-auto pb-1">
          <button
            onClick={() => setFilter("all")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              filter === "all" ? "bg-lab-neon text-lab-bg" : "bg-lab-surface border border-lab-border text-slate-400"
            }`}
          >
            {t("lab.all")}
          </button>
          {discoveredTypes.map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                filter === type ? "text-lab-bg" : "bg-lab-surface border border-lab-border text-slate-400"
              }`}
              style={filter === type ? { background: CHEMISTRY_TYPE_COLORS[type] } : {}}
            >
              {isAr ? CHEMISTRY_TYPE_LABELS_AR[type] : CHEMISTRY_TYPE_LABELS_EN[type]}
            </button>
          ))}
        </div>
      )}

      {/* Empty state */}
      {uniqueReactions.length === 0 ? (
        <div className="glass-card p-8 flex flex-col items-center text-center">
          <div className="text-5xl mb-3 opacity-50">📓</div>
          <p className="text-sm text-slate-400 max-w-xs">{t("notebook.empty")}</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filteredReactions.map((reaction, index) => {
            const entry = notebook.find((n) => n.reactionId === reaction.id);
            const typeColor = CHEMISTRY_TYPE_COLORS[reaction.chemistryType];
            return (
              <motion.div
                key={reaction.id}
                initial={{ opacity: 0, x: isAr ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="glass-card p-4"
                style={{ borderLeft: `3px solid ${typeColor}` }}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-2 gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    {reaction.result.type === "dangerous" ? "💥" : reaction.result.type === "success" ? "✅" : "🤔"}
                    <span className="text-sm font-bold text-white">
                      {isAr ? reaction.productNamesAr : reaction.productNamesEn}
                    </span>
                    <span
                      className="text-[9px] font-bold rounded-full px-2 py-0.5"
                      style={{ background: `${typeColor}20`, color: typeColor }}
                    >
                      {isAr ? CHEMISTRY_TYPE_LABELS_AR[reaction.chemistryType] : CHEMISTRY_TYPE_LABELS_EN[reaction.chemistryType]}
                    </span>
                  </div>
                  {entry && (
                    <span className="text-[10px] text-slate-500 font-mono whitespace-nowrap">
                      {formatDate(entry.timestamp)}
                    </span>
                  )}
                </div>

                {/* Equation */}
                <div className="bg-lab-bg/60 rounded-lg p-2 mb-2 border border-lab-neon/20 font-mono text-center">
                  <div className="text-xs text-lab-acid font-mono break-words" style={{ color: "#a3e635" }}>
                    ⚖️ {reaction.equation}
                  </div>
                </div>

                {/* Reactants → Products */}
                <div className="flex items-center gap-1.5 flex-wrap bg-lab-surface/50 rounded-lg p-2 mb-2 border border-lab-border/50">
                  <span className="text-[10px] text-slate-500">{t("notebook.materials")}:</span>
                  {reaction.reactants.map((rid) => {
                    const m = MATERIAL_MAP[rid];
                    if (!m) return null;
                    return (
                      <span key={rid} className="flex items-center gap-1 text-[10px] bg-lab-card rounded px-1.5 py-0.5">
                        <span className="w-2 h-2 rounded-full" style={{ background: m.color }} />
                        {m.formula}
                      </span>
                    );
                  })}
                  {reaction.catalyst && (
                    <span className="text-[10px] bg-purple-500/20 text-purple-300 rounded px-1.5 py-0.5 font-bold">
                      ⚗️ {MATERIAL_MAP[reaction.catalyst]?.formula}
                    </span>
                  )}
                  <span className="text-lab-neon font-bold">→</span>
                  <span className="text-[10px] text-slate-300 font-semibold">
                    {isAr ? reaction.productNamesAr : reaction.productNamesEn}
                  </span>
                </div>

                {/* Explanation */}
                <div className="bg-lab-surface/30 rounded-lg p-2.5 border border-lab-border/30">
                  <div className="text-[10px] text-lab-neon font-bold mb-0.5">📖 {t("notebook.explanation")}</div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {isAr ? reaction.explanationAr : reaction.explanationEn}
                  </p>
                </div>

                {/* XP + intensity */}
                <div className="flex items-center justify-between mt-2">
                  <span className="text-[10px] text-slate-500">
                    {t("notebook.xp")}: <span className="text-lab-neon font-bold">+{reaction.xp}</span>
                  </span>
                  {reaction.result.intensity > 0 && (
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] text-slate-500">{isAr ? "الشدة" : "Intensity"}</span>
                      <div className="w-16 h-1.5 bg-lab-surface rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${reaction.result.intensity}%`,
                            background: reaction.result.intensity > 70 ? "#ff4757" : reaction.result.intensity > 40 ? "#ffa502" : "#2ed573",
                          }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
