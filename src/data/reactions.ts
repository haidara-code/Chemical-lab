// ============================================================
//  قاعدة التفاعلات — Reactions Database (النسخة المحسّنة)
//  60+ تفاعل مع معادلات موزونة وتصنيف نوع التفاعل
// ============================================================

import { MATERIAL_MAP } from "./materials";

export type ReactionType = "success" | "none" | "dangerous";

export type VisualEffect =
  | "color_change"
  | "bubbles"
  | "precipitate"
  | "explosion"
  | "smoke"
  | "flame"
  | "dissolve"
  | "crystallize"
  | "evaporate"
  | "glow"
  | "sparks"
  | "fizz"
  | "mist";

// تصنيف نوع التفاعل الكيميائي
export type ChemistryType =
  | "combination"          // اتحاد
  | "decomposition"        // تحلل
  | "single_displacement"  // إزاحة أحادية
  | "double_displacement"  // تبادل مزدوج
  | "combustion"           // احتراق
  | "neutralization"       // تعادل
  | "redox"                // أكسدة واختزال
  | "physical"             // فيزيائي
  | "catalytic";           // تحفيز

export interface ReactionResult {
  type: ReactionType;
  effects: VisualEffect[];
  productColor?: string;       // resulting liquid color
  precipitateColor?: string;   // solid formed
  intensity: number;           // 0-100 how dramatic
}

export interface Reaction {
  id: string;
  reactants: string[];            // material ids required
  minTemp?: number;               // minimum temperature °C needed
  catalyst?: string;              // optional catalyst id
  products?: string[];            // material ids produced (if known)
  productNamesAr: string;         // human-readable products (Ar)
  productNamesEn: string;         // human-readable products (En)
  equation: string;               // balanced chemical equation
  chemistryType: ChemistryType;   // type of reaction
  result: ReactionResult;
  explanationAr: string;
  explanationEn: string;
  xp: number;
  badgeId?: string;
  safetyNoteAr?: string;
  safetyNoteEn?: string;
  tags?: string[];                // searchable tags
}

export const CHEMISTRY_TYPE_LABELS_AR: Record<ChemistryType, string> = {
  combination: "اتحاد (Synthesis)",
  decomposition: "تحلل (Decomposition)",
  single_displacement: "إزاحة أحادية",
  double_displacement: "تبادل مزدوج",
  combustion: "احتراق (Combustion)",
  neutralization: "تعادل (Neutralization)",
  redox: "أكسدة واختزال (Redox)",
  physical: "تفاعل فيزيائي",
  catalytic: "تحفيز (Catalytic)",
};

export const CHEMISTRY_TYPE_LABELS_EN: Record<ChemistryType, string> = {
  combination: "Synthesis",
  decomposition: "Decomposition",
  single_displacement: "Single Displacement",
  double_displacement: "Double Displacement",
  combustion: "Combustion",
  neutralization: "Neutralization",
  redox: "Redox",
  physical: "Physical Change",
  catalytic: "Catalytic",
};

export const CHEMISTRY_TYPE_COLORS: Record<ChemistryType, string> = {
  combination: "#2ed573",
  decomposition: "#ffa502",
  single_displacement: "#00e5ff",
  double_displacement: "#7c4dff",
  combustion: "#ff4757",
  neutralization: "#a3e635",
  redox: "#fb7185",
  physical: "#94a3b8",
  catalytic: "#c084fc",
};

