import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { useLabStore } from "../store/labStore";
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
  const clearBeaker = useLabStore((s) => s.clearBeaker);
  const beaker = useLabStore((s) => s.beaker);
  const removeFromBeaker = useLabStore((s) => s.removeFromBeaker);
  const catalyst = useLabStore((s) => s.catalyst);
  const setCatalyst = useLabStore((s) => s.setCatalyst);

  const tempColor =
    temperature >= 400 ? "#ff4757" : temperature >= 200 ? "#ffa502" : temperature >= 100 ? "#fbbf24" : temperature >= 50 ? "#84cc16" : "#38bdf8";
  const tempLabel = temperature >= 400 ? (isAr ? "حار جدًا" : "Very Hot") : temperature >= 200 ? (isAr ? "حار" : "Hot") : temperature >= 100 ? (isAr ? "دافئ" : "Warm") : (isAr ? "بارد" : "Cool");

  return (
    <div className="glass-card p-4 rounded-b-2xl space-y-4">
      {/* ============ قسم 1: الحرارة ============ */}
      <div>
        <div className="flex items-center gap-1.5 mb-2">
          <span className="text-xs font-bold text-lab-neon">🌡️ {t("lab.temperature")}</span>
          <span className="text-[9px] text-slate-500">({tempLabel})</span>
          <div className="flex-1" />
          <span className="text-sm font-bold font-mono" style={{ color: tempColor }}>
            {temperature}°C
          </span>
        </div>

        {/* شريط الحرارة */}
        <div className="flex items-center gap-2 mb-2">
          <button
            onClick={coolDown}
            className="w-9 h-9 rounded-lg bg-lab-surface border border-lab-border hover:border-lab-neon/30 text-base font-bold transition-all active:scale-90 flex-shrink-0"
          >
            −
          </button>
          <div className="flex-1 relative h-7 rounded-full bg-lab-surface border border-lab-border overflow-hidden">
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
            className="w-9 h-9 rounded-lg bg-lab-surface border border-lab-border hover:border-lab-neon/30 text-base font-bold transition-all active:scale-90 flex-shrink-0"
          >
            +
          </button>
        </div>

        {/* منزلق دقيق */}
        <input
          type="range"
          min="0"
          max="1000"
          step="10"
          value={temperature}
          onChange={(e) => setTemperature(Number(e.target.value))}
          className="w-full accent-lab-neon h-1 mb-2"
        />

        {/* اختصارات الحرارة */}
        <div className="grid grid-cols-4 gap-1.5">
          {[
            { label: isAr ? "غرفة" : "Room", temp: 25, icon: "🏠" },
            { label: isAr ? "غليان" : "Boil", temp: 100, icon: "♨️" },
            { label: isAr ? "فرن" : "Oven", temp: 500, icon: "🔥" },
            { label: isAr ? "صهر" : "Melt", temp: 1000, icon: "🌋" },
          ].map((preset) => (
            <button
              key={preset.temp}
              onClick={() => setTemperature(preset.temp)}
              className={`py-1.5 rounded-lg text-[10px] font-semibold transition-all flex flex-col items-center gap-0.5 ${
                temperature === preset.temp
                  ? "bg-lab-neon/20 border border-lab-neon/50 text-lab-neon"
                  : "bg-lab-surface border border-lab-border text-slate-400 hover:border-lab-neon/20"
              }`}
            >
              <span className="text-xs">{preset.icon}</span>
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* فاصل */}
      <div className="h-px bg-lab-border/40" />

      {/* ============ قسم 2: المحفّز ============ */}
      <div>
        <div className="flex items-center gap-1.5 mb-2">
          <span className="text-xs font-bold text-purple-400">⚗️ {isAr ? "المحفّز" : "Catalyst"}</span>
          {catalyst && (
            <button onClick={() => setCatalyst(null)} className="text-[10px] text-red-400 hover:text-red-300 ml-auto">
              ✕ {isAr ? "إزالة" : "Remove"}
            </button>
          )}
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {CATALYSTS.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCatalyst(cat.id)}
              className={`py-2 rounded-lg text-[10px] font-semibold transition-all flex items-center justify-center gap-1.5 ${
                catalyst === cat.id
                  ? "border border-purple-400/50 text-purple-300"
                  : "bg-lab-surface border border-lab-border text-slate-400 hover:border-purple-400/20"
              }`}
              style={catalyst === cat.id ? { background: "rgba(192,132,252,0.12)" } : {}}
            >
              <span className="text-sm">{cat.emoji}</span>
              <div className="text-start">
                <div className="leading-tight">{isAr ? cat.nameAr.split(" ")[0] : cat.nameEn.split(" ")[0]}</div>
                <div className="text-[8px] text-slate-500 font-mono">{cat.formula}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* فاصل */}
      <div className="h-px bg-lab-border/40" />

      {/* ============ قسم 3: التحكم بالكأس ============ */}
      <div>
        <div className="flex items-center gap-1.5 mb-2">
          <span className="text-xs font-bold text-lab-neon">🔄 {isAr ? "تحكم بالكأس" : "Beaker Controls"}</span>
        </div>

        <div className="grid grid-cols-2 gap-2 mb-2">
          {/* تقليب */}
          <button
            onClick={toggleStir}
            className={`py-2.5 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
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

          {/* تفريغ */}
          <button
            onClick={clearBeaker}
            disabled={beaker.length === 0}
            className="py-2.5 rounded-lg text-xs font-semibold bg-lab-danger/15 border border-lab-danger/30 text-red-300 transition-all hover:bg-lab-danger/25 active:scale-95 disabled:opacity-30 flex items-center justify-center gap-1.5"
          >
            🗑️ {t("lab.clear")}
          </button>
        </div>

        {/* محتويات الكأس */}
        {beaker.length > 0 ? (
          <div className="bg-lab-surface/40 rounded-lg p-2 border border-lab-border/30">
            <div className="text-[9px] text-slate-500 mb-1.5 font-semibold flex items-center justify-between">
              <span>{t("lab.beakerContents")}</span>
              <span className="text-lab-neon">{beaker.reduce((s, b) => s + b.quantity, 0)} {isAr ? "مادة" : "items"}</span>
            </div>
            <div className="flex flex-wrap gap-1">
              {beaker.map((b) => {
                const m = MATERIAL_MAP[b.materialId];
                if (!m) return null;
                return (
                  <div
                    key={b.materialId}
                    className="flex items-center gap-1 bg-lab-card rounded-md px-1.5 py-1 border border-lab-border text-[10px] group"
                  >
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: m.color }} />
                    <span className="text-slate-300 font-semibold">{m.formula}</span>
                    <span className="text-slate-500">×{b.quantity}</span>
                    <button
                      onClick={() => removeFromBeaker(b.materialId)}
                      className="text-red-400 hover:text-red-300 opacity-0 group-hover:opacity-100 transition-opacity text-xs"
                    >
                      ✕
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="bg-lab-surface/30 rounded-lg p-3 border border-lab-border/20 text-center">
            <span className="text-[10px] text-slate-500">{t("lab.empty")}</span>
          </div>
        )}
      </div>
    </div>
  );
}
