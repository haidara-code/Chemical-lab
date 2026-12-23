import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { useLabStore } from "../store/labStore";
import { useGameStore } from "../store/gameStore";
import { MATERIAL_MAP } from "../data/materials";
import Beaker from "../components/Beaker";
import MaterialShelf from "../components/MaterialShelf";
import ControlPanel from "../components/ControlPanel";
import ReactionDisplay from "../components/ReactionDisplay";
import SafetyIndicator from "../components/SafetyIndicator";
import SuggestedExperiments from "../components/SuggestedExperiments";

type Tab = "materials" | "controls" | "result";

export default function LabPage() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";

  const beaker = useLabStore((s) => s.beaker);
  const temperature = useLabStore((s) => s.temperature);
  const lastReaction = useLabStore((s) => s.lastReaction);
  const reactionAnimating = useLabStore((s) => s.reactionAnimating);
  const isStirring = useLabStore((s) => s.isStirring);
  const catalyst = useLabStore((s) => s.catalyst);
  const lastReport = useLabStore((s) => s.lastReport);
  const runReaction = useLabStore((s) => s.runReaction);
  const incrementExperiments = useGameStore((s) => s.incrementExperiments);

  const [activeTab, setActiveTab] = useState<Tab>("materials");

  // انتقل لتبويب النتيجة عند ظهور تفاعل
  const hasResult = lastReport !== null;

  // Compute beaker visual properties
  const { liquidColor, fillLevel, effects, intensity, precipitateColor, shake } = useMemo(() => {
    if (beaker.length === 0) {
      return {
        liquidColor: "#1a2234",
        fillLevel: 0,
        effects: [] as any[],
        intensity: 0,
        precipitateColor: undefined,
        shake: false,
      };
    }

    const colors = beaker.map((b) => MATERIAL_MAP[b.materialId]?.color || "#38bdf8");
    const avgR = Math.round(colors.reduce((sum, c) => sum + parseInt(c.slice(1, 3), 16), 0) / colors.length);
    const avgG = Math.round(colors.reduce((sum, c) => sum + parseInt(c.slice(3, 5), 16), 0) / colors.length);
    const avgB = Math.round(colors.reduce((sum, c) => sum + parseInt(c.slice(5, 7), 16), 0) / colors.length);
    let mixedColor = `#${avgR.toString(16).padStart(2, "0")}${avgG.toString(16).padStart(2, "0")}${avgB.toString(16).padStart(2, "0")}`;

    const totalQty = beaker.reduce((sum, b) => sum + b.quantity, 0);
    const fill = Math.min(100, totalQty * 15);

    let resultEffects: any[] = [];
    let resultIntensity = 20;
    let resultColor = mixedColor;
    let resultPrecipitate: string | undefined;
    let resultShake = false;

    if (lastReaction && reactionAnimating) {
      resultEffects = lastReaction.result.effects;
      resultIntensity = lastReaction.result.intensity;
      if (lastReaction.result.productColor) resultColor = lastReaction.result.productColor;
      resultPrecipitate = lastReaction.result.precipitateColor;
      if (lastReaction.result.effects.includes("explosion")) resultShake = true;
    } else if (lastReaction && !reactionAnimating) {
      if (lastReaction.result.productColor) resultColor = lastReaction.result.productColor;
      if (lastReaction.result.precipitateColor) resultPrecipitate = lastReaction.result.precipitateColor;
      resultEffects = [];
      resultIntensity = 10;
    }

    if (isStirring) {
      resultIntensity += 10;
    }

    return {
      liquidColor: resultColor,
      fillLevel: fill,
      effects: resultEffects,
      intensity: resultIntensity,
      precipitateColor: resultPrecipitate,
      shake: resultShake,
    };
  }, [beaker, lastReaction, reactionAnimating, isStirring]);

  const totalMaterials = beaker.reduce((sum, b) => sum + b.quantity, 0);

  const tabs: { id: Tab; icon: string; label: string; badge?: number }[] = [
    { id: "materials", icon: "🧫", label: isAr ? "المواد" : "Materials" },
    { id: "controls", icon: "🎛️", label: isAr ? "التحكم" : "Controls" },
    { id: "result", icon: "📊", label: isAr ? "النتيجة" : "Result", badge: hasResult ? 1 : undefined },
  ];

  return (
    <div className="max-w-5xl mx-auto px-3 py-3">
      {/* ============ القسم العلوي: الكأس + معلومات ============ */}
      <div className="grid lg:grid-cols-[1fr_auto] gap-3 mb-3">
        {/* الكأس */}
        <div className="glass-card relative overflow-hidden min-h-[320px] flex items-center justify-center rounded-2xl">
          {/* خلفية شبكية */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "linear-gradient(rgba(0,229,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.1) 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          />
          {/* توهج حراري */}
          {temperature > 100 && (
            <motion.div
              animate={{ opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `radial-gradient(circle at 50% 80%, rgba(255,165,2,${Math.min(0.3, temperature / 1000)}), transparent 60%)`,
              }}
            />
          )}

          <div className="relative z-10 w-full h-[280px]">
            <Beaker
              liquidColor={liquidColor}
              effects={effects}
              intensity={intensity}
              fillLevel={fillLevel}
              precipitateColor={precipitateColor}
              animating={reactionAnimating}
              shake={shake}
              isStirring={isStirring}
            />
          </div>

          {/* مؤشرات الحالة */}
          <div className="absolute top-2 left-2 flex flex-col gap-1.5 z-20">
            {beaker.length > 0 && (
              <div className="bg-lab-bg/70 backdrop-blur-sm rounded-lg px-2 py-1 text-[10px] font-semibold border border-lab-border/50">
                🧪 {totalMaterials} {isAr ? "مادة" : "items"}
              </div>
            )}
            {isStirring && (
              <div className="bg-lab-neon/20 backdrop-blur-sm rounded-lg px-2 py-1 text-[10px] font-bold text-lab-neon border border-lab-neon/30 flex items-center gap-1">
                <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>🌀</motion.span>
                {isAr ? "تقليب" : "Stirring"}
              </div>
            )}
          </div>

          {/* الحرارة + المحفّز */}
          <div className="absolute bottom-2 right-2 flex flex-col items-end gap-1 z-20">
            {temperature > 50 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-1 text-xs bg-lab-bg/70 backdrop-blur-sm rounded px-2 py-0.5 border border-lab-border/50"
              >
                <span>🌡️</span>
                <span className="font-bold" style={{ color: temperature >= 400 ? "#ff4757" : temperature >= 200 ? "#ffa502" : "#fbbf24" }}>
                  {temperature}°C
                </span>
              </motion.div>
            )}
            {catalyst && (
              <div className="flex items-center gap-1 text-xs bg-purple-500/20 backdrop-blur-sm border border-purple-500/30 rounded px-2 py-0.5">
                <span>⚗️</span>
                <span className="font-bold text-purple-300">+{MATERIAL_MAP[catalyst]?.formula}</span>
              </div>
            )}
          </div>
        </div>

        {/* شريط المعلومات الجانبي */}
        <div className="flex lg:flex-col gap-2 lg:w-44">
          <SafetyIndicator />
          <div className="glass-card p-2.5 rounded-xl flex-1">
            <div className="text-[9px] text-slate-500 font-bold mb-1.5">{isAr ? "محتويات الكأس" : "Beaker"}</div>
            {beaker.length === 0 ? (
              <div className="text-[10px] text-slate-600 text-center py-2">{t("lab.empty")}</div>
            ) : (
              <div className="flex lg:flex-col flex-wrap gap-1">
                {beaker.map((b) => {
                  const m = MATERIAL_MAP[b.materialId];
                  if (!m) return null;
                  return (
                    <div key={b.materialId} className="flex items-center gap-1 bg-lab-surface/60 rounded-md px-1.5 py-0.5 text-[9px] border border-lab-border/30">
                      <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: m.color }} />
                      <span className="text-slate-300 truncate">{m.formula}</span>
                      <span className="text-lab-neon font-bold">×{b.quantity}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ============ التبويبات ============ */}
      <div className="glass-card rounded-t-2xl p-1 flex gap-1 border-b-2 border-lab-neon/20">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition-all relative ${
              activeTab === tab.id
                ? "bg-lab-neon/15 text-lab-neon border border-lab-neon/30"
                : "text-slate-400 hover:bg-lab-surface/50"
            }`}
          >
            <span className="text-sm">{tab.icon}</span>
            <span>{tab.label}</span>
            {tab.badge && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-lab-safe rounded-full animate-pulse" />
            )}
          </button>
        ))}
      </div>

      {/* ============ محتوى التبويبات ============ */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === "materials" && (
            <div className="flex flex-col gap-3">
              <MaterialShelf />
              <SuggestedExperiments />
            </div>
          )}
          {activeTab === "controls" && (
            <ControlPanel />
          )}
          {activeTab === "result" && (
            <ReactionDisplay />
          )}
        </motion.div>
      </AnimatePresence>

      {/* زر تشغيل ثابت أسفل التبويبات */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed bottom-16 left-1/2 -translate-x-1/2 z-20 w-[calc(100%-24px)] max-w-md"
      >
        <button
          onClick={() => {
            runReaction();
            incrementExperiments();
            setTimeout(() => setActiveTab("result"), 500);
          }}
          disabled={beaker.length === 0 || reactionAnimating}
          className="btn-primary w-full text-base py-3.5 shadow-2xl shadow-lab-neon/30 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {reactionAnimating ? (
            <>
              <motion.span animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}>⚗️</motion.span>
              {isAr ? "جارٍ التفاعل..." : "Reacting..."}
            </>
          ) : (
            <>⚡ {t("lab.run")}</>
          )}
        </button>
      </motion.div>
    </div>
  );
}