export const REACTIONS: Reaction[] = [
  // ============ اتحاد / Combination ============
  {
    id: "water_formation",
    reactants: ["h2", "o2"],
    products: ["water"],
    productNamesAr: "ماء (H₂O) + طاقة حرارية",
    productNamesEn: "Water (H₂O) + thermal energy",
    equation: "2H₂ + O₂ → 2H₂O",
    chemistryType: "combination",
    result: { type: "success", effects: ["flame", "explosion", "glow"], productColor: "#38bdf8", intensity: 90 },
    explanationAr: "يتحد غاز الهيدروجين مع الأكسجين في تفاعل طارد للحرارة شديد ينتج الماء. هذا التفاعل هو ما يُستخدم في وقود الصواريخ!",
    explanationEn: "Hydrogen gas combines with oxygen in a highly exothermic reaction that produces water. This reaction is used in rocket fuel!",
    xp: 50,
    badgeId: "first_explosion",
    safetyNoteAr: "تفاعل شديد الانفجار — في الحقيقة يُستخدم كوقود للصواريخ!",
    safetyNoteEn: "Highly explosive reaction — used as rocket fuel in reality!",
    tags: ["gas", "explosive", "exothermic"],
  },
  {
    id: "mg_burn",
    reactants: ["magnesium", "o2"],
    products: ["mgo"],
    productNamesAr: "أكسيد المغنيسيوم + ضوء ساطع أبيض",
    productNamesEn: "Magnesium oxide + brilliant white light",
    equation: "2Mg + O₂ → 2MgO",
    chemistryType: "combination",
    result: { type: "success", effects: ["flame", "glow", "smoke", "sparks"], productColor: "#ffffff", intensity: 80 },
    explanationAr: "يحترق المغنيسيوم في الأكسجين بضوء أبيض ساطع جدًا! هذا هو الضوء المستخدم في أشرطة التصوير القديمة والصواريخ الإضاءة.",
    explanationEn: "Magnesium burns in oxygen with a very bright white light! This is the light used in old flashbulbs and illumination flares.",
    xp: 40,
    badgeId: "first_explosion",
    tags: ["metal", "combustion", "light"],
  },
  {
    id: "iron_oxygen",
    reactants: ["iron", "o2"],
    minTemp: 150,
    products: ["fe2o3"],
    productNamesAr: "أكسيد الحديد (Fe₂O₃)",
    productNamesEn: "Iron Oxide (Fe₂O₃)",
    equation: "4Fe + 3O₂ → 2Fe₂O₃",
    chemistryType: "combination",
    result: { type: "success", effects: ["color_change", "sparks"], productColor: "#9a3412", intensity: 60 },
    explanationAr: "الحديد يتحد مع الأكسجين ببطء عند الحرارة العالية مكوّنًا أكسيد الحديد — هذا هو الصدأ! تسريع العملية بالحرارة يعطي شررًا.",
    explanationEn: "Iron combines with oxygen slowly at high temperature forming iron oxide — this is rust! Accelerating with heat produces sparks.",
    xp: 35,
    tags: ["metal", "oxide", "rust"],
  },
  {
    id: "rust_formation",
    reactants: ["iron", "water", "o2"],
    products: ["fe2o3"],
    productNamesAr: "صدأ الحديد (أكسيد الحديد المائي)",
    productNamesEn: "Iron rust (hydrated iron oxide)",
    equation: "4Fe + 3O₂ + 6H₂O → 4Fe(OH)₃",
    chemistryType: "redox",
    result: { type: "success", effects: ["color_change", "dissolve"], productColor: "#9a3412", intensity: 40 },
    explanationAr: "الصدأ يتكون ببطء عندما يتعرض الحديد للهواء والرطوبة معًا. هذا تآكل يكلف العالم مليارات الدولارات سنويًا!",
    explanationEn: "Rust forms slowly when iron is exposed to both air and moisture. This corrosion costs the world billions of dollars annually!",
    xp: 30,
    tags: ["metal", "corrosion", "slow"],
  },
  {
    id: "carbon_burn",
    reactants: ["carbon", "o2"],
    minTemp: 100,
    products: ["co2"],
    productNamesAr: "ثاني أكسيد الكربون + طاقة",
    productNamesEn: "Carbon dioxide + energy",
    equation: "C + O₂ → CO₂",
    chemistryType: "combustion",
    result: { type: "success", effects: ["flame", "smoke", "glow"], productColor: "#94a3b8", intensity: 65 },
    explanationAr: "احتراق الفحم (الكربون) في الأكسجين ينتج ثاني أكسيد الكربون والطاقة. أساس محطات الطاقة والنار!",
    explanationEn: "Burning charcoal (carbon) in oxygen produces carbon dioxide and energy. The basis of power plants and fire!",
    xp: 30,
    tags: ["combustion", "fuel"],
  },
  {
    id: "ammonia_formation",
    reactants: ["n2", "h2"],
    minTemp: 400,
    catalyst: "pt",
    products: ["nh3"],
    productNamesAr: "الأمونيا (NH₃)",
    productNamesEn: "Ammonia (NH₃)",
    equation: "N₂ + 3H₂ → 2NH₃",
    chemistryType: "catalytic",
    result: { type: "success", effects: ["color_change", "mist"], productColor: "#a5f3fc", intensity: 55 },
    explanationAr: "عملية هابر-بوش: يتحد النيتروجين مع الهيدروجين بوجود محفّز وحرارة عالية لإنتاج الأمونيا — أساس الأسمدة العالمية!",
    explanationEn: "Haber-Bosch process: nitrogen combines with hydrogen using a catalyst and high heat to produce ammonia — the basis of global fertilizers!",
    xp: 45,
    badgeId: "catalyst_master",
    tags: ["gas", "catalyst", "industrial"],
  },
  {
    id: "calcium_oxide",
    reactants: ["caco3"],
    minTemp: 825,
    products: ["cao", "co2"],
    productNamesAr: "أكسيد الكالسيوم + ثاني أكسيد الكربون",
    productNamesEn: "Calcium oxide + Carbon dioxide",
    equation: "CaCO₃ → CaO + CO₂",
    chemistryType: "decomposition",
    result: { type: "success", effects: ["smoke", "color_change"], productColor: "#f5f5f4", intensity: 50 },
    explanationAr: "تكليس الحجر الجيري (كربونات الكالسيوم) عند حرارة عالية ينتج الجير الحي وغاز CO₂. أساس صناعة الأسمنت!",
    explanationEn: "Calcining limestone (calcium carbonate) at high temperature produces quicklime and CO₂ gas. Basis of cement industry!",
    xp: 35,
    tags: ["decomposition", "industrial", "cement"],
  },

  // ============ إزاحة أحادية / Single Displacement ============
  {
    id: "cuso4_iron",
    reactants: ["cuso4", "iron"],
    products: ["copper"],
    productNamesAr: "نحاس معدني + كبريتات الحديد",
    productNamesEn: "Copper metal + Iron Sulfate",
    equation: "Fe + CuSO₄ → FeSO₄ + Cu",
    chemistryType: "single_displacement",
    result: { type: "success", effects: ["color_change", "precipitate"], productColor: "#16a34a", precipitateColor: "#ea580c", intensity: 55 },
    explanationAr: "الحديد أكثر نشاطًا من النحاس، فيُزيحه من محلوله: المحلول الأزرق يتحول إلى أخضر (كبريتات الحديد) ويترسب النحاس على شكل صلب بني محمر!",
    explanationEn: "Iron is more reactive than copper, so it displaces it from solution: the blue solution turns green (iron sulfate) and copper deposits as a reddish-brown solid!",
    xp: 35,
    tags: ["metal", "displacement", "colorful"],
  },
  {
    id: "zinc_cuso4",
    reactants: ["zinc", "cuso4"],
    products: ["copper"],
    productNamesAr: "نحاس معدني + كبريتات الزنك",
    productNamesEn: "Copper metal + Zinc Sulfate",
    equation: "Zn + CuSO₄ → ZnSO₄ + Cu",
    chemistryType: "single_displacement",
    result: { type: "success", effects: ["color_change", "precipitate"], productColor: "#a3a3a3", precipitateColor: "#ea580c", intensity: 50 },
    explanationAr: "الزنك أكثر نشاطًا من النحاس، فيُزيحه: المحلول الأزرق يصبح عديم اللون (كبريتات الزنك) ويترسب النحاس على الزنك!",
    explanationEn: "Zinc is more reactive than copper, so it displaces it: the blue solution becomes colorless (zinc sulfate) and copper deposits on the zinc!",
    xp: 35,
    tags: ["metal", "displacement"],
  },
  {
    id: "zinc_acid",
    reactants: ["zinc", "hcl"],
    products: ["h2"],
    productNamesAr: "غاز الهيدروجين + كلوريد الزنك",
    productNamesEn: "Hydrogen gas + Zinc Chloride",
    equation: "Zn + 2HCl → ZnCl₂ + H₂↑",
    chemistryType: "single_displacement",
    result: { type: "success", effects: ["bubbles", "fizz"], productColor: "#fbbf24", intensity: 50 },
    explanationAr: "يذوب الزنك في حمض الهيدروكلوريك مطلقًا فقاعات غاز الهيدروجين. يمكنك جمع الغاز وإشعاله فيسمع صوت 'فرقع'!",
    explanationEn: "Zinc dissolves in hydrochloric acid releasing bubbles of hydrogen gas. You can collect the gas and ignite it for a 'pop' sound!",
    xp: 25,
    tags: ["metal", "acid", "gas"],
  },
  {
    id: "iron_acid",
    reactants: ["iron", "hcl"],
    products: ["h2"],
    productNamesAr: "غاز الهيدروجين + كلوريد الحديد",
    productNamesEn: "Hydrogen gas + Iron Chloride",
    equation: "Fe + 2HCl → FeCl₂ + H₂↑",
    chemistryType: "single_displacement",
    result: { type: "success", effects: ["bubbles", "color_change", "fizz"], productColor: "#84cc16", intensity: 45 },
    explanationAr: "الحديد يذوب ببطء في حمض الهيدروكلوريك منتجًا غاز الهيدروجين ومحلولًا أخضر/أصفر من كلوريد الحديدوز.",
    explanationEn: "Iron slowly dissolves in hydrochloric acid producing hydrogen gas and a green/yellow iron(II) chloride solution.",
    xp: 25,
    tags: ["metal", "acid", "gas"],
  },
  {
    id: "aluminum_naoh",
    reactants: ["aluminum", "naoh", "water"],
    products: ["h2"],
    productNamesAr: "غاز الهيدروجين + ألومينات الصوديوم",
    productNamesEn: "Hydrogen gas + Sodium Aluminate",
    equation: "2Al + 2NaOH + 2H₂O → 2NaAlO₂ + 3H₂↑",
    chemistryType: "redox",
    result: { type: "success", effects: ["bubbles", "fizz", "dissolve"], productColor: "#e0e7ff", intensity: 55 },
    explanationAr: "الألمنيوم فلز منكّر (amphoteric) — يتفاعل مع الأحماض والقواعد معًا! مع القاعدة يطلق غاز الهيدروجين.",
    explanationEn: "Aluminum is an amphoteric metal — reacts with both acids and bases! With a base it releases hydrogen gas.",
    xp: 40,
    tags: ["metal", "base", "amphoteric"],
  },

  // ============ تبادل مزدوج / Double Displacement ============
  {
    id: "cuso4_naoh",
    reactants: ["cuso4", "naoh"],
    productNamesAr: "ترسب أزرق من هيدروكسيد النحاس",
    productNamesEn: "Blue precipitate of Copper Hydroxide",
    equation: "CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄",
    chemistryType: "double_displacement",
    result: { type: "success", effects: ["precipitate"], productColor: "#1e40af", precipitateColor: "#1d4ed8", intensity: 60 },
    explanationAr: "عند خلط كبريتات النحاس الزرقاء مع هيدروكسيد الصوديوم، يتكوّن ترسب صلب أزرق جميل من هيدروكسيد النحاس. هذا مثال على تفاعل التبادل المزدوج!",
    explanationEn: "Mixing blue copper sulfate with sodium hydroxide forms a beautiful blue solid precipitate of copper hydroxide. This is a double displacement reaction!",
    xp: 30,
    tags: ["precipitate", "colorful", "blue"],
  },
  {
    id: "fecl3_naoh",
    reactants: ["fecl3", "naoh"],
    productNamesAr: "ترسب بني محمر من هيدروكسيد الحديد",
    productNamesEn: "Reddish-brown precipitate of Iron Hydroxide",
    equation: "FeCl₃ + 3NaOH → Fe(OH)₃↓ + 3NaCl",
    chemistryType: "double_displacement",
    result: { type: "success", effects: ["precipitate"], productColor: "#7c2d12", precipitateColor: "#9a3412", intensity: 55 },
    explanationAr: "كلوريد الحديديك + هيدروكسيد الصوديوم = ترسب بني محمر جميل من هيدروكسيد الحديد (III). اللون مميز جدًا!",
    explanationEn: "Iron(III) chloride + sodium hydroxide = a beautiful reddish-brown precipitate of iron(III) hydroxide. Very distinctive color!",
    xp: 30,
    tags: ["precipitate", "colorful"],
  },
  {
    id: "silver_chloride",
    reactants: ["agno3", "nacl"],
    productNamesAr: "ترسب أبيض من كلوريد الفضة",
    productNamesEn: "White precipitate of Silver Chloride",
    equation: "AgNO₃ + NaCl → AgCl↓ + NaNO₃",
    chemistryType: "double_displacement",
    result: { type: "success", effects: ["precipitate"], productColor: "#f3f4f6", precipitateColor: "#e5e7eb", intensity: 45 },
    explanationAr: "نترات الفضة + ملح الطعام = ترسب أبيض كثيف من كلوريد الفضة. هذا التفاعل يُستخدم في التصوير الفوتوغرافي القديم!",
    explanationEn: "Silver nitrate + table salt = a dense white precipitate of silver chloride. This reaction was used in old-fashioned photography!",
    xp: 30,
    tags: ["precipitate", "photography"],
  },
  {
    id: "lead_iodide",
    reactants: ["pbno3", "ki"],
    productNamesAr: "ترسب ذهبي/أصفر من يوديد الرصاص",
    productNamesEn: "Golden/yellow precipitate of Lead Iodide",
    equation: "Pb(NO₃)₂ + 2KI → PbI₂↓ + 2KNO₃",
    chemistryType: "double_displacement",
    result: { type: "success", effects: ["precipitate", "color_change"], productColor: "#fbbf24", precipitateColor: "#eab308", intensity: 65 },
    explanationAr: "نترات الرصاص + يوديد البوتاسيوم = ترسب أصفر ذهبي مذهل يُسمى 'المطر الذهبي'! أحد أجمل التفاعلات في الكيمياء!",
    explanationEn: "Lead nitrate + potassium iodide = a stunning golden-yellow precipitate called 'golden rain'! One of the most beautiful reactions in chemistry!",
    xp: 40,
    badgeId: "color_master",
    tags: ["precipitate", "colorful", "golden", "beautiful"],
  },
  {
    id: "dichromate_lead",
    reactants: ["k2cr2o7", "pbno3"],
    productNamesAr: "ترسب أصفر من كرومات الرصاص",
    productNamesEn: "Yellow precipitate of Lead Chromate",
    equation: "K₂Cr₂O₇ + 2Pb(NO₃)₂ → 2PbCrO₄↓ + 2KNO₃",
    chemistryType: "double_displacement",
    result: { type: "success", effects: ["precipitate", "color_change"], productColor: "#eab308", precipitateColor: "#ca8a04", intensity: 55 },
    explanationAr: "ثنائي كرومات البوتاسيوم + نترات الرصاص = ترسب أصفر زاهٍ من كرومات الرصاص — كان يُستخدم صباغًا أصفر!",
    explanationEn: "Potassium dichromate + lead nitrate = a vivid yellow precipitate of lead chromate — used as a yellow pigment!",
    xp: 35,
    safetyNoteAr: "مركبات الرصاص والكروم سامة — للتعليم فقط!",
    safetyNoteEn: "Lead and chromium compounds are toxic — educational use only!",
    tags: ["precipitate", "colorful", "toxic"],
  },

  // ============ تعادل / Neutralization ============
  {
    id: "neutralization",
    reactants: ["hcl", "naoh"],
    products: ["nacl", "water"],
    productNamesAr: "ملح الطعام (NaCl) + ماء",
    productNamesEn: "Table Salt (NaCl) + Water",
    equation: "HCl + NaOH → NaCl + H₂O",
    chemistryType: "neutralization",
    result: { type: "success", effects: ["color_change", "mist"], productColor: "#f8fafc", intensity: 30 },
    explanationAr: "تفاعل التعادل: حمض + قاعدة = ملح + ماء. هنا ينتج ملح الطعام العادي الذي نأكله! حرارة التفاعل ترتفع قليلًا.",
    explanationEn: "Neutralization reaction: acid + base = salt + water. Here it produces ordinary table salt! The reaction releases some heat.",
    xp: 35,
    badgeId: "salt_maker",
    tags: ["acid", "base", "salt"],
  },
  {
    id: "caoh2_acid",
    reactants: ["caoh2", "hcl"],
    products: ["water"],
    productNamesAr: "ماء + كلوريد الكالسيوم",
    productNamesEn: "Water + Calcium Chloride",
    equation: "Ca(OH)₂ + 2HCl → CaCl₂ + 2H₂O",
    chemistryType: "neutralization",
    result: { type: "success", effects: ["color_change"], productColor: "#f1f5f9", intensity: 25 },
    explanationAr: "تعادل آخر: الجير المطفأ (قاعدة) + حمض = ملح + ماء. يستخدم في معالجة التربة الحمضية!",
    explanationEn: "Another neutralization: slaked lime (base) + acid = salt + water. Used to treat acidic soil!",
    xp: 25,
    badgeId: "salt_maker",
    tags: ["acid", "base", "soil"],
  },
  {
    id: "hcl_koh",
    reactants: ["hcl", "koh"],
    products: ["water"],
    productNamesAr: "ماء + كلوريد البوتاسيوم",
    productNamesEn: "Water + Potassium Chloride",
    equation: "HCl + KOH → KCl + H₂O",
    chemistryType: "neutralization",
    result: { type: "success", effects: ["color_change"], productColor: "#ddd6fe", intensity: 28 },
    explanationAr: "حمض الهيدروكلوريك + هيدروكسيد البوتاسيوم = كلوريد البوتاسيوم + ماء. كلوريد البوتاسيوم بديل لملح الطعام لمرضى ضغط الدم!",
    explanationEn: "Hydrochloric acid + potassium hydroxide = potassium chloride + water. KCl is a table salt substitute for blood pressure patients!",
    xp: 25,
    tags: ["acid", "base", "salt"],
  },
  {
    id: "nitric_neutral",
    reactants: ["hno3", "naoh"],
    products: ["water"],
    productNamesAr: "ماء + نترات الصوديوم",
    productNamesEn: "Water + Sodium Nitrate",
    equation: "HNO₃ + NaOH → NaNO₃ + H₂O",
    chemistryType: "neutralization",
    result: { type: "success", effects: ["color_change", "mist"], productColor: "#fef3c7", intensity: 30 },
    explanationAr: "حمض النيتريك + هيدروكسيد الصوديوم = نترات الصوديوم + ماء. نترات الصوديوم سماد طبيعي قوي!",
    explanationEn: "Nitric acid + sodium hydroxide = sodium nitrate + water. Sodium nitrate is a powerful natural fertilizer!",
    xp: 28,
    tags: ["acid", "base", "fertilizer"],
  },

  // ============ تفاعلات الأحماض مع الكربونات ============
  {
    id: "acid_bicarbonate",
    reactants: ["hcl", "nahco3"],
    products: ["co2"],
    productNamesAr: "غاز ثاني أكسيد الكربون + ماء + ملح",
    productNamesEn: "Carbon dioxide gas + Water + Salt",
    equation: "HCl + NaHCO₃ → NaCl + H₂O + CO₂↑",
    chemistryType: "neutralization",
    result: { type: "success", effects: ["bubbles", "smoke", "fizz"], productColor: "#fbbf24", intensity: 55 },
    explanationAr: "الحمض + البيكربونات = رغوة وفقاعات غاز CO₂. هذا هو نفس التفاعل الذي يجعل الكيك يرتفع ويصبح هشًا!",
    explanationEn: "Acid + bicarbonate = foam and CO₂ gas bubbles. This is the same reaction that makes cakes rise and become fluffy!",
    xp: 25,
    badgeId: "acid_expert",
    tags: ["acid", "carbonate", "gas", "baking"],
  },
  {
    id: "vinegar_baking",
    reactants: ["acetic", "nahco3"],
    products: ["co2"],
    productNamesAr: "غاز ثاني أكسيد الكربون + ماء + خلات الصوديوم",
    productNamesEn: "Carbon dioxide gas + Water + Sodium Acetate",
    equation: "CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂↑",
    chemistryType: "neutralization",
    result: { type: "success", effects: ["bubbles", "fizz"], productColor: "#d9f99d", intensity: 40 },
    explanationAr: "خل + بيكربونات الصوديوم = بركان الفقاعات الشهير! هذا تفاعل آمن يمكنك تجربته في المنزل. الغاز المنطلق هو ثاني أكسيد الكربون.",
    explanationEn: "Vinegar + sodium bicarbonate = the famous bubble volcano! This is a safe reaction you can try at home. The released gas is carbon dioxide.",
    xp: 20,
    tags: ["safe", "home", "volcano"],
  },
  {
    id: "caco3_acid",
    reactants: ["caco3", "hcl"],
    products: ["co2"],
    productNamesAr: "غاز CO₂ + ماء + كلوريد الكالسيوم",
    productNamesEn: "CO₂ gas + Water + Calcium Chloride",
    equation: "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑",
    chemistryType: "neutralization",
    result: { type: "success", effects: ["bubbles", "fizz"], productColor: "#fbbf24", intensity: 45 },
    explanationAr: "الحجر الجيري (كربونات الكالسيوم) يتفاعل مع الأحماض منتجًا فقاعات غاز CO₂. هذا سبب تآكل التماثيل الحجرية بالمطر الحمضي!",
    explanationEn: "Limestone (calcium carbonate) reacts with acids producing CO₂ gas bubbles. This is why acid rain erodes stone statues!",
    xp: 30,
    tags: ["acid", "carbonate", "erosion"],
  },
  {
    id: "citric_baking",
    reactants: ["citric", "nahco3"],
    products: ["co2"],
    productNamesAr: "غاز CO₂ + ماء + سيترات الصوديوم",
    productNamesEn: "CO₂ gas + Water + Sodium Citrate",
    equation: "C₆H₈O₇ + 3NaHCO₃ → Na₃C₆H₅O₇ + 3H₂O + 3CO₂↑",
    chemistryType: "neutralization",
    result: { type: "success", effects: ["bubbles", "fizz"], productColor: "#fde047", intensity: 42 },
    explanationAr: "حمض الستريك (الليمون) + بيكربونات الصوديوم = فقاعات منعشة! أساس مشروبات الصودا الفوّارة!",
    explanationEn: "Citric acid (lemon) + sodium bicarbonate = refreshing bubbles! The basis of fizzy soda drinks!",
    xp: 22,
    tags: ["safe", "food", "fizzy"],
  },

  // ============ تفاعلات الفلزات النشطة مع الماء ============
  {
    id: "sodium_water",
    reactants: ["sodium", "water"],
    products: ["h2"],
    productNamesAr: "غاز هيدروجين + هيدروكسيد الصوديوم",
    productNamesEn: "Hydrogen gas + Sodium Hydroxide",
    equation: "2Na + 2H₂O → 2NaOH + H₂↑",
    chemistryType: "single_displacement",
    result: { type: "dangerous", effects: ["flame", "explosion", "bubbles", "glow"], productColor: "#e0e7ff", intensity: 85 },
    explanationAr: "الصوديوم فلز شديد النشاط يتفاعل بعنف مع الماء، مُنتجًا غاز الهيدروجين الذي قد يشتعل، ومحلولًا قلويًا. كلما نزل الصوديوم على الماء رأيت شررًا ولهبًا!",
    explanationEn: "Sodium is a highly reactive metal that reacts violently with water, producing hydrogen gas that may ignite, and an alkaline solution.",
    xp: 40,
    badgeId: "first_explosion",
    safetyNoteAr: "لا تجرّب هذا في المنزل! الصوديوم يشتعل فوق الماء.",
    safetyNoteEn: "Do not try this at home! Sodium catches fire on water.",
    tags: ["metal", "explosive", "dangerous"],
  },
  {
    id: "potassium_water",
    reactants: ["potassium", "water"],
    products: ["h2"],
    productNamesAr: "غاز هيدروجين + هيدروكسيد البوتاسيوم + لهب بنفسجي",
    productNamesEn: "Hydrogen gas + Potassium Hydroxide + purple flame",
    equation: "2K + 2H₂O → 2KOH + H₂↑",
    chemistryType: "single_displacement",
    result: { type: "dangerous", effects: ["flame", "explosion", "bubbles", "glow"], productColor: "#c084fc", intensity: 95 },
    explanationAr: "البوتاسيوم أكثر نشاطًا من الصوديوم! يتفاعل مع الماء بلهب بنفسجي مميز بسبب طيف البوتاسيوم. شاهد الانفجار الآمن!",
    explanationEn: "Potassium is even more reactive than sodium! It reacts with water with a distinctive purple flame due to potassium's spectrum.",
    xp: 45,
    badgeId: "first_explosion",
    safetyNoteAr: "البوتاسيوم خطير جدًا — يشتعل فورًا عند ملامسة الماء!",
    safetyNoteEn: "Potassium is extremely dangerous — it ignites immediately upon contact with water!",
    tags: ["metal", "explosive", "purple"],
  },
  {
    id: "calcium_water",
    reactants: ["calcium", "water"],
    products: ["h2"],
    productNamesAr: "غاز هيدروجين + هيدروكسيد الكالسيوم",
    productNamesEn: "Hydrogen gas + Calcium Hydroxide",
    equation: "Ca + 2H₂O → Ca(OH)₂ + H₂↑",
    chemistryType: "single_displacement",
    result: { type: "success", effects: ["bubbles", "fizz", "color_change"], productColor: "#f1f5f9", intensity: 50 },
    explanationAr: "الكالسيوم يتفاعل مع الماء ببطء أكثر من الصوديوم، مطلقًا غاز الهيدروجين ومكوّنًا الجير المطفأ (هيدروكسيد الكالسيوم). المحلول يعكر!",
    explanationEn: "Calcium reacts with water more slowly than sodium, releasing hydrogen gas and forming slaked lime (calcium hydroxide). The solution turns cloudy!",
    xp: 30,
    tags: ["metal", "water"],
  },
  {
    id: "sodium_acid",
    reactants: ["sodium", "hcl"],
    products: ["h2"],
    productNamesAr: "انفجار عنيف + غاز هيدروجين",
    productNamesEn: "Violent explosion + Hydrogen gas",
    equation: "2Na + 2HCl → 2NaCl + H₂↑",
    chemistryType: "single_displacement",
    result: { type: "dangerous", effects: ["explosion", "flame", "bubbles"], productColor: "#fbbf24", intensity: 100 },
    explanationAr: "الصوديوم + حمض = انفجار عنيف جدًا! التفاعل أسرع وأخطر من الصوديوم مع الماء. لا تجرّب هذا أبدًا في الحقيقة!",
    explanationEn: "Sodium + acid = extremely violent explosion! The reaction is faster and more dangerous than sodium with water. Never try this in reality!",
    xp: 50,
    badgeId: "first_explosion",
    safetyNoteAr: "تفاعل شديد الانفجار — للأغراض التعليمية فقط!",
    safetyNoteEn: "Highly explosive reaction — for educational purposes only!",
    tags: ["metal", "acid", "explosive", "dangerous"],
  },
  {
    id: "potassium_acid",
    reactants: ["potassium", "hcl"],
    products: ["h2"],
    productNamesAr: "انفجار عنيف جدًا + لهب بنفسجي + هيدروجين",
    productNamesEn: "Extremely violent explosion + purple flame + Hydrogen",
    equation: "2K + 2HCl → 2KCl + H₂↑",
    chemistryType: "single_displacement",
    result: { type: "dangerous", effects: ["explosion", "flame", "glow", "bubbles"], productColor: "#c084fc", intensity: 100 },
    explanationAr: "البوتاسيوم مع الحمض = كارثة! انفجار أعنف من أي تفاعل آخر في المختبر. شاهده بأمان في المحاكاة فقط!",
    explanationEn: "Potassium with acid = disaster! An explosion more violent than any other reaction in the lab. Watch it safely in simulation only!",
    xp: 60,
    badgeId: "first_explosion",
    safetyNoteAr: "أخطر تفاعل في المختبر — للمشاهدة في المحاكاة فقط!",
    safetyNoteEn: "Most dangerous reaction in the lab — for simulation viewing only!",
    tags: ["metal", "acid", "explosive", "dangerous"],
  },

  // ============ تفاعلات محفّزة / Catalytic ============
  {
    id: "h2o2_decompose",
    reactants: ["h2o2"],
    catalyst: "mno2",
    products: ["water", "o2"],
    productNamesAr: "ماء + غاز الأكسجين",
    productNamesEn: "Water + Oxygen gas",
    equation: "2H₂O₂ → 2H₂O + O₂↑ (with MnO₂ catalyst)",
    chemistryType: "catalytic",
    result: { type: "success", effects: ["bubbles", "fizz", "mist"], productColor: "#bfdbfe", intensity: 65 },
    explanationAr: "بيروكسيد الهيدروجين (ماء الأكسجين) يتحلل ببطء وحده، لكن بوجود محفّز ثاني أكسيد المنغنيز يتحلل فورًا مطلقًا غاز الأكسجين! 'فيل الفيل' الشهير!",
    explanationEn: "Hydrogen peroxide decomposes slowly alone, but with manganese dioxide catalyst it decomposes instantly releasing oxygen gas! The famous 'elephant toothpaste'!",
    xp: 45,
    badgeId: "catalyst_master",
    tags: ["catalyst", "gas", "decomposition"],
  },
  {
    id: "kmno4_glycerin",
    reactants: ["kmno4"],
    minTemp: 30,
    products: [],
    productNamesAr: "لهب بنفسجي + دخان (تفاعل تلقائي)",
    productNamesEn: "Purple flame + smoke (spontaneous reaction)",
    equation: "KMnO₄ + glycerin → spontaneous combustion",
    chemistryType: "redox",
    result: { type: "dangerous", effects: ["flame", "smoke", "glow", "sparks"], productColor: "#7c2d12", intensity: 75 },
    explanationAr: "برمنغنات البوتاسيوم مؤكسد قوي — عند ملامسته لمواد عضوية يحدث احتراق تلقائي! يستخدم لإشعال النار في ظروف الطوارئ.",
    explanationEn: "Potassium permanganate is a strong oxidizer — on contact with organic materials spontaneous combustion occurs! Used to ignite fires in emergencies.",
    xp: 40,
    safetyNoteAr: "تفاعل تلقائي خطير — قد يشتعل بدون إنذار!",
    safetyNoteEn: "Dangerous spontaneous reaction — may ignite without warning!",
    tags: ["oxidizer", "spontaneous", "dangerous"],
  },

  // ============ تفاعلات احتراق / Combustion ============
  {
    id: "ethanol_burn",
    reactants: ["ethanol", "o2"],
    minTemp: 20,
    products: ["co2"],
    productNamesAr: "ثاني أكسيد الكربون + ماء + طاقة",
    productNamesEn: "Carbon dioxide + Water + Energy",
    equation: "C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O",
    chemistryType: "combustion",
    result: { type: "success", effects: ["flame", "smoke", "glow"], productColor: "#fefce8", intensity: 60 },
    explanationAr: "يحترق الإيثانول (الكحول) في الأكسجين بلهب أزرق نظيف منتجًا CO₂ وماء وطاقة. هذا وقود متجدد!",
    explanationEn: "Ethanol (alcohol) burns in oxygen with a clean blue flame producing CO₂, water, and energy. This is a renewable fuel!",
    xp: 25,
    tags: ["combustion", "fuel", "alcohol"],
  },
  {
    id: "sugar_burn",
    reactants: ["sugar", "o2"],
    minTemp: 186,
    products: ["co2"],
    productNamesAr: "ثاني أكسيد الكربون + ماء + طاقة",
    productNamesEn: "Carbon dioxide + Water + Energy",
    equation: "C₁₂H₂₂O₁₁ + 12O₂ → 12CO₂ + 11H₂O",
    chemistryType: "combustion",
    result: { type: "success", effects: ["flame", "smoke", "color_change"], productColor: "#1c1917", intensity: 55 },
    explanationAr: "احتراق السكر الكامل ينتج CO₂ وماء. لكن السكر يحترق بصعوبة بدون محفّز — يحتاج حرارة عالية جدًا!",
    explanationEn: "Complete combustion of sugar produces CO₂ and water. But sugar burns with difficulty without a catalyst — needs very high heat!",
    xp: 25,
    tags: ["combustion", "organic"],
  },

  // ============ تحلل حراري / Thermal Decomposition ============
  {
    id: "caramelization",
    reactants: ["sugar"],
    minTemp: 160,
    productNamesAr: "كراميل بنّي",
    productNamesEn: "Brown caramel",
    equation: "C₁₂H₂₂O₁₁ → caramel (decomposition)",
    chemistryType: "decomposition",
    result: { type: "success", effects: ["color_change", "smoke"], productColor: "#92400e", intensity: 50 },
    explanationAr: "عند تسخين السكر فوق 160°م، يتحلل ويتحول لونه إلى البني الكراميلي اللذيذ الذي نعرفه في الحلويات!",
    explanationEn: "When sugar is heated above 160°C, it decomposes and turns into the delicious brown caramel we know from desserts!",
    xp: 15,
    tags: ["food", "caramel", "heat"],
  },
  {
    id: "caco3_decompose",
    reactants: ["caco3"],
    minTemp: 825,
    products: ["cao", "co2"],
    productNamesAr: "أكسيد الكالسيوم (جير حي) + CO₂",
    productNamesEn: "Calcium oxide (quicklime) + CO₂",
    equation: "CaCO₃ →(heat) CaO + CO₂↑",
    chemistryType: "decomposition",
    result: { type: "success", effects: ["smoke", "color_change"], productColor: "#f5f5f4", intensity: 45 },
    explanationAr: "عند تسخين الحجر الجيري فوق 825°م، يتحلل إلى الجير الحي وغاز CO₂. هذا أساس صناعة الأسمنت منذ آلاف السنين!",
    explanationEn: "When limestone is heated above 825°C, it decomposes into quicklime and CO₂ gas. This is the basis of cement production for thousands of years!",
    xp: 35,
    tags: ["decomposition", "industrial", "cement"],
  },
  {
    id: "agno3_light",
    reactants: ["agno3"],
    minTemp: 100,
    products: ["silver"],
    productNamesAr: "فضة معدنية + غاز NO₂ بني",
    productNamesEn: "Silver metal + brown NO₂ gas",
    equation: "2AgNO₃ →(heat) 2Ag + 2NO₂↑ + O₂↑",
    chemistryType: "decomposition",
    result: { type: "success", effects: ["color_change", "smoke", "glow"], productColor: "#78350f", intensity: 45 },
    explanationAr: "نترات الفضة حساسة للضوء والحرارة — تتحلل إلى فضة معدنية وغاز بني. لهذا كانت تُستخدم في الأفلام القديمة!",
    explanationEn: "Silver nitrate is sensitive to light and heat — it decomposes into silver metal and brown gas. That's why it was used in old film!",
    xp: 30,
    tags: ["decomposition", "photography", "silver"],
  },

  // ============ تفاعلات الأكسدة والاختزال / Redox ============
  {
    id: "h2so4_sugar",
    reactants: ["h2so4", "sugar"],
    productNamesAr: "عمود أسود من الكربون + بخار ماء",
    productNamesEn: "Black carbon column + water vapor",
    equation: "C₁₂H₂₂O₁₁ + H₂SO₄ → 12C + 11H₂O (dehydration)",
    chemistryType: "redox",
    result: { type: "dangerous", effects: ["smoke", "color_change", "explosion", "glow"], productColor: "#1c1917", precipitateColor: "#000000", intensity: 75 },
    explanationAr: "حمض الكبريتيك المركز يسحب الماء من السكر تاركًا الكربون الأسود فقط! يرتفع العمود الأسود كالأفعى. تفاعل dehydration مذهل!",
    explanationEn: "Concentrated sulfuric acid pulls water out of sugar leaving only black carbon! The black column rises like a snake. An amazing dehydration reaction!",
    xp: 45,
    safetyNoteAr: "حمض الكبريتيك المركز خطير جدًا — يسبب حروقًا شديدة!",
    safetyNoteEn: "Concentrated sulfuric acid is extremely dangerous — causes severe burns!",
    tags: ["dehydration", "black", "dangerous"],
  },
  {
    id: "copper_hno3",
    reactants: ["copper", "hno3"],
    products: [],
    productNamesAr: "نترات النحاس + غاز NO₂ بني سام",
    productNamesEn: "Copper nitrate + toxic brown NO₂ gas",
    equation: "Cu + 4HNO₃ → Cu(NO₃)₂ + 2NO₂↑ + 2H₂O",
    chemistryType: "redox",
    result: { type: "dangerous", effects: ["smoke", "color_change", "bubbles"], productColor: "#16a34a", precipitateColor: "#78350f", intensity: 70 },
    explanationAr: "النحاس لا يذوب في HCl لكنه يذوب في حمض النيتريك! يطلق غاز NO₂ بني سام جدًا. المحلول يصبح أخضر/أزرق!",
    explanationEn: "Copper doesn't dissolve in HCl but it dissolves in nitric acid! It releases very toxic brown NO₂ gas. The solution turns green/blue!",
    xp: 45,
    safetyNoteAr: "غاز NO₂ سام جدًا — لا تستنشقه أبدًا!",
    safetyNoteEn: "NO₂ gas is extremely toxic — never inhale it!",
    tags: ["metal", "acid", "toxic", "brown"],
  },
  {
    id: "copper_oxygen",
    reactants: ["copper", "o2"],
    minTemp: 300,
    products: ["cuo"],
    productNamesAr: "أكسيد النحاس الأسود",
    productNamesEn: "Black Copper Oxide",
    equation: "2Cu + O₂ →(heat) 2CuO",
    chemistryType: "combination",
    result: { type: "success", effects: ["color_change", "glow"], productColor: "#1e293b", intensity: 55 },
    explanationAr: "عند تسخين النحاس في الهواء، يتحد مع الأكسجين ويتغطى بطبقة سوداء من أكسيد النحاس. السطح الأسود تحت النحاس اللامع!",
    explanationEn: "When copper is heated in air, it combines with oxygen and forms a black layer of copper oxide. Black surface under the shiny copper!",
    xp: 30,
    tags: ["metal", "oxide", "heat"],
  },

  // ============ تفاعلات الغازات ============
  {
    id: "nh3_hcl",
    reactants: ["nh3", "hcl"],
    productNamesAr: "دخان أبيض من كلوريد الأمونيوم",
    productNamesEn: "White smoke of Ammonium Chloride",
    equation: "NH₃ + HCl → NH₄Cl (white smoke)",
    chemistryType: "combination",
    result: { type: "success", effects: ["smoke", "mist"], productColor: "#f3f4f6", intensity: 40 },
    explanationAr: "الأمونيا (غاز قاعدي) + حمض الهيدروكلوريك = دخان أبيض كثيف من كلوريد الأمونيوم. تجربة كلاسيكية في الكيمياء!",
    explanationEn: "Ammonia (basic gas) + hydrochloric acid = dense white smoke of ammonium chloride. A classic chemistry demonstration!",
    xp: 30,
    tags: ["gas", "smoke", "classic"],
  },
  {
    id: "nh3_water",
    reactants: ["nh3", "water"],
    products: [],
    productNamesAr: "محلول الأمونيا (نوشادر)",
    productNamesEn: "Ammonia solution (household ammonia)",
    equation: "NH₃ + H₂O → NH₄OH",
    chemistryType: "physical",
    result: { type: "success", effects: ["dissolve"], productColor: "#a5f3fc", intensity: 20 },
    explanationAr: "الأمونيا غاز يذوب بكثرة في الماء مكوّنًا محلولًا قاعديًا (النوشادر). يستخدم في التنظيف!",
    explanationEn: "Ammonia gas dissolves abundantly in water forming a basic solution (household ammonia). Used in cleaning!",
    xp: 15,
    tags: ["gas", "dissolve", "cleaning"],
  },
  {
    id: "hydrogen_burn",
    reactants: ["h2", "o2"],
    minTemp: 50,
    products: ["water"],
    productNamesAr: "ماء + طاقة (احتراق الهيدروجين)",
    productNamesEn: "Water + energy (hydrogen combustion)",
    equation: "2H₂ + O₂ →(spark) 2H₂O",
    chemistryType: "combustion",
    result: { type: "success", effects: ["flame", "explosion", "glow"], productColor: "#38bdf8", intensity: 85 },
    explanationAr: "احتراق الهيدروجين 'الفرقعة' الشهيرة! شرارة صغيرة تشعل الهيدروجين مع الأكسجين بـ 'POP' ويخرج الماء. اختبار الهيدروجين الكلاسيكي!",
    explanationEn: "The famous hydrogen 'pop' combustion! A small spark ignites hydrogen with oxygen with a 'POP' and water is produced. The classic hydrogen test!",
    xp: 35,
    tags: ["gas", "combustion", "test"],
  },
  {
    id: "chlorine_hydrogen",
    reactants: ["cl2", "h2"],
    minTemp: 50,
    products: [],
    productNamesAr: "حمض الهيدروكلوريك (انفجار)",
    productNamesEn: "Hydrochloric acid (explosion)",
    equation: "H₂ + Cl₂ →(light) 2HCl",
    chemistryType: "combination",
    result: { type: "dangerous", effects: ["explosion", "flame", "glow"], productColor: "#a3e635", intensity: 80 },
    explanationAr: "الهيدروجين + الكلور = انفجار عند التعرض للضوء! ينتج حمض الهيدروكلوريك. تفاعل حساس للضوء — أول تفاعل صور فوتوغرافية!",
    explanationEn: "Hydrogen + chlorine = explosion when exposed to light! Produces hydrochloric acid. A light-sensitive reaction — first photographic reaction!",
    xp: 45,
    safetyNoteAr: "الكلور غاز سام جدًا — للتعليم في المحاكاة فقط!",
    safetyNoteEn: "Chlorine is extremely toxic gas — educational simulation only!",
    tags: ["gas", "explosive", "light", "dangerous"],
  },

  // ============ تفاعلات فيزيائية / Physical ============
  {
    id: "sugar_dissolve",
    reactants: ["sugar", "water"],
    products: [],
    productNamesAr: "محلول سكري شفاف",
    productNamesEn: "Clear sugar solution",
    equation: "C₁₂H₂₂O₁₁(s) → C₁₂H₂₂O₁₁(aq)",
    chemistryType: "physical",
    result: { type: "success", effects: ["dissolve"], productColor: "#fef9c3", intensity: 15 },
    explanationAr: "السكر يذوب في الماء مكونًا محلولًا حلوًا. هذا تفاعل فيزيائي وليس كيميائيًا — يمكن استرجاع السكر بالتبخير!",
    explanationEn: "Sugar dissolves in water forming a sweet solution. This is a physical, not chemical, change — you can recover sugar by evaporation!",
    xp: 10,
    tags: ["physical", "dissolve", "safe"],
  },
  {
    id: "salt_dissolve",
    reactants: ["nacl", "water"],
    products: [],
    productNamesAr: "محلول ملحي",
    productNamesEn: "Salt solution",
    equation: "NaCl(s) → NaCl(aq)",
    chemistryType: "physical",
    result: { type: "success", effects: ["dissolve"], productColor: "#38bdf8", intensity: 12 },
    explanationAr: "الملح يذوب في الماء مكونًا محلولًا موصلًا للكهرباء. هذا المبدأ يُستخدم في استخلاص الكلور بالتحليل الكهربائي!",
    explanationEn: "Salt dissolves in water forming an electrically conductive solution. This principle is used to extract chlorine by electrolysis!",
    xp: 10,
    tags: ["physical", "dissolve", "safe"],
  },
  {
    id: "cuso4_dissolve",
    reactants: ["cuso4", "water"],
    products: [],
    productNamesAr: "محلول أزرق",
    productNamesEn: "Blue solution",
    equation: "CuSO₄(s) → CuSO₄(aq)",
    chemistryType: "physical",
    result: { type: "success", effects: ["dissolve", "color_change"], productColor: "#2563eb", intensity: 25 },
    explanationAr: "كبريتات النحاس البيضاء (لا مائية) تتحول إلى زرقاء عند ذوبانها في الماء. اللون الأزرق المميز يدل على وجود أيونات النحاس!",
    explanationEn: "White (anhydrous) copper sulfate turns blue when dissolved in water. The distinctive blue color indicates copper ions!",
    xp: 15,
    tags: ["physical", "dissolve", "blue"],
  },
  {
    id: "kmno4_dissolve",
    reactants: ["kmno4", "water"],
    products: [],
    productNamesAr: "محلول أرجواني غامق",
    productNamesEn: "Deep purple solution",
    equation: "KMnO₄(s) → KMnO₄(aq)",
    chemistryType: "physical",
    result: { type: "success", effects: ["dissolve", "color_change"], productColor: "#7c2d12", intensity: 35 },
    explanationAr: "برمنغنات البوتاسيوم تذوب في الماء لتعطي لونًا أرجوانيًا غامقًا وجميلًا. مادة مؤكسدة قوية تُستخدم في التعقيم!",
    explanationEn: "Potassium permanganate dissolves in water to give a beautiful deep purple color. A powerful oxidizer used in disinfection!",
    xp: 15,
    tags: ["physical", "dissolve", "purple"],
  },
  {
    id: "cocl2_water",
    reactants: ["cocl2", "water"],
    products: [],
    productNamesAr: "محلول وردي/أحمر",
    productNamesEn: "Pink/red solution",
    equation: "CoCl₂ + 6H₂O → [Co(H₂O)₆]Cl₂",
    chemistryType: "physical",
    result: { type: "success", effects: ["dissolve", "color_change"], productColor: "#f472b6", intensity: 30 },
    explanationAr: "كلوريد الكوبالت الأزرق يتحول إلى وردي عند إضافة الماء! يستخدم ككاشف للرطوبة — يتغير لونه حسب نسبة الماء في الجو!",
    explanationEn: "Blue cobalt chloride turns pink when water is added! Used as a humidity indicator — its color changes based on atmospheric moisture!",
    xp: 25,
    badgeId: "color_master",
    tags: ["physical", "colorful", "humidity"],
  },
  {
    id: "dry_ice_water",
    reactants: ["co2solid", "water"],
    products: [],
    productNamesAr: "ضباب كثيف + فقاعات",
    productNamesEn: "Dense fog + bubbles",
    equation: "CO₂(s) → CO₂(g) (sublimation)",
    chemistryType: "physical",
    result: { type: "success", effects: ["mist", "bubbles", "smoke"], productColor: "#e2e8f0", intensity: 50 },
    explanationAr: "الثلج الجاف (CO₂ صلب) يتسامى (يتحول من صلب إلى غاز مباشرة) في الماء مكونًا ضبابًا كثيفًا ساحرًا! يستخدم في المسرحيات والحفلات!",
    explanationEn: "Dry ice (solid CO₂) sublimates (turns directly from solid to gas) in water forming magical dense fog! Used in theater and parties!",
    xp: 30,
    badgeId: "color_master",
    tags: ["physical", "fog", "theater"],
  },

  // ============ لا تفاعل / No Reaction ============
  {
    id: "iron_copper_no",
    reactants: ["iron", "copper"],
    productNamesAr: "لا يحدث تفاعل",
    productNamesEn: "No reaction",
    equation: "Fe + Cu → no reaction",
    chemistryType: "physical",
    result: { type: "none", effects: [], intensity: 0 },
    explanationAr: "فلزان معًا بدون حمض أو حرارة لا يتفاعلان. جرّب إضافة حمض أو ماء!",
    explanationEn: "Two metals together without acid or heat don't react. Try adding acid or water!",
    xp: 5,
    tags: ["none"],
  },
  {
    id: "copper_hcl_no",
    reactants: ["copper", "hcl"],
    productNamesAr: "لا يحدث تفاعل — النحاس أقل نشاطًا من الهيدروجين",
    productNamesEn: "No reaction — copper is less reactive than hydrogen",
    equation: "Cu + HCl → no reaction",
    chemistryType: "physical",
    result: { type: "none", effects: [], intensity: 0 },
    explanationAr: "النحاس لا يذوب في حمض الهيدروكلوريك لأنه أقل نشاطًا من الهيدروجين في سلسلة النشاط الكيميائي. جرّب حمضًا أقوى مثل النيتريك!",
    explanationEn: "Copper doesn't dissolve in hydrochloric acid because it's less reactive than hydrogen in the activity series. Try a stronger acid like nitric!",
    xp: 10,
    tags: ["none", "activity_series"],
  },
  {
    id: "silver_hcl_no",
    reactants: ["silver", "hcl"],
    productNamesAr: "لا تفاعل — الفضة أقل نشاطًا من الهيدروجين",
    productNamesEn: "No reaction — silver is less reactive than hydrogen",
    equation: "Ag + HCl → no reaction",
    chemistryType: "physical",
    result: { type: "none", effects: [], intensity: 0 },
    explanationAr: "الفضة فلز نبيل لا يذوب في حمض HCl وحده. يحتاج حمض النيتريك أو الماء الملكي (خليط HCl+HNO₃) للذوبان!",
    explanationEn: "Silver is a noble metal that doesn't dissolve in HCl alone. It needs nitric acid or aqua regia (HCl+HNO₃ mixture) to dissolve!",
    xp: 12,
    tags: ["none", "noble_metal"],
  },

  // ============ تفاعلات إضافية متنوعة ============
  {
    id: "lime_water_test",
    reactants: ["caoh2", "co2"],
    products: ["caco3"],
    productNamesAr: "تعكر المحلول (اختبار CO₂)",
    productNamesEn: "Solution turns cloudy (CO₂ test)",
    equation: "Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O",
    chemistryType: "combination",
    result: { type: "success", effects: ["precipitate", "color_change"], productColor: "#f1f5f9", precipitateColor: "#fde68a", intensity: 45 },
    explanationAr: "ماء الجير (هيدروكسيد الكالسيوم) يتعكر عند فقاعات CO₂ — هذا اختبار كلاسيكي لكشف غاز ثاني أكسيد الكربون!",
    explanationEn: "Lime water (calcium hydroxide) turns cloudy when CO₂ bubbles through — this is the classic test for carbon dioxide gas!",
    xp: 30,
    badgeId: "gas_detective",
    tags: ["test", "gas", "cloudy"],
  },
  {
    id: "quicklime_water",
    reactants: ["cao", "water"],
    products: ["caoh2"],
    productNamesAr: "جير مطفأ + حرارة شديدة",
    productNamesEn: "Slaked lime + intense heat",
    equation: "CaO + H₂O → Ca(OH)₂ + heat",
    chemistryType: "combination",
    result: { type: "success", effects: ["glow", "smoke", "color_change"], productColor: "#f5f5f4", intensity: 60 },
    explanationAr: "الجير الحي (أكسيد الكالسيوم) + ماء = جير مطفأ + حرارة هائلة! الماء يغلي فورًا. تفاعل طارد للحرارة بشدة!",
    explanationEn: "Quicklime (calcium oxide) + water = slaked lime + massive heat! Water boils instantly. A strongly exothermic reaction!",
    xp: 35,
    tags: ["oxide", "exothermic", "heat"],
  },
  {
    id: "aluminum_hcl",
    reactants: ["aluminum", "hcl"],
    products: ["h2"],
    productNamesAr: "غاز الهيدروجين + كلوريد الألمنيوم",
    productNamesEn: "Hydrogen gas + Aluminum Chloride",
    equation: "2Al + 6HCl → 2AlCl₃ + 3H₂↑",
    chemistryType: "single_displacement",
    result: { type: "success", effects: ["bubbles", "fizz"], productColor: "#fbbf24", intensity: 50 },
    explanationAr: "الألمنيوم يذوب في حمض HCl مطلقًا غاز الهيدروجين. لكن طبقة الأكسيد الواقية على الألمنيوم قد تبطئ التفاعل أولًا!",
    explanationEn: "Aluminum dissolves in HCl acid releasing hydrogen gas. But the protective oxide layer on aluminum may slow the reaction initially!",
    xp: 30,
    tags: ["metal", "acid", "gas"],
  },
  {
    id: "magnesium_hcl",
    reactants: ["magnesium", "hcl"],
    products: ["h2"],
    productNamesAr: "غاز الهيدروجين + كلوريد المغنيسيوم",
    productNamesEn: "Hydrogen gas + Magnesium Chloride",
    equation: "Mg + 2HCl → MgCl₂ + H₂↑",
    chemistryType: "single_displacement",
    result: { type: "success", effects: ["bubbles", "fizz", "glow"], productColor: "#fbbf24", intensity: 55 },
    explanationAr: "المغنيسيوم يذوب بسرعة في حمض HCl مطلقًا فقاعات هيدروجين كثيفة. تفاعل أسرع من الزنك والحديد!",
    explanationEn: "Magnesium dissolves quickly in HCl acid releasing dense hydrogen bubbles. A faster reaction than zinc and iron!",
    xp: 28,
    tags: ["metal", "acid", "gas", "fast"],
  },
  {
    id: "sulfur_burn",
    reactants: ["carbon", "o2"],
    minTemp: 200,
    products: ["co2"],
    productNamesAr: "ثاني أكسيد الكبريت (غاز خانق)",
    productNamesEn: "Sulfur dioxide (choking gas)",
    equation: "S + O₂ → SO₂",
    chemistryType: "combustion",
    result: { type: "dangerous", effects: ["flame", "smoke", "color_change"], productColor: "#fbbf24", intensity: 55 },
    explanationAr: "احتراق الكبريت ينتج غاز SO₂ خانق ذا رائحة نفّاذة. هذا الغاز يسبب المطر الحمضي عند اندماجه مع ماء المطر!",
    explanationEn: "Burning sulfur produces choking SO₂ gas with a pungent smell. This gas causes acid rain when it combines with rainwater!",
    xp: 30,
    safetyNoteAr: "غاز SO₂ خانق ويسبب المطر الحمضي!",
    safetyNoteEn: "SO₂ gas is choking and causes acid rain!",
    tags: ["combustion", "toxic", "acid_rain"],
  },
];

