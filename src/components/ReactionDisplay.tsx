import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { useLabStore } from "../store/labStore";
import { useGameStore } from "../store/gameStore";
import { MATERIAL_MAP } from "../data/materials";
import { MISSIONS } from "../data/missions";
import {
  CHEMISTRY_TYPE_LABELS_AR,
  CHEMISTRY_TYPE_LABELS_EN,
  CHEMISTRY_TYPE_COLORS,
} from "../data/reactions";
import QuizModal from "./QuizModal";

export default function ReactionDisplay() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";

  const lastReport = useLabStore((s) => s.lastReport);
  const lastReaction = useLabStore((s) => s.lastReaction);
  const reactionAnimating = useLabStore((s) => s.reactionAnimating);
  const clearBeaker = useLabStore((s) => s.clearBeaker);

  const addReactionToNotebook = useGameStore((s) => s.addReactionToNotebook);
  const addXp = useGameStore((s) => s.addXp);
  const completeMission = useGameStore((s) => s.completeMission);
  const incrementSafetyRead = useGameStore((s) => s.incrementSafetyRead);
  const earnBadge = useGameStore((s) => s.earnBadge);
  const xp = useGameStore((s) => s.xp);

  const [showQuiz, setShowQuiz] = useState(false);
  const [recorded, setRecorded] = useState(false);

  const handleRecord = () => {
    if (!lastReaction || recorded) return;
    addReactionToNotebook(lastReaction);
    addXp(lastReaction.xp);
    setRecorded(true);

    // Check missions
    const matchingMission = MISSIONS.find((m) => m.targetReactionId === lastReaction.id);
    if (matchingMission && !useGameStore.getState().completedMissions.includes(matchingMission.id)) {
      completeMission(matchingMission.id);
      addXp(matchingMission.xpReward);
    }

    // Safety warning read
    if (lastReaction.safetyNoteAr) {
      incrementSafetyRead();
    }

    // Color master badge for colorful reactions
    if (lastReaction.result.effects.includes("color_change") || lastReaction.result.effects.includes("precipitate")) {
      earnBadge("color_master");
    }

    // Catalyst badge
    if (lastReaction.chemistryType === "catalytic") {
      earnBadge("catalyst_master");
    }

    // Gas detective
    if (lastReaction.tags?.includes("test")) {
      earnBadge("gas_detective");
    }
  };

  const handleClear = () => {
    clearBeaker();
    setRecorded(false);
  };

  if (!lastReport) {
    return (
      <div className="glass-card p-4 flex flex-col items-center justify-center min-h-[200px] text-center">
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-5xl mb-3 opacity-40"
        >
          ⚗️
        </motion.div>
        <p className="text-sm text-slate-400">{t("lab.addMaterial")}</p>
        <p className="text-[10px] text-slate-600 mt-1">{isAr ? "أضف موادًا واضغط تشغيل" : "Add materials and press Run"}</p>
      </div>
    );
  }

  const reaction = lastReport.reaction;
  const type = reaction?.result.type || "none";

  const renderEquation = (eq: string) => (
    <div className="bg-lab-bg/60 rounded-lg p-2.5 border border-lab-neon/20 font-mono text-center">
      <div className="text-[10px] text-lab-neon font-bold mb-1">⚖️ {isAr ? "المعادلة الموزونة" : "Balanced Equation"}</div>
      <div className="text-sm text-lab-acid font-mono break-words" style={{ color: "#a3e635" }}>
        {eq}
      </div>
    </div>
  );

  const renderReactionType = () => {
    if (!reaction) return null;
    const typeLabel = isAr ? CHEMISTRY_TYPE_LABELS_AR[reaction.chemistryType] : CHEMISTRY_TYPE_LABELS_EN[reaction.chemistryType];
    const typeColor = CHEMISTRY_TYPE_COLORS[reaction.chemistryType];
    return (
      <div
        className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold"
        style={{ background: `${typeColor}20`, color: typeColor, border: `1px solid ${typeColor}40` }}
      >
        🏷️ {typeLabel}
      </div>
    );
  };

  return (
    <div className="glass-card p-4 flex flex-col gap-3">
      <AnimatePresence mode="wait">
        {reactionAnimating ? (
          <motion.div
            key="animating"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center gap-3 py-8"
          >
            <motion.div
              animate={{ rotate: 360, scale: [1, 1.1, 1] }}
              transition={{ rotate: { duration: 1.2, repeat: Infinity, ease: "linear" }, scale: { duration: 0.8, repeat: Infinity } }}
              className="text-5xl"
            >
              ⚗️
            </motion.div>
            <motion.div
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="flex gap-1"
            >
              <span className="w-2 h-2 rounded-full bg-lab-neon" />
              <span className="w-2 h-2 rounded-full bg-lab-neon" style={{ animationDelay: "0.2s" }} />
              <span className="w-2 h-2 rounded-full bg-lab-neon" style={{ animationDelay: "0.4s" }} />
            </motion.div>
            <span className="text-xs text-lab-neon font-bold">{isAr ? "جارٍ التفاعل..." : "Reacting..."}</span>
          </motion.div>
        ) : type === "success" && reaction ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-2.5"
          >
            {/* Result header */}
            <div className="flex items-center gap-2 bg-lab-safe/10 border border-lab-safe/30 rounded-lg px-3 py-2">
              <span className="text-xl">✅</span>
              <div className="flex-1">
                <div className="text-xs font-bold text-lab-safe">{t("lab.reactionResult")}</div>
                <div className="text-sm text-white font-semibold">
                  {isAr ? reaction.productNamesAr : reaction.productNamesEn}
                </div>
              </div>
              {!recorded && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.3, 1] }}
                  className="text-xs font-bold text-lab-neon bg-lab-neon/10 rounded-full px-2 py-0.5"
                >
                  +{reaction.xp} XP
                </motion.span>
              )}
            </div>

            {/* Reaction type badge */}
            <div className="flex items-center gap-2 flex-wrap">
              {renderReactionType()}
              {reaction.tags?.includes("beautiful") && (
                <span className="text-[10px] bg-pink-500/20 text-pink-300 rounded-full px-2 py-0.5 font-bold border border-pink-500/30">
                  ✨ {isAr ? "جميل" : "Beautiful"}
                </span>
              )}
              {reaction.tags?.includes("dangerous") && (
                <span className="text-[10px] bg-red-500/20 text-red-300 rounded-full px-2 py-0.5 font-bold border border-red-500/30">
                  ⚠️ {isAr ? "خطر" : "Dangerous"}
                </span>
              )}
            </div>

            {/* Equation */}
            {renderEquation(reaction.equation)}

            {/* Reactants → Products visualization */}
            <div className="flex items-center gap-2 flex-wrap bg-lab-surface/50 rounded-lg p-2 border border-lab-border/50">
              <span className="text-[10px] text-slate-500">{isAr ? "المتفاعلات:" : "Reactants:"}</span>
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
            <div className="bg-lab-surface/50 rounded-lg p-2.5 border border-lab-border/50">
              <div className="text-[10px] text-lab-neon font-bold mb-1">📖 {t("lab.explanation")}</div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {isAr ? reaction.explanationAr : reaction.explanationEn}
              </p>
            </div>

            {/* Safety note */}
            {reaction.safetyNoteAr && (
              <div className="bg-lab-warning/10 border border-lab-warning/30 rounded-lg p-2.5">
                <div className="text-[10px] text-lab-warning font-bold mb-0.5">🛡️ {t("lab.safetyNote")}</div>
                <p className="text-xs text-yellow-200/90 leading-relaxed">
                  {isAr ? reaction.safetyNoteAr : reaction.safetyNoteEn}
                </p>
              </div>
            )}

            {/* Actions */}
            {!recorded ? (
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleRecord}
                className="btn-primary text-sm"
              >
                ✓ {isAr ? "تسجيل في الدفتر" : "Record to Notebook"}
              </motion.button>
            ) : (
              <div className="flex gap-2">
                <button onClick={() => setShowQuiz(true)} className="btn-secondary text-sm flex-1">
                  🧠 {t("lab.takeQuiz")}
                </button>
                <button onClick={handleClear} className="btn-primary text-sm flex-1">
                  🔄 {t("lab.runAgain")}
                </button>
              </div>
            )}
          </motion.div>
        ) : type === "dangerous" && reaction ? (
          <motion.div
            key="dangerous"
            initial={{ opacity: 0, x: isAr ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-2.5"
          >
            <div className="flex items-center gap-2 bg-lab-danger/15 border border-lab-danger/40 rounded-lg px-3 py-2 animate-shake">
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="text-xl"
              >
                💥
              </motion.span>
              <div className="flex-1">
                <div className="text-xs font-bold text-red-400">{t("lab.danger")}!</div>
                <div className="text-sm text-white font-semibold">
                  {isAr ? reaction.productNamesAr : reaction.productNamesEn}
                </div>
              </div>
              {!recorded && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.3, 1] }}
                  className="text-xs font-bold text-yellow-400 bg-yellow-400/10 rounded-full px-2 py-0.5"
                >
                  +{reaction.xp} XP
                </motion.span>
              )}
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {renderReactionType()}
              <span className="text-[10px] bg-red-500/20 text-red-300 rounded-full px-2 py-0.5 font-bold border border-red-500/30">
                ⚠️ {isAr ? "خطر" : "Dangerous"}
              </span>
            </div>

            {renderEquation(reaction.equation)}

            <div className="bg-lab-surface/50 rounded-lg p-2.5 border border-lab-border/50">
              <div className="text-[10px] text-lab-neon font-bold mb-1">📖 {t("lab.explanation")}</div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {isAr ? reaction.explanationAr : reaction.explanationEn}
              </p>
            </div>

            {reaction.safetyNoteAr && (
              <div className="bg-lab-danger/10 border border-lab-danger/30 rounded-lg p-2.5">
                <div className="text-[10px] text-red-400 font-bold mb-0.5">⚠️ {t("lab.safetyNote")}</div>
                <p className="text-xs text-red-200/90 leading-relaxed">
                  {isAr ? reaction.safetyNoteAr : reaction.safetyNoteEn}
                </p>
              </div>
            )}

            {!recorded ? (
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleRecord}
                className="btn-primary text-sm"
              >
                ✓ {isAr ? "تسجيل في الدفتر" : "Record to Notebook"}
              </motion.button>
            ) : (
              <div className="flex gap-2">
                <button onClick={() => setShowQuiz(true)} className="btn-secondary text-sm flex-1">
                  🧠 {t("lab.takeQuiz")}
                </button>
                <button onClick={handleClear} className="btn-primary text-sm flex-1">
                  🔄 {t("lab.runAgain")}
                </button>
              </div>
            )}
          </motion.div>
        ) : lastReport.needsHeat ? (
          <motion.div
            key="heat"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-2"
          >
            <div className="flex items-center gap-2 bg-lab-warning/10 border border-lab-warning/30 rounded-lg px-3 py-2">
              <motion.span
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="text-xl"
              >
                🌡️
              </motion.span>
              <div className="flex-1">
                <div className="text-xs font-bold text-lab-warning">{t("lab.needsHeat")}</div>
                <div className="text-sm text-white">
                  {isAr
                    ? `سخّن حتى ${lastReport.needsHeat.required}°م — الحالي: ${lastReport.needsHeat.current}°م`
                    : `Heat to ${lastReport.needsHeat.required}°C — current: ${lastReport.needsHeat.current}°C`}
                </div>
              </div>
            </div>
            <div className="bg-lab-surface/50 rounded-lg p-2 border border-lab-border/50">
              <div className="h-2 bg-lab-bg rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-yellow-500 to-red-500 rounded-full transition-all"
                  style={{ width: `${Math.min(100, (lastReport.needsHeat.current / lastReport.needsHeat.required) * 100)}%` }}
                />
              </div>
              <div className="flex justify-between text-[9px] text-slate-500 mt-1">
                <span>{lastReport.needsHeat.current}°C</span>
                <span>{lastReport.needsHeat.required}°C</span>
              </div>
            </div>
            <p className="text-xs text-slate-400">{isAr ? lastReport.messageAr : lastReport.messageEn}</p>
          </motion.div>
        ) : lastReport.needsCatalyst ? (
          <motion.div
            key="catalyst"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-2"
          >
            <div className="flex items-center gap-2 bg-purple-500/10 border border-purple-500/30 rounded-lg px-3 py-2">
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="text-xl"
              >
                ⚗️
              </motion.span>
              <div className="flex-1">
                <div className="text-xs font-bold text-purple-300">{isAr ? "يحتاج محفّزًا!" : "Needs a Catalyst!"}</div>
                <div className="text-sm text-white">
                  {isAr ? lastReport.messageAr : lastReport.messageEn}
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="none"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-2"
          >
            <div className="flex items-center gap-2 bg-lab-surface border border-lab-border rounded-lg px-3 py-2">
              <motion.span
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-xl"
              >
                🤔
              </motion.span>
              <div className="flex-1">
                <div className="text-xs font-bold text-slate-400">{t("lab.noReaction")}</div>
                <div className="text-sm text-slate-300">{isAr ? lastReport.messageAr : lastReport.messageEn}</div>
              </div>
            </div>
            <div className="bg-lab-surface/30 rounded-lg p-2 border border-lab-border/30 text-center">
              <p className="text-[10px] text-slate-500">
                💡 {isAr ? "جرّب: أضف حمضًا، أو سخّن، أو غيّر المواد" : "Try: add an acid, heat up, or change materials"}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* XP display */}
      {recorded && reaction && (
        <div className="text-center text-[10px] text-slate-500 border-t border-lab-border/30 pt-2">
          {t("home.xp")}: <span className="text-lab-neon font-bold">{xp}</span>
        </div>
      )}

      {/* Quiz Modal */}
      <AnimatePresence>
        {showQuiz && lastReaction && (
          <QuizModal reactionId={lastReaction.id} onClose={() => setShowQuiz(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
