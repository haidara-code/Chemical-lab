// ============================================================
//  مواد كيميائية — Chemical Materials Database
//  ~40 مادة للمرحلة المحسّنة
// ============================================================

export type MaterialState = "liquid" | "solid" | "gas";
export type MaterialCategory =
  | "acid"
  | "base"
  | "metal"
  | "salt"
  | "gas"
  | "organic"
  | "water"
  | "nonmetal"
  | "oxide"
  | "catalyst";

export interface Material {
  id: string;
  nameAr: string;
  nameEn: string;
  formula: string;
  state: MaterialState;
  color: string;       // hex color for the liquid/display
  category: MaterialCategory;
  emoji: string;
  danger: "safe" | "caution" | "danger";
  density?: number;    // relative density for visual layering
}

export const MATERIALS: Material[] = [
  // — ماء / Water —
  { id: "water", nameAr: "ماء", nameEn: "Water", formula: "H₂O", state: "liquid", color: "#38bdf8", category: "water", emoji: "💧", danger: "safe", density: 1.0 },

  // — أحماض / Acids —
  { id: "hcl", nameAr: "حمض الهيدروكلوريك", nameEn: "Hydrochloric Acid", formula: "HCl", state: "liquid", color: "#fbbf24", category: "acid", emoji: "🧪", danger: "caution", density: 1.18 },
  { id: "h2so4", nameAr: "حمض الكبريتيك", nameEn: "Sulfuric Acid", formula: "H₂SO₄", state: "liquid", color: "#f59e0b", category: "acid", emoji: "🧪", danger: "danger", density: 1.84 },
  { id: "hno3", nameAr: "حمض النيتريك", nameEn: "Nitric Acid", formula: "HNO₃", state: "liquid", color: "#eab308", category: "acid", emoji: "🧪", danger: "danger", density: 1.51 },
  { id: "acetic", nameAr: "حمض الخليك (خل)", nameEn: "Acetic Acid (Vinegar)", formula: "CH₃COOH", state: "liquid", color: "#d9f99d", category: "acid", emoji: "🍶", danger: "safe", density: 1.05 },
  { id: "citric", nameAr: "حمض الستريك (ليمون)", nameEn: "Citric Acid (Lemon)", formula: "C₆H₈O₇", state: "solid", color: "#fde047", category: "acid", emoji: "🍋", danger: "safe" },
  { id: "h2co3", nameAr: "حمض الكربونيك", nameEn: "Carbonic Acid", formula: "H₂CO₃", state: "liquid", color: "#a7f3d0", category: "acid", emoji: "🫧", danger: "safe" },

  // — قواعد / Bases —
  { id: "naoh", nameAr: "هيدروكسيد الصوديوم", nameEn: "Sodium Hydroxide", formula: "NaOH", state: "solid", color: "#e0e7ff", category: "base", emoji: "🧊", danger: "caution" },
  { id: "nh3", nameAr: "الأمونيا", nameEn: "Ammonia", formula: "NH₃", state: "gas", color: "#a5f3fc", category: "base", emoji: "💨", danger: "caution" },
  { id: "caoh2", nameAr: "هيدروكسيد الكالسيوم", nameEn: "Calcium Hydroxide", formula: "Ca(OH)₂", state: "solid", color: "#f1f5f9", category: "base", emoji: "🧊", danger: "safe" },
  { id: "koh", nameAr: "هيدروكسيد البوتاسيوم", nameEn: "Potassium Hydroxide", formula: "KOH", state: "solid", color: "#ddd6fe", category: "base", emoji: "🧊", danger: "caution" },
  { id: "aloh3", nameAr: "هيدروكسيد الألمنيوم", nameEn: "Aluminum Hydroxide", formula: "Al(OH)₃", state: "solid", color: "#e2e8f0", category: "base", emoji: "🧊", danger: "safe" },

  // — فلزات / Metals —
  { id: "sodium", nameAr: "صوديوم", nameEn: "Sodium", formula: "Na", state: "solid", color: "#e2e8f0", category: "metal", emoji: "⚙️", danger: "danger" },
  { id: "potassium", nameAr: "بوتاسيوم", nameEn: "Potassium", formula: "K", state: "solid", color: "#cbd5e1", category: "metal", emoji: "⚙️", danger: "danger" },
  { id: "zinc", nameAr: "زنك", nameEn: "Zinc", formula: "Zn", state: "solid", color: "#94a3b8", category: "metal", emoji: "⚙️", danger: "safe" },
  { id: "iron", nameAr: "حديد", nameEn: "Iron", formula: "Fe", state: "solid", color: "#64748b", category: "metal", emoji: "⚙️", danger: "safe" },
  { id: "copper", nameAr: "نحاس", nameEn: "Copper", formula: "Cu", state: "solid", color: "#ea580c", category: "metal", emoji: "⚙️", danger: "safe" },
  { id: "magnesium", nameAr: "مغنيسيوم", nameEn: "Magnesium", formula: "Mg", state: "solid", color: "#d4d4d8", category: "metal", emoji: "⚙️", danger: "caution" },
  { id: "aluminum", nameAr: "ألمنيوم", nameEn: "Aluminum", formula: "Al", state: "solid", color: "#cbd5e1", category: "metal", emoji: "⚙️", danger: "safe" },
  { id: "lead", nameAr: "رصاص", nameEn: "Lead", formula: "Pb", state: "solid", color: "#475569", category: "metal", emoji: "⚙️", danger: "caution" },
  { id: "silver", nameAr: "فضة", nameEn: "Silver", formula: "Ag", state: "solid", color: "#e5e7eb", category: "metal", emoji: "⚙️", danger: "safe" },
  { id: "calcium", nameAr: "كالسيوم", nameEn: "Calcium", formula: "Ca", state: "solid", color: "#e2e8f0", category: "metal", emoji: "⚙️", danger: "caution" },

  // — أملاح / Salts —
  { id: "cuso4", nameAr: "كبريتات النحاس", nameEn: "Copper Sulfate", formula: "CuSO₄", state: "solid", color: "#2563eb", category: "salt", emoji: "🔵", danger: "caution" },
  { id: "agno3", nameAr: "نترات الفضة", nameEn: "Silver Nitrate", formula: "AgNO₃", state: "solid", color: "#f3f4f6", category: "salt", emoji: "⚪", danger: "caution" },
  { id: "nacl", nameAr: "كلوريد الصوديوم (ملح)", nameEn: "Sodium Chloride (Salt)", formula: "NaCl", state: "solid", color: "#f8fafc", category: "salt", emoji: "🧂", danger: "safe" },
  { id: "fecl3", nameAr: "كلوريد الحديديك", nameEn: "Iron(III) Chloride", formula: "FeCl₃", state: "solid", color: "#b45309", category: "salt", emoji: "🟤", danger: "caution" },
  { id: "pbno3", nameAr: "نترات الرصاص", nameEn: "Lead Nitrate", formula: "Pb(NO₃)₂", state: "solid", color: "#e2e8f0", category: "salt", emoji: "⚪", danger: "caution" },
  { id: "ki", nameAr: "يوديد البوتاسيوم", nameEn: "Potassium Iodide", formula: "KI", state: "solid", color: "#f8fafc", category: "salt", emoji: "⚪", danger: "safe" },
  { id: "fecl2", nameAr: "كلوريد الحديدوز", nameEn: "Iron(II) Chloride", formula: "FeCl₂", state: "solid", color: "#84cc16", category: "salt", emoji: "🟢", danger: "caution" },
  { id: "cocl2", nameAr: "كلوريد الكوبالت", nameEn: "Cobalt Chloride", formula: "CoCl₂", state: "solid", color: "#3b82f6", category: "salt", emoji: "🔵", danger: "caution" },
  { id: "k2cr2o7", nameAr: "ثنائي كرومات البوتاسيوم", nameEn: "Potassium Dichromate", formula: "K₂Cr₂O₇", state: "solid", color: "#ea580c", category: "salt", emoji: "🟠", danger: "danger" },

  // — كربونات / Carbonates —
  { id: "nahco3", nameAr: "بيكربونات الصوديوم", nameEn: "Sodium Bicarbonate", formula: "NaHCO₃", state: "solid", color: "#fef3c7", category: "salt", emoji: "🥄", danger: "safe" },
  { id: "caco3", nameAr: "كربونات الكالسيوم", nameEn: "Calcium Carbonate", formula: "CaCO₃", state: "solid", color: "#fde68a", category: "salt", emoji: "🪨", danger: "safe" },

  // — غازات / Gases —
  { id: "h2", nameAr: "هيدروجين", nameEn: "Hydrogen", formula: "H₂", state: "gas", color: "#e0f2fe", category: "gas", emoji: "🎈", danger: "caution" },
  { id: "o2", nameAr: "أكسجين", nameEn: "Oxygen", formula: "O₂", state: "gas", color: "#bfdbfe", category: "gas", emoji: "🌬️", danger: "safe" },
  { id: "co2", nameAr: "ثاني أكسيد الكربون", nameEn: "Carbon Dioxide", formula: "CO₂", state: "gas", color: "#94a3b8", category: "gas", emoji: "🌫️", danger: "caution" },
  { id: "n2", nameAr: "نيتروجين", nameEn: "Nitrogen", formula: "N₂", state: "gas", color: "#dbeafe", category: "gas", emoji: "💨", danger: "safe" },
  { id: "cl2", nameAr: "كلور", nameEn: "Chlorine", formula: "Cl₂", state: "gas", color: "#a3e635", category: "gas", emoji: "🟢", danger: "danger" },
  { id: "so2", nameAr: "ثاني أكسيد الكبريت", nameEn: "Sulfur Dioxide", formula: "SO₂", state: "gas", color: "#fbbf24", category: "gas", emoji: "💨", danger: "danger" },

  // — أكاسيد / Oxides —
  { id: "fe2o3", nameAr: "أكسيد الحديد (الصدأ)", nameEn: "Iron Oxide (Rust)", formula: "Fe₂O₃", state: "solid", color: "#9a3412", category: "oxide", emoji: "🟤", danger: "safe" },
  { id: "cuo", nameAr: "أكسيد النحاس", nameEn: "Copper Oxide", formula: "CuO", state: "solid", color: "#1e293b", category: "oxide", emoji: "⚫", danger: "safe" },
  { id: "cao", nameAr: "أكسيد الكالسيوم (جير حي)", nameEn: "Calcium Oxide (Quicklime)", formula: "CaO", state: "solid", color: "#f5f5f4", category: "oxide", emoji: "⚪", danger: "caution" },
  { id: "mgo", nameAr: "أكسيد المغنيسيوم", nameEn: "Magnesium Oxide", formula: "MgO", state: "solid", color: "#fafaf9", category: "oxide", emoji: "⚪", danger: "safe" },
  { id: "co2solid", nameAr: " ثلج جاف (CO₂ صلب)", nameEn: "Dry Ice (Solid CO₂)", formula: "CO₂(s)", state: "solid", color: "#e2e8f0", category: "oxide", emoji: "❄️", danger: "caution" },

  // — محفّزات / Catalysts —
  { id: "mno2", nameAr: "ثاني أكسيد المنغنيز", nameEn: "Manganese Dioxide", formula: "MnO₂", state: "solid", color: "#1c1917", category: "catalyst", emoji: "⚫", danger: "caution" },
  { id: "pt", nameAr: "بلاتين (محفّز)", nameEn: "Platinum (Catalyst)", formula: "Pt", state: "solid", color: "#e2e8f0", category: "catalyst", emoji: "✨", danger: "safe" },

  // — عضوية / Organic —
  { id: "sugar", nameAr: "سكر", nameEn: "Sugar", formula: "C₁₂H₂₂O₁₁", state: "solid", color: "#fef9c3", category: "organic", emoji: "🍬", danger: "safe" },
  { id: "ethanol", nameAr: "إيثانول", nameEn: "Ethanol", formula: "C₂H₅OH", state: "liquid", color: "#fefce8", category: "organic", emoji: "🍶", danger: "caution", density: 0.79 },
  { id: "kmno4", nameAr: "برمنغنات البوتاسيوم", nameEn: "Potassium Permanganate", formula: "KMnO₄", state: "solid", color: "#7c2d12", category: "salt", emoji: "🟣", danger: "danger" },
  { id: "h2o2", nameAr: "بيروكسيد الهيدروجين", nameEn: "Hydrogen Peroxide", formula: "H₂O₂", state: "liquid", color: "#dbeafe", category: "organic", emoji: "💧", danger: "caution" },
  { id: "carbon", nameAr: "فحم (كربون)", nameEn: "Carbon (Charcoal)", formula: "C", state: "solid", color: "#1c1917", category: "nonmetal", emoji: "⬛", danger: "safe" },
];

