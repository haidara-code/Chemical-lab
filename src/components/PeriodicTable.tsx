import { useState, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import {
  ELEMENTS,
  CATEGORY_INFO,
  type ElementCategory,
  type Element,
} from "../data/periodicTable";

const METAL_CATEGORIES: ElementCategory[] = ["alkali-metal", "alkaline-earth", "transition-metal", "post-transition", "metalloid"];
const NONMETAL_CATEGORIES: ElementCategory[] = ["nonmetal", "halogen"];

export default function PeriodicTable() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "metal" | "nonmetal" | "noble">("all");
  const [selected, setSelected] = useState<Element | null>(null);

  const filtered = useMemo(() => {
    return ELEMENTS.filter((el) => {
      const matchesSearch =
        el.nameAr.includes(search) ||
        el.nameEn.toLowerCase().includes(search.toLowerCase()) ||
        el.symbol.toLowerCase().includes(search.toLowerCase()) ||
        String(el.number).includes(search);

      const matchesFilter =
        filter === "all" ? true :
        filter === "metal" ? METAL_CATEGORIES.includes(el.category) :
        filter === "nonmetal" ? NONMETAL_CATEGORIES.includes(el.category) :
        filter === "noble" ? el.category === "noble-gas" : true;

      return matchesSearch && matchesFilter;
    });
  }, [search, filter]);

  // Grid layout based on group & period
  const gridStyle = (el: Element): React.CSSProperties => ({
    gridColumn: el.group,
    gridRow: el.period,
  });

  const isDimmed = (el: Element) => {
    if (filter === "all") return false;
    return !filtered.some((f) => f.number === el.number);
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Search + filters */}
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t("periodic.search")}
          className="flex-1 px-3 py-2 rounded-lg bg-lab-surface border border-lab-border text-sm
                     focus:outline-none focus:border-lab-neon/50 text-slate-100 placeholder:text-slate-500"
        />
        <div className="flex gap-1.5">
          {(["all", "metal", "nonmetal", "noble"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                filter === f
                  ? "bg-lab-neon text-lab-bg"
                  : "bg-lab-surface border border-lab-border text-slate-400 hover:border-lab-neon/30"
              }`}
            >
              {t(`periodic.filter${f.charAt(0).toUpperCase() + f.slice(1)}`)}
            </button>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-2 text-[10px]">
        {Object.entries(CATEGORY_INFO).map(([key, info]) => (
          <div key={key} className="flex items-center gap-1">
            <div className="w-3 h-3 rounded" style={{ background: info.color }} />
            <span className="text-slate-400">{isAr ? info.labelAr : info.labelEn}</span>
          </div>
        ))}
      </div>

      {/* Periodic grid */}
      <div
        className="grid gap-1 overflow-x-auto pb-2"
        style={{
          gridTemplateColumns: "repeat(18, minmax(32px, 1fr))",
          gridTemplateRows: "repeat(4, auto)",
        }}
      >
        {ELEMENTS.map((el) => {
          const info = CATEGORY_INFO[el.category];
          const dimmed = isDimmed(el);
          return (
            <motion.button
              key={el.number}
              whileHover={{ scale: dimmed ? 1 : 1.15, zIndex: 10 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setSelected(el)}
              style={{
                ...gridStyle(el),
                background: dimmed ? "rgba(255,255,255,0.03)" : `${info.color}25`,
                borderColor: dimmed ? "rgba(255,255,255,0.05)" : info.color,
                opacity: dimmed ? 0.3 : 1,
              } as any}
              className="aspect-square rounded-lg border flex flex-col items-center justify-center p-0.5 min-w-[32px] min-h-[32px] transition-colors relative"
            >
              <span className="text-[7px] text-slate-400 absolute top-0.5 left-0.5">{el.number}</span>
              <span className="text-sm font-bold" style={{ color: info.color }}>
                {el.symbol}
              </span>
              <span className="text-[6px] text-slate-500 truncate w-full text-center hidden sm:block">
                {isAr ? el.nameAr : el.nameEn}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Element detail modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card w-full max-w-sm p-5"
              style={{ borderColor: CATEGORY_INFO[selected.category].color + "60" }}
            >
              {/* Element header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-16 h-16 rounded-2xl flex flex-col items-center justify-center border-2"
                    style={{
                      background: CATEGORY_INFO[selected.category].color + "25",
                      borderColor: CATEGORY_INFO[selected.category].color,
                    }}
                  >
                    <span className="text-[10px] text-slate-400">{selected.number}</span>
                    <span className="text-2xl font-bold" style={{ color: CATEGORY_INFO[selected.category].color }}>
                      {selected.symbol}
                    </span>
                    <span className="text-[9px] text-slate-500">{selected.mass}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {isAr ? selected.nameAr : selected.nameEn}
                    </h3>
                    <div
                      className="text-[10px] font-semibold rounded-full px-2 py-0.5 inline-block mt-1"
                      style={{
                        background: CATEGORY_INFO[selected.category].color + "20",
                        color: CATEGORY_INFO[selected.category].color,
                      }}
                    >
                      {isAr ? CATEGORY_INFO[selected.category].labelAr : CATEGORY_INFO[selected.category].labelEn}
                    </div>
                  </div>
                </div>
                <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-white text-lg">✕</button>
              </div>

              {/* Properties */}
              <div className="grid grid-cols-2 gap-2 mb-3">
                <div className="bg-lab-surface/50 rounded-lg p-2 border border-lab-border/50">
                  <div className="text-[10px] text-slate-500">{t("periodic.number")}</div>
                  <div className="text-sm font-bold text-lab-neon">{selected.number}</div>
                </div>
                <div className="bg-lab-surface/50 rounded-lg p-2 border border-lab-border/50">
                  <div className="text-[10px] text-slate-500">{t("periodic.mass")}</div>
                  <div className="text-sm font-bold text-lab-neon">{selected.mass}</div>
                </div>
                <div className="bg-lab-surface/50 rounded-lg p-2 border border-lab-border/50">
                  <div className="text-[10px] text-slate-500">{t("periodic.state")}</div>
                  <div className="text-sm font-bold text-lab-neon">
                    {t(`periodic.${selected.state}`)}
                  </div>
                </div>
                <div className="bg-lab-surface/50 rounded-lg p-2 border border-lab-border/50">
                  <div className="text-[10px] text-slate-500">{t("periodic.symbol")}</div>
                  <div className="text-sm font-bold text-lab-neon">{selected.symbol}</div>
                </div>
              </div>

              {/* Uses */}
              <div className="bg-lab-surface/50 rounded-lg p-2.5 border border-lab-border/50 mb-2">
                <div className="text-[10px] text-lab-neon font-bold mb-1">💡 {t("periodic.uses")}</div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {isAr ? selected.usesAr : selected.usesEn}
                </p>
              </div>

              {/* Fun fact */}
              <div className="bg-lab-neon2/10 rounded-lg p-2.5 border border-lab-neon2/20">
                <div className="text-[10px] text-lab-neon2 font-bold mb-1">⭐ {t("periodic.funFact")}</div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {isAr ? selected.funFactAr : selected.funFactEn}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
