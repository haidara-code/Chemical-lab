// ============================================================
//  الشارات والمهام — Badges & Missions (النسخة المحسّنة)
// ============================================================

export interface Badge {
  id: string;
  nameAr: string;
  nameEn: string;
  emoji: string;
  descriptionAr: string;
  descriptionEn: string;
}

export const BADGES: Badge[] = [
  { id: "first_reaction", nameAr: "أول تفاعل", nameEn: "First Reaction", emoji: "⚡", descriptionAr: "أكمل أول تفاعل كيميائي", descriptionEn: "Complete your first chemical reaction" },
  { id: "first_explosion", nameAr: "أول انفجار آمن", nameEn: "First Safe Explosion", emoji: "💥", descriptionAr: "شاهد تفاعلًا خطيرًا بأمان", descriptionEn: "Witness a dangerous reaction safely" },
  { id: "salt_maker", nameAr: "صانع الأملاح", nameEn: "Salt Maker", emoji: "🧂", descriptionAr: "اصنع ملحًا عبر تفاعل التعادل", descriptionEn: "Make salt via neutralization" },
  { id: "acid_expert", nameAr: "خبير الأحماض", nameEn: "Acid Expert", emoji: "🧪", descriptionAr: "اكتشف تفاعل حمض + كربونات", descriptionEn: "Discover an acid + carbonate reaction" },
  { id: "discoverer", nameAr: "مستكشف", nameEn: "Discoverer", emoji: "🔍", descriptionAr: "اكتشف ٥ تفاعلات مختلفة", descriptionEn: "Discover 5 different reactions" },
  { id: "scientist", nameAr: "عالم مبتكر", nameEn: "Scientist", emoji: "🔬", descriptionAr: "اكتشف ١٠ تفاعلات مختلفة", descriptionEn: "Discover 10 different reactions" },
  { id: "master", nameAr: "أستاذ الكيمياء", nameEn: "Chemistry Master", emoji: "🏆", descriptionAr: "اكتشف ٢٠ تفاعلًا مختلفًا", descriptionEn: "Discover 20 different reactions" },
  { id: "legend", nameAr: "أسطورة الكيمياء", nameEn: "Chemistry Legend", emoji: "👑", descriptionAr: "اكتشف ٤٠ تفاعلًا مختلفًا", descriptionEn: "Discover 40 different reactions" },
  { id: "safe_player", nameAr: "لا حوادث اليوم", nameEn: "No Accidents Today", emoji: "🛡️", descriptionAr: "اقرأ جميع تحذيرات السلامة", descriptionEn: "Read all safety warnings" },
  { id: "periodic_explorer", nameAr: "مستكشف الجدول", nameEn: "Periodic Explorer", emoji: "📊", descriptionAr: "تصفح الجدول الدوري", descriptionEn: "Browse the periodic table" },
  { id: "quiz_master", nameAr: "بطل الاختبارات", nameEn: "Quiz Master", emoji: "🧠", descriptionAr: "أجب بشكل صحيح على ٥ أسئلة", descriptionEn: "Answer 5 questions correctly" },
  { id: "catalyst_master", nameAr: "سيد المحفّزات", nameEn: "Catalyst Master", emoji: "⚗️", descriptionAr: "استخدم محفّزًا في تفاعل", descriptionEn: "Use a catalyst in a reaction" },
  { id: "color_master", nameAr: "سيد الألوان", nameEn: "Color Master", emoji: "🌈", descriptionAr: "اكتشف تفاعلًا ملونًا مذهلًا", descriptionEn: "Discover a stunning colorful reaction" },
  { id: "gas_detective", nameAr: "محقق الغازات", nameEn: "Gas Detective", emoji: "🔎", descriptionAr: "اكتشف اختبار غاز", descriptionEn: "Discover a gas test reaction" },
];

export const BADGE_MAP: Record<string, Badge> = Object.fromEntries(
  BADGES.map((b) => [b.id, b])
);

export interface Mission {
  id: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  hintAr: string;
  hintEn: string;
  targetReactionId: string;
  xpReward: number;
  difficulty: "easy" | "medium" | "hard" | "expert";
}

