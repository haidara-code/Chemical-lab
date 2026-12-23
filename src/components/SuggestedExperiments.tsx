import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { REACTIONS } from "../data/reactions";
import { MATERIAL_MAP } from "../data/materials";
import { useLabStore } from "../store/labStore";

// تجارب مقترحة مختارة للمبتدئين
const SUGGESTED = [
  "vinegar_baking",
  "sodium_water",
  "neutralization",
  "cuso4_naoh",
  "lead_iodide",
  "dry_ice_water",
  "acid_bicarbonate",
  "mg_burn",
].map((id) => REACTIONS.find((r) => r.id === id)).filter(Boolean);

export default function SuggestedExperiments() {
  const { i18n } = useTranslation();
  const isAr = i18n.language === "ar";
  const [expanded, setExpanded] = useState<string | null>(null);

  const addToBeaker = useLabStore((s) => s.addToBeaker);
  const clearBeaker = useLabStore((s) => s.clearBeaker);
  const setTemperature = useLabStore((s) => s.setTemperature);
  const setCatalyst = useLabStore((s) => s.setCatalyst);

  const loadExperiment = (reaction: typeof SUGGESTED[0]) => {
    clearBeaker();
    // أضف المتفاعلات
    reaction!.reactants.forEach((rid) => addToBeaker(rid));
    // اضبط الحرارة إذا لزم
    if (reaction!.minTemp) {
      setTemperature(reaction!.minTemp);
    } else {
      setTemperature(25);
    }
    // اضبط المحفّز إذا لزم
    if (reaction!.catalyst) {
      setCatalyst(reaction!.catalyst);
    }
  };

  return (
    <div className="glass-card p-3 rounded-2xl">
      <h3 className="text-sm font-bold text-lab-neon2 flex items-center gap-1.5 mb-2">
        <span>💡</span> {isAr ? "تجارب مقترحة" : "Suggested Experiments"}
      </h3>
      <p className="text-[10px] text-slate-500 mb-2">
        {isAr ? "اضغط على تجربة لتجهيزها في الكأس تلقائيًا" : "Click an experiment to auto-load it into the beaker"}
      </p>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {SUGGESTED.map((reaction, i) => {
          if (!reaction) return null;
          const isExpanded = expanded === reaction.id;
          const isDanger = reaction.result.type === "dangerous";
          return (
            <motion.div
              key={reaction.id}
              whileHover={{ y: -2 }}
              className="flex-shrink-0 w-44"
            >
              <button
                onClick={() => {
                  setExpanded(isExpanded ? null : reaction.id);
                }}
                className={`w-full text-start rounded-xl p-2.5 border transition-all ${
                  isDanger
                    ? "bg-lab-danger/10 border-lab-danger/30 hover:border-lab-danger/50"
                    : "bg-lab-surface border-lab-border hover:border-lab-neon2/40"
                }`}
              >
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="text-lg">
                    {isDanger ? "💥" : reaction.result.effects.includes("bubbles") ? "🫧" : reaction.result.effects.includes("flame") ? "🔥" : reaction.result.effects.includes("precipitate") ? "🔵" : "✨"}
                  </span>
                  <span className="text-[11px] font-bold text-slate-100 leading-tight">
                    {isAr ? reaction.productNamesAr : reaction.productNamesEn}
                  </span>
                </div>
                <div className="flex items-center gap-1 flex-wrap">
                  {reaction.reactants.map((rid) => {
                    const m = MATERIAL_MAP[rid];
                    if (!m) return null;
                    return (
                      <span key={rid} className="flex items-center gap-0.5 text-[8px] bg-lab-bg/40 rounded px-1 py-0.5">
                        <span className="w-1.5 h-1.5 rounded-full" style={{ background: m.color }} />
                        {m.formula}
                      </span>
                    );
                  })}
                  {reaction.minTemp && (
                    <span className="text-[8px] bg-orange-500/20 text-orange-300 rounded px-1 py-0.5">🌡️ {reaction.minTemp}°</span>
                  )}
                  {reaction.catalyst && (
                    <span className="text-[8px] bg-purple-500/20 text-purple-300 rounded px-1 py-0.5">⚗️</span>
                  )}
                </div>
              </button>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <button
                      onClick={() => loadExperiment(reaction)}
                      className="btn-primary w-full text-[10px] py-1.5 mt-1.5"
                    >
                      ⚗️ {isAr ? "جهّز في الكأس" : "Load into Beaker"}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
