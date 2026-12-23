import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { MATERIALS, CATEGORY_COLORS, CATEGORY_LABELS_AR, CATEGORY_LABELS_EN, DANGER_COLORS, type MaterialCategory } from "../data/materials";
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

  // مواد مختارة لكل فئة (للعرض السريع)
  const popularByCategory = CATEGORIES.map((cat) => ({
    cat,
    materials: MATERIALS.filter((m) => m.category === cat),
  })).filter((g) => g.materials.length > 0);

  return (
    <div className="glass-card p-3 rounded-b-2xl">
      {/* العنوان + البحث */}
      <div className="flex items-center gap-2 mb-3">
        <h3 className="text-sm font-bold text-lab-neon flex items-center gap-1.5 flex-shrink-0">
          <span>🧫</span> {t("lab.shelves")}
        </h3>
        <div className="relative flex-1">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("lab.search")}
            className="w-full px-3 py-1.5 pl-8 rounded-lg bg-lab-surface border border-lab-border text-xs
                       focus:outline-none focus:border-lab-neon/50 text-slate-100 placeholder:text-slate-500"
          />
          <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 text-xs">🔍</span>
        </div>
      </div>

      {/* فلترة الفئات — أزرار دائرية */}
      {!search && (
        <div className="flex gap-1.5 mb-3 overflow-x-auto pb-1">
          <button
            onClick={() => setActiveCat("all")}
            className={`px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap transition-all ${
              activeCat === "all"
                ? "bg-lab-neon text-lab-bg"
                : "bg-lab-surface border border-lab-border text-slate-400 hover:border-lab-neon/30"
            }`}
          >
            {t("lab.all")} ({MATERIALS.length})
          </button>
          {popularByCategory.map(({ cat, materials }) => (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap transition-all flex items-center gap-1 ${
                activeCat === cat
                  ? "text-lab-bg"
                  : "bg-lab-surface border border-lab-border text-slate-400 hover:border-lab-neon/30"
              }`}
              style={activeCat === cat ? { background: CATEGORY_COLORS[cat] } : {}}
            >
              {isAr ? CATEGORY_LABELS_AR[cat] : CATEGORY_LABELS_EN[cat]}
              <span className="opacity-60">{materials.length}</span>
            </button>
          ))}
        </div>
      )}

      {/* المواد */}
      {activeCat !== "all" && !search ? (
        // عرض المواد عند اختيار فئة معينة — بطاقات أكبر
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-[280px] overflow-y-auto pr-1">
          {filtered.map((m) => {
            const qty = getQuantity(m.id);
            const inBeaker = qty > 0;
            return (
              <motion.button
                key={m.id}
                whileTap={{ scale: 0.95 }}
                whileHover={{ y: -2 }}
                onClick={() => addToBeaker(m.id)}
                className={`relative rounded-xl p-2.5 border text-start transition-all ${
                  inBeaker
                    ? "border-lab-neon/60 bg-lab-neon/10"
                    : "border-lab-border bg-lab-surface hover:border-lab-neon/30"
                }`}
              >
                <div className="flex items-center gap-2">
                  {/* عيّنة اللون */}
                  <div className="relative w-10 h-10 rounded-lg flex-shrink-0 border border-white/20 overflow-hidden">
                    <div className="absolute inset-0" style={{ background: m.color }} />
                    {m.state === "solid" && (
                      <div className="absolute inset-0 opacity-30" style={{ background: "repeating-linear-gradient(45deg, transparent, transparent 3px, rgba(0,0,0,0.3) 3px, rgba(0,0,0,0.3) 4px)" }} />
                    )}
                    {m.state === "gas" && (
                      <div className="absolute inset-0 opacity-40" style={{ background: "radial-gradient(circle, transparent 30%, rgba(255,255,255,0.3))" }} />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[11px] font-bold text-slate-100 truncate">
                      {isAr ? m.nameAr : m.nameEn}
                    </div>
                    <div className="text-[10px] text-slate-500 font-mono">{m.formula}</div>
                    <div className="flex items-center gap-1 mt-0.5">
                      <span className="text-[8px] rounded px-1 py-0" style={{ background: `${CATEGORY_COLORS[m.category]}30`, color: CATEGORY_COLORS[m.category] }}>
                        {isAr ? CATEGORY_LABELS_AR[m.category] : CATEGORY_LABELS_EN[m.category]}
                      </span>
                      {m.danger !== "safe" && (
                        <span className="text-[8px] rounded px-1 py-0" style={{ background: `${DANGER_COLORS[m.danger]}30`, color: DANGER_COLORS[m.danger] }}>
                          {m.danger === "danger" ? "⚠️" : "⚡"}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                {inBeaker && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-1 right-1 bg-lab-neon text-lab-bg text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center"
                  >
                    {qty}
                  </motion.span>
                )}
              </motion.button>
            );
          })}
        </div>
      ) : (
        // عرض الكل — مصنّف بالفئات
        <div className="max-h-[280px] overflow-y-auto pr-1 space-y-2">
          {search ? (
            // نتائج البحث
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5">
              {filtered.map((m) => (
                <MaterialCard key={m.id} m={m} qty={getQuantity(m.id)} isAr={isAr} onAdd={() => addToBeaker(m.id)} />
              ))}
            </div>
          ) : (
            // مصنّف بالفئات
            popularByCategory.map(({ cat, materials }) => (
              <div key={cat}>
                <div className="flex items-center gap-1.5 mb-1">
                  <div className="w-2 h-2 rounded-full" style={{ background: CATEGORY_COLORS[cat] }} />
                  <span className="text-[10px] font-bold text-slate-400">
                    {isAr ? CATEGORY_LABELS_AR[cat] : CATEGORY_LABELS_EN[cat]}
                  </span>
                  <div className="flex-1 h-px bg-lab-border/40" />
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5">
                  {materials.map((m) => (
                    <MaterialCard key={m.id} m={m} qty={getQuantity(m.id)} isAr={isAr} onAdd={() => addToBeaker(m.id)} />
                  ))}
                </div>
              </div>
            ))
          )}
          {filtered.length === 0 && (
            <div className="text-center text-slate-500 text-sm py-6">🔍 {isAr ? "لا نتائج" : "No results"}</div>
          )}
        </div>
      )}
    </div>
  );
}

// بطاقة مادة مصغّرة
function MaterialCard({ m, qty, isAr, onAdd }: { m: any; qty: number; isAr: boolean; onAdd: () => void }) {
  const inBeaker = qty > 0;
  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      whileHover={{ y: -2 }}
      onClick={onAdd}
      className={`relative rounded-lg p-1.5 border text-center transition-all ${
        inBeaker ? "border-lab-neon/60 bg-lab-neon/10" : "border-lab-border bg-lab-surface hover:border-lab-neon/30"
      }`}
    >
      {m.danger === "danger" && <span className="absolute top-0.5 right-0.5 text-[8px]">⚠️</span>}
      <div className="w-7 h-7 rounded-full mx-auto mb-0.5 border border-white/20" style={{ background: m.color }} />
      <div className="text-[9px] font-bold text-slate-200 leading-tight truncate">
        {isAr ? m.nameAr : m.nameEn}
      </div>
      <div className="text-[8px] text-slate-500 font-mono">{m.formula}</div>
      {inBeaker && (
        <span className="absolute -top-1 -left-1 bg-lab-neon text-lab-bg text-[8px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center">
          {qty}
        </span>
      )}
    </motion.button>
  );
}