export const MISSIONS: Mission[] = [
  // — سهل —
  {
    id: "m1",
    titleAr: "اصنع الماء",
    titleEn: "Make Water",
    descriptionAr: "اتحد الهيدروجين مع الأكسجين لتصنع الماء!",
    descriptionEn: "Combine hydrogen with oxygen to make water!",
    hintAr: "تحتاج غازين: الهيدروجين والأكسجين",
    hintEn: "You need two gases: hydrogen and oxygen",
    targetReactionId: "water_formation",
    xpReward: 50,
    difficulty: "easy",
  },
  {
    id: "m2",
    titleAr: "بركان الفقاعات",
    titleEn: "Bubble Volcano",
    descriptionAr: "اصنع بركانًا من الفقاعات بالخل والبيكربونات!",
    descriptionEn: "Make a bubble volcano with vinegar and baking soda!",
    hintAr: "حمض الخليك + بيكربونات الصوديوم",
    hintEn: "Acetic acid + Sodium Bicarbonate",
    targetReactionId: "vinegar_baking",
    xpReward: 20,
    difficulty: "easy",
  },
  {
    id: "m3",
    titleAr: "ذوبان السكر",
    titleEn: "Dissolve Sugar",
    descriptionAr: "أذب السكر في الماء!",
    descriptionEn: "Dissolve sugar in water!",
    hintAr: "السكر + الماء",
    hintEn: "Sugar + Water",
    targetReactionId: "sugar_dissolve",
    xpReward: 10,
    difficulty: "easy",
  },

  // — متوسط —
  {
    id: "m4",
    titleAr: "صانع ملح الطعام",
    titleEn: "Table Salt Maker",
    descriptionAr: "اجمع حمضًا وقاعدة لتصنع ملح الطعام!",
    descriptionEn: "Combine an acid and a base to make table salt!",
    hintAr: "حمض الهيدروكلوريك + هيدروكسيد الصوديوم",
    hintEn: "Hydrochloric acid + Sodium Hydroxide",
    targetReactionId: "neutralization",
    xpReward: 35,
    difficulty: "medium",
  },
  {
    id: "m5",
    titleAr: "الترسب الأزرق",
    titleEn: "The Blue Precipitate",
    descriptionAr: "اصنع ترسبًا أزرق جميلًا!",
    descriptionEn: "Create a beautiful blue precipitate!",
    hintAr: "كبريتات النحاس + هيدروكسيد الصوديوم",
    hintEn: "Copper Sulfate + Sodium Hydroxide",
    targetReactionId: "cuso4_naoh",
    xpReward: 30,
    difficulty: "medium",
  },
  {
    id: "m6",
    titleAr: "إزاحة النحاس",
    titleEn: "Copper Displacement",
    descriptionAr: "أزِح النحاس من محلوله باستخدام فلز!",
    descriptionEn: "Displace copper from its solution using a metal!",
    hintAr: "الحديد + كبريتات النحاس",
    hintEn: "Iron + Copper Sulfate",
    targetReactionId: "cuso4_iron",
    xpReward: 35,
    difficulty: "medium",
  },
  {
    id: "m7",
    titleAr: "المطر الذهبي",
    titleEn: "Golden Rain",
    descriptionAr: "اصنع ترسبًا ذهبيًا مذهلًا!",
    descriptionEn: "Create a stunning golden precipitate!",
    hintAr: "نترات الرصاص + يوديد البوتاسيوم",
    hintEn: "Lead Nitrate + Potassium Iodide",
    targetReactionId: "lead_iodide",
    xpReward: 40,
    difficulty: "medium",
  },
  {
    id: "m8",
    titleAr: "الدخان الأبيض",
    titleEn: "White Smoke",
    descriptionAr: "اصنع دخانًا أبيض كثيفًا!",
    descriptionEn: "Create dense white smoke!",
    hintAr: "الأمونيا + حمض الهيدروكلوريك",
    hintEn: "Ammonia + Hydrochloric acid",
    targetReactionId: "nh3_hcl",
    xpReward: 30,
    difficulty: "medium",
  },

  // — صعب —
  {
    id: "m9",
    titleAr: "العمود الأسود",
    titleEn: "The Black Column",
    descriptionAr: "حوّل السكر الأبيض إلى عمود كربون أسود!",
    descriptionEn: "Turn white sugar into a black carbon column!",
    hintAr: "حمض الكبريتيك + سكر",
    hintEn: "Sulfuric acid + Sugar",
    targetReactionId: "h2so4_sugar",
    xpReward: 45,
    difficulty: "hard",
  },
  {
    id: "m10",
    titleAr: "انفجار الصوديوم",
    titleEn: "Sodium Explosion",
    descriptionAr: "ضع الصوديوم في الماء وراقب الانفجار الآمن!",
    descriptionEn: "Put sodium in water and watch the safe explosion!",
    hintAr: "الصوديوم فلز... والماء موجود في الرف",
    hintEn: "Sodium is a metal... and water is on the shelf",
    targetReactionId: "sodium_water",
    xpReward: 40,
    difficulty: "hard",
  },
  {
    id: "m11",
    titleAr: "ضوء المغنيسيوم",
    titleEn: "Magnesium Light",
    descriptionAr: "أشعل المغنيسيوم بضوء ساطع!",
    descriptionEn: "Ignite magnesium with brilliant light!",
    hintAr: "المغنيسيوم + الأكسجين + حرارة",
    hintEn: "Magnesium + Oxygen + heat",
    targetReactionId: "mg_burn",
    xpReward: 40,
    difficulty: "hard",
  },
  {
    id: "m12",
    titleAr: "ثليج جاف ساحر",
    titleEn: "Magical Dry Ice",
    descriptionAr: "اصنع ضبابًا ساحرًا بالثلج الجاف!",
    descriptionEn: "Create magical fog with dry ice!",
    hintAr: "الثلج الجاف + الماء",
    hintEn: "Dry ice + Water",
    targetReactionId: "dry_ice_water",
    xpReward: 30,
    difficulty: "hard",
  },

  // — خبير —
  {
    id: "m13",
    titleAr: "عملية هابر-بوش",
    titleEn: "Haber-Bosch Process",
    descriptionAr: "اصنع الأمونيا من الغازات والمحفّز!",
    descriptionEn: "Make ammonia from gases and a catalyst!",
    hintAr: "النيتروجين + الهيدروجين + حرارة عالية + محفّز البلاتين",
    hintEn: "Nitrogen + Hydrogen + high heat + Platinum catalyst",
    targetReactionId: "ammonia_formation",
    xpReward: 60,
    difficulty: "expert",
  },
  {
    id: "m14",
    titleAr: "فيل الفيل",
    titleEn: "Elephant Toothpaste",
    descriptionAr: "حفّز تحلل بيروكسيد الهيدروجين!",
    descriptionEn: "Catalyze hydrogen peroxide decomposition!",
    hintAr: "بيروكسيد الهيدروجين + محفّز ثاني أكسيد المنغنيز",
    hintEn: "Hydrogen Peroxide + Manganese Dioxide catalyst",
    targetReactionId: "h2o2_decompose",
    xpReward: 55,
    difficulty: "expert",
  },
  {
    id: "m15",
    titleAr: "اختبار CO₂",
    titleEn: "CO₂ Test",
    descriptionAr: "اكشف عن غاز ثاني أكسيد الكربون!",
    descriptionEn: "Detect carbon dioxide gas!",
    hintAr: "ماء الجير (هيدروكسيد الكالسيوم) + ثاني أكسيد الكربون",
    hintEn: "Lime water (Calcium hydroxide) + Carbon dioxide",
    targetReactionId: "lime_water_test",
    xpReward: 40,
    difficulty: "expert",
  },
];

export const DIFFICULTY_LABELS_AR: Record<Mission["difficulty"], string> = {
  easy: "سهل",
  medium: "متوسط",
  hard: "صعب",
  expert: "خبير",
};

export const DIFFICULTY_LABELS_EN: Record<Mission["difficulty"], string> = {
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
  expert: "Expert",
};

export const DIFFICULTY_COLORS: Record<Mission["difficulty"], string> = {
  easy: "#2ed573",
  medium: "#fbbf24",
  hard: "#ff4757",
  expert: "#7c4dff",
};