// خريطة سريعة للوصول بالـ id
export const MATERIAL_MAP: Record<string, Material> = Object.fromEntries(
  MATERIALS.map((m) => [m.id, m])
);

export const CATEGORY_COLORS: Record<MaterialCategory, string> = {
  acid: "#fbbf24",
  base: "#818cf8",
  metal: "#94a3b8",
  salt: "#60a5fa",
  gas: "#7dd3fc",
  organic: "#86efac",
  water: "#38bdf8",
  nonmetal: "#f472b6",
  oxide: "#fb923c",
  catalyst: "#c084fc",
};

export const CATEGORY_LABELS_AR: Record<MaterialCategory, string> = {
  acid: "حمض",
  base: "قاعدة",
  metal: "فلز",
  salt: "ملح",
  gas: "غاز",
  organic: "عضوي",
  water: "ماء",
  nonmetal: "لا فلز",
  oxide: "أكسيد",
  catalyst: "محفّز",
};

export const CATEGORY_LABELS_EN: Record<MaterialCategory, string> = {
  acid: "Acid",
  base: "Base",
  metal: "Metal",
  salt: "Salt",
  gas: "Gas",
  organic: "Organic",
  water: "Water",
  nonmetal: "Non-metal",
  oxide: "Oxide",
  catalyst: "Catalyst",
};

export const DANGER_LABELS_AR = {
  safe: "آمن",
  caution: "حذر",
  danger: "خطر",
};

export const DANGER_COLORS = {
  safe: "#2ed573",
  caution: "#ffa502",
  danger: "#ff4757",
};