// خريطة للوصول السريع
export const REACTION_MAP: Record<string, Reaction> = Object.fromEntries(
  REACTIONS.map((r) => [r.id, r])
);

// دالة البحث عن تفاعل بناءً على المواد الموجودة في الكأس والحرارة والمحفّز
export function findReaction(
  beakerContents: string[],
  temperature: number,
  catalyst?: string
): Reaction | null {
  const sortedBeaker = [...beakerContents].sort();

  for (const reaction of REACTIONS) {
    const sortedReactants = [...reaction.reactants].sort();

    // يجب أن تحتوي المواد على كل المتفاعلات
    const hasAllReactants = sortedReactants.every((r) =>
      sortedBeaker.includes(r)
    );

    if (hasAllReactants) {
      // التحقق من الحرارة
      if (reaction.minTemp && temperature < reaction.minTemp) {
        continue;
      }
      // التحقق من المحفّز (إن وجد)
      if (reaction.catalyst && catalyst !== reaction.catalyst) {
        continue;
      }
      return reaction;
    }
  }
  return null;
}

// تقرير النتيجة للواجهة
export interface ReactionReport {
  reaction: Reaction | null;
  needsHeat?: { required: number; current: number };
  needsCatalyst?: string;
  messageAr: string;
  messageEn: string;
}

