import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { useLabStore } from "../store/labStore";
import { MATERIAL_MAP } from "../data/materials";
import Beaker from "../components/Beaker";
import MaterialShelf from "../components/MaterialShelf";
import ControlPanel from "../components/ControlPanel";
import ReactionDisplay from "../components/ReactionDisplay";
import SafetyIndicator from "../components/SafetyIndicator";

export default function LabPage() {
  const { t } = useTranslation();
  const beaker = useLabStore((s) => s.beaker);
  const temperature = useLabStore((s) => s.temperature);
  const lastReaction = useLabStore((s) => s.lastReaction);
  const reactionAnimating = useLabStore((s) => s.reactionAnimating);
  const isStirring = useLabStore((s) => s.isStirring);
  const catalyst = useLabStore((s) => s.catalyst);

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

    // Mix colors from materials in beaker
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

  return (
    <div className="max-w-6xl mx-auto px-4 py-4">
      {/* Title + Safety */}
      <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
        <h1 className="text-xl font-bold neon-text flex items-center gap-2">
          🧪 {t("lab.title")}
        </h1>
        <SafetyIndicator />
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        {/* Left: Beaker + Controls */}
        <div className="flex flex-col gap-4">
          {/* Beaker */}
          <div className="glass-card p-4 relative overflow-hidden min-h-[340px] flex items-center justify-center">
            {/* Animated background grid */}
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(0,229,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.1) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />
            {/* Ambient heat glow when hot */}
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

            <div className="relative z-10 w-full h-[300px]">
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

            {/* Temperature & catalyst indicators overlay */}
            <div className="absolute bottom-2 right-2 flex flex-col items-end gap-1">
              {temperature > 50 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-1 text-xs bg-lab-bg/60 rounded px-2 py-0.5"
                >
                  <span>🌡️</span>
                  <span className="font-bold" style={{ color: temperature >= 400 ? "#ff4757" : temperature >= 200 ? "#ffa502" : "#fbbf24" }}>
                    {temperature}°C
                  </span>
                </motion.div>
              )}
              {catalyst && (
                <div className="flex items-center gap-1 text-xs bg-purple-500/20 border border-purple-500/30 rounded px-2 py-0.5">
                  <span>⚗️</span>
                  <span className="font-bold text-purple-300">+{MATERIAL_MAP[catalyst]?.formula}</span>
                </div>
              )}
              {isStirring && (
                <div className="flex items-center gap-1 text-xs bg-lab-neon/20 border border-lab-neon/30 rounded px-2 py-0.5">
                  <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>🌀</motion.span>
                  <span className="font-bold text-lab-neon">{t("lab.stir")}</span>
                </div>
              )}
            </div>
          </div>

          {/* Controls */}
          <ControlPanel />
        </div>

        {/* Right: Shelves + Reaction Display */}
        <div className="flex flex-col gap-4">
          <MaterialShelf />
          <ReactionDisplay />
        </div>
      </div>
    </div>
  );
}
