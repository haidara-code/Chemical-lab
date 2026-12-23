import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { MATERIALS, CATEGORY_COLORS, CATEGORY_LABELS_AR, CATEGORY_LABELS_EN, type MaterialCategory } from "../data/materials";
import { useLabStore } from "../store/labStore";

const CATEGORIES: MaterialCategory[] = ["water", "acid", "base", "metal", "salt", "gas", "organic", "oxide", "nonmetal", "catalyst"];

export default function MaterialShelf() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";
  const [search, setSearch] = useState("");
  const [activeCat, setActiveCat] = useState<MaterialCategory | "all">("all");
  const addToBeaker = useLabStore((s) => s.addToBeaker);
  const beaker = useLabStore((s) => s.beaker);

  const filtered = MATERIALS.filter((m) => {
    const matchesSearch =
      m.nameAr.includes(search) ||
      m.nameEn.toLowerCase().includes(search.toLowerCase()) ||
      m.formula.toLowerCase().includes(search.toLowerCase());
    const matchesCat = activeCat === "all" || m.category === activeCat;
    return matchesSearch && matchesCat;
  });

  const getQuantity = (id: string) => beaker.find((b) => b.materialId === id)?.quantity || 0;

  return (
    <div className="glass-card p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-bold text-lab-neon flex items-center gap-2">
          <span>🧫</span> {t("lab.shelves")}
        </h3>
        <span className="text-[10px] text-slate-500">{MATERIALS.length} {isAr ? "مادة" : "materials"}</span>
      </div>

      {/* Search */}
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder={t("lab.search")}
        className="w-full mb-3 px-3 py-2 rounded-lg bg-lab-surface border border-lab-border text-sm
                   focus:outline-none focus:border-lab-neon/50 transition-colors text-slate-100 placeholder:text-slate-500"
      />

      {/* Category filter - scrollable */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        <button
          onClick={() => setActiveCat("all")}
          className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
            activeCat === "all"
              ? "bg-lab-neon text-lab-bg"
              : "bg-lab-surface border border-lab-border text-slate-400 hover:border-lab-neon/30"
          }`}
        >
          {t("lab.all")} ({MATERIALS.length})
        </button>
        {CATEGORIES.map((cat) => {
          const count = MATERIALS.filter((m) => m.category === cat).length;
          if (count === 0) return null;
          return (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 ${
                activeCat === cat
                  ? "text-lab-bg"
                  : "bg-lab-surface border border-lab-border text-slate-400 hover:border-lab-neon/30"
              }`}
              style={activeCat === cat ? { background: CATEGORY_COLORS[cat] } : {}}
            >
              {isAr ? CATEGORY_LABELS_AR[cat] : CATEGORY_LABELS_EN[cat]} ({count})
            </button>
          );
        })}
      </div>

      {/* Materials grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-[320px] overflow-y-auto pr-1">
        {filtered.map((m) => {
          const qty = getQuantity(m.id);
          const inBeaker = qty > 0;
          return (
            <motion.button
              key={m.id}
              whileTap={{ scale: 0.9 }}
              whileHover={{ y: -2 }}
              onClick={() => addToBeaker(m.id)}
              className={`relative rounded-xl p-2 border transition-all text-center group ${
                inBeaker
                  ? "border-lab-neon/60 bg-lab-neon/10"
                  : "border-lab-border bg-lab-surface hover:border-lab-neon/30"
              }`}
            >
              {/* Danger indicator */}
              {m.danger === "danger" && (
                <span className="absolute top-1 right-1 text-[10px]" title="خطر">⚠️</span>
              )}
              {m.danger === "caution" && (
                <span className="absolute top-1 right-1 text-[10px]" title="حذر">⚡</span>
              )}

              {/* Color swatch with state icon */}
              <div className="relative w-8 h-8 rounded-full mx-auto mb-1 border border-white/20 overflow-hidden">
                <div className="absolute inset-0" style={{ background: m.color }} />
                {m.state === "solid" && <div className="absolute inset-0 opacity-30" style={{ background: "repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(0,0,0,0.2) 2px, rgba(0,0,0,0.2) 3px)" }} />}
                {m.state === "gas" && <div className="absolute inset-0 opacity-40" style={{ background: "radial-gradient(circle, transparent 30%, rgba(255,255,255,0.3))" }} />}
              </div>

              {/* Name */}
              <div className="text-[10px] font-semibold leading-tight text-slate-200">
                {isAr ? m.nameAr : m.nameEn}
              </div>
              <div className="text-[9px] text-slate-500 font-mono">{m.formula}</div>

              {/* Quantity badge */}
              {inBeaker && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -left-1 bg-lab-neon text-lab-bg text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center"
                >
                  {qty}
                </motion.span>
              )}
            </motion.button>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center text-slate-500 text-sm py-6">🔍 {isAr ? "لا نتائج" : "No results"}</div>
      )}
    </div>
  );
}
