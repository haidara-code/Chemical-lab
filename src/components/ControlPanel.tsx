import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { useLabStore } from "../store/labStore";
import { useGameStore } from "../store/gameStore";
import { MATERIAL_MAP, MATERIALS } from "../data/materials";

const CATALYSTS = MATERIALS.filter((m) => m.category === "catalyst");

export default function ControlPanel() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";

  const temperature = useLabStore((s) => s.temperature);
  const setTemperature = useLabStore((s) => s.setTemperature);
  const heatUp = useLabStore((s) => s.heatUp);
  const coolDown = useLabStore((s) => s.coolDown);
  const isStirring = useLabStore((s) => s.isStirring);
  const toggleStir = useLabStore((s) => s.toggleStir);
  const runReaction = useLabStore((s) => s.runReaction);
  const clearBeaker = useLabStore((s) => s.clearBeaker);
  const beaker = useLabStore((s) => s.beaker);
  const isRunning = useLabStore((s) => s.isRunning);
  const removeFromBeaker = useLabStore((s) => s.removeFromBeaker);
  const catalyst = useLabStore((s) => s.catalyst);
  const setCatalyst = useLabStore((s) => s.setCatalyst);
  const incrementExperiments = useGameStore((s) => s.incrementExperiments);

  const tempColor =
    temperature >= 400 ? "#ff4757" : temperature >= 200 ? "#ffa502" : temperature >= 100 ? "#fbbf24" : temperature >= 50 ? "#84cc16" : "#38bdf8";
  const tempLabel = temperature >= 400 ? (isAr ? "حار جدًا" : "Very Hot") : temperature >= 200 ? (isAr ? "حار" : "Hot") : temperature >= 100 ? (isAr ? "دافئ" : "Warm") : (isAr ? "بارد" : "Cool");

  const handleRun = () => {
    runReaction();
    incrementExperiments();
  };

  return (
    <div className="glass-card p-4 flex flex-col gap-3">
      <h3 className="text-sm font-bold text-lab-neon flex items-center gap-2">
        <span>🎛️</span> {t("lab.controls")}
      </h3>

      {/* Temperature */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs text-slate-400">{t("lab.temperature")}</span>
          <div className="flex items-center gap-1.5">
            <span className="text-[9px] text-slate-500">{tempLabel}</span>
            <span className="text-sm font-bold font-mono" style={{ color: tempColor }}>
              {temperature}°C
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={coolDown}
            className="w-8 h-8 rounded-lg bg-lab-surface border border-lab-border hover:border-lab-neon/30 text-sm font-bold transition-all active:scale-90"
          >
            −
          </button>
          <div className="flex-1 relative h-6 rounded-full bg-lab-surface border border-lab-border overflow-hidden">
            <div
              className="absolute inset-0 opacity-30"
              style={{
                background: "linear-gradient(to right, #38bdf8, #84cc16, #fbbf24, #ffa502, #ff4757)",
              }}
            />
            <div
              className="absolute top-0 bottom-0 w-1.5 bg-white rounded-full shadow-lg transition-all"
              style={{ left: `${Math.min(100, (temperature / 1000) * 100)}%`, transform: "translateX(-50%)" }}
            />
          </div>
          <button
            onClick={heatUp}
            className="w-8 h-8 rounded-lg bg-lab-surface border border-lab-border hover:border-lab-neon/30 text-sm font-bold transition-all active:scale-90"
          >
            +
          </button>
        </div>
        <input
          type="range"
          min="0"
          max="1000"
          step="10"
          value={temperature}
          onChange={(e) => setTemperature(Number(e.target.value))}
          className="w-full mt-2 accent-lab-neon h-1"
        />
        <p className="text-[10px] text-slate-500 mt-0.5">{t("lab.tempHint")}</p>
      </div>

      {/* Quick heat presets */}
      <div className="flex gap-1.5">
        {[
          { label: isAr ? "غرفة" : "Room", temp: 25 },
          { label: isAr ? "غليان" : "Boil", temp: 100 },
          { label: isAr ? "فرن" : "Oven", temp: 500 },
          { label: isAr ? "صهر" : "Melt", temp: 1000 },
        ].map((preset) => (
          <button
            key={preset.temp}
            onClick={() => setTemperature(preset.temp)}
            className={`flex-1 py-1 rounded-lg text-[10px] font-semibold transition-all ${
              temperature === preset.temp
                ? "bg-lab-neon/20 border border-lab-neon/50 text-lab-neon"
                : "bg-lab-surface border border-lab-border text-slate-400 hover:border-lab-neon/20"
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>

      {/* Catalyst selector */}
      {CATALYSTS.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs text-slate-400">⚗️ {isAr ? "المحفّز" : "Catalyst"}</span>
            {catalyst && (
              <button onClick={() => setCatalyst(null)} className="text-[10px] text-red-400 hover:text-red-300">
                ✕ {isAr ? "إزالة" : "Remove"}
              </button>
            )}
          </div>
          <div className="flex gap-1.5">
            {CATALYSTS.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCatalyst(cat.id)}
                className={`flex-1 py-1.5 rounded-lg text-[10px] font-semibold transition-all flex flex-col items-center gap-0.5 ${
                  catalyst === cat.id
                    ? "bg-catalyst/20 border border-purple-400/50 text-purple-300"
                    : "bg-lab-surface border border-lab-border text-slate-400 hover:border-purple-400/20"
                }`}
                style={catalyst === cat.id ? { background: "rgba(192,132,252,0.15)" } : {}}
              >
                <span className="text-base">{cat.emoji}</span>
                <span className="leading-tight">{isAr ? cat.nameAr.split(" ")[0] : cat.nameEn.split(" ")[0]}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Stir */}
      <div className="flex items-center gap-2">
        <button
          onClick={toggleStir}
          className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
            isStirring
              ? "bg-lab-neon/20 border border-lab-neon/50 text-lab-neon"
              : "bg-lab-surface border border-lab-border text-slate-400 hover:border-lab-neon/30"
          }`}
        >
          <motion.span animate={isStirring ? { rotate: 360 } : {}} transition={isStirring ? { duration: 1, repeat: Infinity, ease: "linear" } : {}}>
            🌀
          </motion.span>
          {t("lab.stir")}
        </button>
      </div>

      {/* Beaker contents list */}
      {beaker.length > 0 && (
        <div className="bg-lab-surface/50 rounded-lg p-2 border border-lab-border/50">
          <div className="text-[10px] text-slate-500 mb-1.5 font-semibold">{t("lab.beakerContents")}</div>
          <div className="flex flex-wrap gap-1.5">
            {beaker.map((b) => {
              const m = MATERIAL_MAP[b.materialId];
              if (!m) return null;
              return (
                <div
                  key={b.materialId}
                  className="flex items-center gap-1 bg-lab-card rounded-lg px-2 py-1 border border-lab-border text-[10px]"
                >
                  <div className="w-3 h-3 rounded-full" style={{ background: m.color }} />
                  <span className="text-slate-300 font-semibold">{isAr ? m.nameAr : m.nameEn}</span>
                  <span className="text-slate-500">×{b.quantity}</span>
                  <button
                    onClick={() => removeFromBeaker(b.materialId)}
                    className="text-red-400 hover:text-red-300 ml-0.5 text-xs"
                  >
                    ✕
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Action buttons */}
      <div className="flex gap-2">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleRun}
          disabled={beaker.length === 0 || isRunning}
          className="btn-primary flex-1 flex items-center justify-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {isRunning ? (
            <motion.span animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}>
              ⚗️
            </motion.span>
          ) : (
            "⚡"
          )}
          {t("lab.run")}
        </motion.button>
        <button
          onClick={clearBeaker}
          disabled={beaker.length === 0}
          className="btn-danger px-3 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}