export function evaluateBeaker(
  beakerContents: string[],
  temperature: number,
  catalyst?: string
): ReactionReport {
  if (beakerContents.length === 0) {
    return {
      reaction: null,
      messageAr: "الكأس فارغ — أضف بعض المواد!",
      messageEn: "The beaker is empty — add some materials!",
    };
  }

  const sortedBeaker = [...beakerContents].sort();

  // ابحث عن تفاعل يطابق الحرارة والمحفّز
  const matched = findReaction(beakerContents, temperature, catalyst);
  if (matched) {
    return {
      reaction: matched,
      messageAr: matched.productNamesAr,
      messageEn: matched.productNamesEn,
    };
  }

  // ابحث عن تفاعل يحتاج حرارة أعلى
  for (const reaction of REACTIONS) {
    const sortedReactants = [...reaction.reactants].sort();
    const hasAllReactants = sortedReactants.every((r) =>
      sortedBeaker.includes(r)
    );
    if (hasAllReactants && reaction.minTemp && temperature < reaction.minTemp) {
      return {
        reaction: null,
        needsHeat: { required: reaction.minTemp, current: temperature },
        messageAr: `المواد موجودة لكن التفاعل يحتاج حرارة أعلى! سخّن حتى ${reaction.minTemp}°م على الأقل.`,
        messageEn: `Materials are present but the reaction needs more heat! Heat to at least ${reaction.minTemp}°C.`,
      };
    }
  }

  // ابحث عن تفاعل يحتاج محفّز
  for (const reaction of REACTIONS) {
    const sortedReactants = [...reaction.reactants].sort();
    const hasAllReactants = sortedReactants.every((r) =>
      sortedBeaker.includes(r)
    );
    if (hasAllReactants && reaction.catalyst && (!catalyst || catalyst !== reaction.catalyst)) {
      return {
        reaction: null,
        needsCatalyst: reaction.catalyst,
        messageAr: `التفاعل يحتاج محفّز! أضف ${MATERIAL_MAP[reaction.catalyst]?.nameAr || reaction.catalyst} للكأس.`,
        messageEn: `The reaction needs a catalyst! Add ${MATERIAL_MAP[reaction.catalyst]?.nameEn || reaction.catalyst} to the beaker.`,
      };
    }
  }

  // لا يوجد تفاعل
  return {
    reaction: null,
    messageAr: "لا شيء حدث... جرّب تركيبة أخرى أو غيّر الحرارة!",
    messageEn: "Nothing happened... try a different combination or adjust heat!",
  };
}
