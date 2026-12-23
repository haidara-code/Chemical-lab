// ============================================================
//  الجدول الدوري — Periodic Table (36 عنصرًا أساسيًا)
// ============================================================

export type ElementCategory =
  | "alkali-metal"
  | "alkaline-earth"
  | "transition-metal"
  | "post-transition"
  | "metalloid"
  | "nonmetal"
  | "halogen"
  | "noble-gas"
  | "lanthanide"
  | "actinide";

export interface Element {
  number: number;
  symbol: string;
  nameAr: string;
  nameEn: string;
  mass: number;
  category: ElementCategory;
  state: "solid" | "liquid" | "gas";
  group: number;
  period: number;
  electronConfig?: string;
  usesAr: string;
  usesEn: string;
  funFactAr: string;
  funFactEn: string;
  color: string;
}

export const CATEGORY_INFO: Record<ElementCategory, { color: string; labelAr: string; labelEn: string }> = {
  "alkali-metal": { color: "#ff6b6b", labelAr: "فلز قلوي", labelEn: "Alkali Metal" },
  "alkaline-earth": { color: "#ffa502", labelAr: "فلز قلوي ترابي", labelEn: "Alkaline Earth" },
  "transition-metal": { color: "#778ca3", labelAr: "فلز انتقالي", labelEn: "Transition Metal" },
  "post-transition": { color: "#a55eea", labelAr: "فلز بعد انتقالي", labelEn: "Post-transition" },
  "metalloid": { color: "#26de81", labelAr: "شبه فلز", labelEn: "Metalloid" },
  "nonmetal": { color: "#2ed573", labelAr: "لا فلز", labelEn: "Nonmetal" },
  "halogen": { color: "#fd9644", labelAr: "هالوجين", labelEn: "Halogen" },
  "noble-gas": { color: "#45aaf2", labelAr: "غاز نبيل", labelEn: "Noble Gas" },
  "lanthanide": { color: "#fc5c65", labelAr: "لانثانيد", labelEn: "Lanthanide" },
  "actinide": { color: "#eb3b5a", labelAr: "أكتينيد", labelEn: "Actinide" },
};

export const ELEMENTS: Element[] = [
  { number: 1, symbol: "H", nameAr: "هيدروجين", nameEn: "Hydrogen", mass: 1.008, category: "nonmetal", state: "gas", group: 1, period: 1, usesAr: "وقود الصواريخ، إنتاج الأمونيا، خلايا الوقود", usesEn: "Rocket fuel, ammonia production, fuel cells", funFactAr: "أخف وأكثر العناصر وفرة في الكون!", funFactEn: "Lightest and most abundant element in the universe!", color: "#2ed573" },
  { number: 2, symbol: "He", nameAr: "هيليوم", nameEn: "Helium", mass: 4.003, category: "noble-gas", state: "gas", group: 18, period: 1, usesAr: "البالونات، تبريد المغناطيسات فائقة التوصيل", usesEn: "Balloons, cooling superconducting magnets", funFactAr: "لا يحترق ولا يتفاعل — نبيل جدًا!", funFactEn: "Doesn't burn or react — very noble!", color: "#45aaf2" },
  { number: 3, symbol: "Li", nameAr: "ليثيوم", nameEn: "Lithium", mass: 6.94, category: "alkali-metal", state: "solid", group: 1, period: 2, usesAr: "بطاريات الهواتف والسيارات الكهربائية", usesEn: "Phone and EV batteries", funFactAr: "أخف الفلزات — يطفو على الماء!", funFactEn: "Lightest metal — floats on water!", color: "#ff6b6b" },
  { number: 4, symbol: "Be", nameAr: "بريليوم", nameEn: "Beryllium", mass: 9.012, category: "alkaline-earth", state: "solid", group: 2, period: 2, usesAr: "مكونات الطائرات، مرايا التلسكوب", usesEn: "Aircraft parts, telescope mirrors", funFactAr: "شفاف للأشعة السينية!", funFactEn: "Transparent to X-rays!", color: "#ffa502" },
  { number: 5, symbol: "B", nameAr: "بورون", nameEn: "Boron", mass: 10.81, category: "metalloid", state: "solid", group: 13, period: 2, usesAr: "زجاج مقاوم للحرارة، منظفات", usesEn: "Heat-resistant glass, detergents", funFactAr: "مكون أساسي في المنظفات!", funFactEn: "Key ingredient in detergents!", color: "#26de81" },
  { number: 6, symbol: "C", nameAr: "كربون", nameEn: "Carbon", mass: 12.011, category: "nonmetal", state: "solid", group: 14, period: 2, usesAr: "أساس الحياة، الماس، الغرافيت، الفولاذ", usesEn: "Basis of life, diamond, graphite, steel", funFactAr: "الماس والفحم كلاهما كربون نقي!", funFactEn: "Diamond and coal are both pure carbon!", color: "#2ed573" },
  { number: 7, symbol: "N", nameAr: "نيتروجين", nameEn: "Nitrogen", mass: 14.007, category: "nonmetal", state: "gas", group: 15, period: 2, usesAr: "78% من الهواء، أسمدة، حفظ الطعام", usesEn: "78% of air, fertilizers, food preservation", funFactAr: "يكوّن 78% من الهواء الذي تتنفسه!", funFactEn: "Makes up 78% of the air you breathe!", color: "#2ed573" },
  { number: 8, symbol: "O", nameAr: "أكسجين", nameEn: "Oxygen", mass: 15.999, category: "nonmetal", state: "gas", group: 16, period: 2, usesAr: "التنفس، الاحتراق، الطب", usesEn: "Breathing, combustion, medicine", funFactAr: "أكتشفه العالم جوزيف بريستلي عام 1774!", funFactEn: "Discovered by Joseph Priestley in 1774!", color: "#2ed573" },
  { number: 9, symbol: "F", nameAr: "فلور", nameEn: "Fluorine", mass: 18.998, category: "halogen", state: "gas", group: 17, period: 2, usesAr: "معجون الأسنان (الفلورايد)، تفلون", usesEn: "Toothpaste (fluoride), Teflon", funFactAr: "أكثر العناصر نشاطًا كيميائيًا!", funFactEn: "Most chemically reactive element!", color: "#fd9644" },
  { number: 10, symbol: "Ne", nameAr: "نيون", nameEn: "Neon", mass: 20.180, category: "noble-gas", state: "gas", group: 18, period: 2, usesAr: "لافتات النيون المضيئة", usesEn: "Neon signs", funFactAr: "يتوهج بالأحمر البرتقالي عند إثارته بالكهرباء!", funFactEn: "Glows orange-red when electrically excited!", color: "#45aaf2" },
  { number: 11, symbol: "Na", nameAr: "صوديوم", nameEn: "Sodium", mass: 22.990, category: "alkali-metal", state: "solid", group: 1, period: 3, usesAr: "ملح الطعام، مصابيح الشوارع", usesEn: "Table salt, street lamps", funFactAr: "ينفجر عند ملامسة الماء!", funFactEn: "Explodes on contact with water!", color: "#ff6b6b" },
  { number: 12, symbol: "Mg", nameAr: "مغنيسيوم", nameEn: "Magnesium", mass: 24.305, category: "alkaline-earth", state: "solid", group: 2, period: 3, usesAr: "سبائك خفيفة، الألعاب النارية", usesEn: "Lightweight alloys, fireworks", funFactAr: "يحترق بضوء أبيض ساطع جدًا!", funFactEn: "Burns with a very bright white light!", color: "#ffa502" },
  { number: 13, symbol: "Al", nameAr: "ألمنيوم", nameEn: "Aluminum", mass: 26.982, category: "post-transition", state: "solid", group: 13, period: 3, usesAr: "العلب، الطائرات، رقائق القصدير", usesEn: "Cans, aircraft, foil", funFactAr: "أكثر الفلزات وفرة في قشرة الأرض!", funFactEn: "Most abundant metal in Earth's crust!", color: "#a55eea" },
  { number: 14, symbol: "Si", nameAr: "سيليكون", nameEn: "Silicon", mass: 28.085, category: "metalloid", state: "solid", group: 14, period: 3, usesAr: "رقائق الكمبيوتر، الخلايا الشمسية", usesEn: "Computer chips, solar cells", funFactAr: "أساس كل الإلكترونيات الحديثة!", funFactEn: "Basis of all modern electronics!", color: "#26de81" },
  { number: 15, symbol: "P", nameAr: "فوسفور", nameEn: "Phosphorus", mass: 30.974, category: "nonmetal", state: "solid", group: 15, period: 3, usesAr: "الأسمدة، أعواد الثقاب", usesEn: "Fertilizers, matches", funFactAr: "الفوسفور الأبيض يشتعل تلقائيًا في الهواء!", funFactEn: "White phosphorus ignites spontaneously in air!", color: "#2ed573" },
  { number: 16, symbol: "S", nameAr: "كبريت", nameEn: "Sulfur", mass: 32.06, category: "nonmetal", state: "solid", group: 16, period: 3, usesAr: "حمض الكبريتيك، البارود", usesEn: "Sulfuric acid, gunpowder", funFactAr: "معروف بالرائحة الكريهة كالبيض الفاسد!", funFactEn: "Known for rotten-egg smell!", color: "#2ed573" },
  { number: 17, symbol: "Cl", nameAr: "كلور", nameEn: "Chlorine", mass: 35.45, category: "halogen", state: "gas", group: 17, period: 3, usesAr: "تعقيم الماء، مبيضات", usesEn: "Water disinfection, bleach", funFactAr: "يُستخدم لتعقيم مياه الشرب!", funFactEn: "Used to disinfect drinking water!", color: "#fd9644" },
  { number: 18, symbol: "Ar", nameAr: "أرجون", nameEn: "Argon", mass: 39.948, category: "noble-gas", state: "gas", group: 18, period: 3, usesAr: "ملء المصابيح، لحام", usesEn: "Filling light bulbs, welding", funFactAr: "ثالث أكثر غاز وفرة في الهواء!", funFactEn: "Third most abundant gas in air!", color: "#45aaf2" },
  { number: 19, symbol: "K", nameAr: "بوتاسيوم", nameEn: "Potassium", mass: 39.098, category: "alkali-metal", state: "solid", group: 1, period: 4, usesAr: "الأسمدة، وظائف الأعصاب", usesEn: "Fertilizers, nerve function", funFactAr: "ضروري لنبضات القلب!", funFactEn: "Essential for heartbeats!", color: "#ff6b6b" },
  { number: 20, symbol: "Ca", nameAr: "كالسيوم", nameEn: "Calcium", mass: 40.078, category: "alkaline-earth", state: "solid", group: 2, period: 4, usesAr: "العظام، الأسنان، الأسمنت", usesEn: "Bones, teeth, cement", funFactAr: "يعطي العظام قوتها!", funFactEn: "Gives bones their strength!", color: "#ffa502" },
  { number: 21, symbol: "Sc", nameAr: "سكانديوم", nameEn: "Scandium", mass: 44.956, category: "transition-metal", state: "solid", group: 3, period: 4, usesAr: "سبائك الألمنيوم، مصابيح", usesEn: "Aluminum alloys, lamps", funFactAr: "سُمّي على اسم إسكندنافيا!", funFactEn: "Named after Scandinavia!", color: "#778ca3" },
  { number: 22, symbol: "Ti", nameAr: "تيتانيوم", nameEn: "Titanium", mass: 47.867, category: "transition-metal", state: "solid", group: 4, period: 4, usesAr: "الطائرات، الغرسات الطبية، النظارات", usesEn: "Aircraft, medical implants, glasses", funFactAr: "قوي كالفولاذ لكن أخف بنصف!", funFactEn: "As strong as steel but half the weight!", color: "#778ca3" },
  { number: 23, symbol: "V", nameAr: "فاناديوم", nameEn: "Vanadium", mass: 50.942, category: "transition-metal", state: "solid", group: 5, period: 4, usesAr: "سبائك الفولاذ، البطاريات", usesEn: "Steel alloys, batteries", funFactAr: "ألوان مركباته جميلة ومتعددة!", funFactEn: "Its compounds have beautiful, varied colors!", color: "#778ca3" },
  { number: 24, symbol: "Cr", nameAr: "كروم", nameEn: "Chromium", mass: 51.996, category: "transition-metal", state: "solid", group: 6, period: 4, usesAr: "الطلاء اللامع، الفولاذ المقاوم للصدأ", usesEn: "Shiny plating, stainless steel", funFactAr: "يعطي الياقوت لونه الأحمر!", funFactEn: "Gives ruby its red color!", color: "#778ca3" },
  { number: 25, symbol: "Mn", nameAr: "منغنيز", nameEn: "Manganese", mass: 54.938, category: "transition-metal", state: "solid", group: 7, period: 4, usesAr: "الفولاذ، البطاريات الجافة", usesEn: "Steel, dry-cell batteries", funFactAr: "ضروري لعملية التمثيل الغذائي!", funFactEn: "Essential for metabolism!", color: "#778ca3" },
  { number: 26, symbol: "Fe", nameAr: "حديد", nameEn: "Iron", mass: 55.845, category: "transition-metal", state: "solid", group: 8, period: 4, usesAr: "الفولاذ، البناء، الهيموجلوبين", usesEn: "Steel, construction, hemoglobin", funFactAr: "ينقل الأكسجين في دمك!", funFactEn: "Carries oxygen in your blood!", color: "#778ca3" },
  { number: 27, symbol: "Co", nameAr: "كوبالت", nameEn: "Cobalt", mass: 58.933, category: "transition-metal", state: "solid", group: 9, period: 4, usesAr: "بطاريات الليثيوم، الأصباغ الزرقاء", usesEn: "Lithium batteries, blue pigments", funFactAr: "يعطي الزجاج الأزرق تقليديًا!", funFactEn: "Gives glass its traditional blue color!", color: "#778ca3" },
  { number: 28, symbol: "Ni", nameAr: "نيكل", nameEn: "Nickel", mass: 58.693, category: "transition-metal", state: "solid", group: 10, period: 4, usesAr: "العملات، الفولاذ المقاوم للصدأ", usesEn: "Coins, stainless steel", funFactAr: "مكون أساسي في عملات الخمسة سنتات!", funFactEn: "Key component in five-cent coins!", color: "#778ca3" },
  { number: 29, symbol: "Cu", nameAr: "نحاس", nameEn: "Copper", mass: 63.546, category: "transition-metal", state: "solid", group: 11, period: 4, usesAr: "الأسلاك الكهربائية، الأنابيب", usesEn: "Electrical wiring, pipes", funFactAr: "أحد أقدم الفلزات المعروفة للإنسان!", funFactEn: "One of the oldest metals known to humans!", color: "#778ca3" },
  { number: 30, symbol: "Zn", nameAr: "زنك", nameEn: "Zinc", mass: 65.38, category: "transition-metal", state: "solid", group: 12, period: 4, usesAr: "طلاء الفولاذ، البطاريات", usesEn: "Galvanizing steel, batteries", funFactAr: "يحمي الفولاذ من الصدأ!", funFactEn: "Protects steel from rust!", color: "#778ca3" },
  { number: 31, symbol: "Ga", nameAr: "غاليوم", nameEn: "Gallium", mass: 69.723, category: "post-transition", state: "solid", group: 13, period: 4, usesAr: "أشباه الموصلات، LED", usesEn: "Semiconductors, LEDs", funFactAr: "يذوب في يدك من حرارة الجسم!", funFactEn: "Melts in your hand from body heat!", color: "#a55eea" },
  { number: 32, symbol: "Ge", nameAr: "جرمانيوم", nameEn: "Germanium", mass: 72.63, category: "metalloid", state: "solid", group: 14, period: 4, usesAr: "الألياف البصرية، الأشعة تحت الحمراء", usesEn: "Fiber optics, infrared", funFactAr: "أول مادة استُخدمت في الترانزستور!", funFactEn: "First material used in transistors!", color: "#26de81" },
  { number: 33, symbol: "As", nameAr: "زرنيخ", nameEn: "Arsenic", mass: 74.922, category: "metalloid", state: "solid", group: 15, period: 4, usesAr: "أشباه الموصلات، حفظ الأخشاب", usesEn: "Semiconductors, wood preservation", funFactAr: "سمّ مشهور في التاريخ!", funFactEn: "A famous poison in history!", color: "#26de81" },
  { number: 34, symbol: "Se", nameAr: "سيلينيوم", nameEn: "Selenium", mass: 78.971, category: "nonmetal", state: "solid", group: 16, period: 4, usesAr: "آلات النسخ، المكملات الغذائية", usesEn: "Photocopiers, dietary supplements", funFactAr: "ضروري بكميات صغيرة لكن سام بكميات كبيرة!", funFactEn: "Essential in small amounts but toxic in large ones!", color: "#2ed573" },
  { number: 35, symbol: "Br", nameAr: "بروم", nameEn: "Bromine", mass: 79.904, category: "halogen", state: "liquid", group: 17, period: 4, usesAr: "مثبطات اللهب، مطهرات", usesEn: "Flame retardants, disinfectants", funFactAr: "أحد عنصرين سائلين فقط في درجة حرارة الغرفة!", funFactEn: "One of only two liquid elements at room temperature!", color: "#fd9644" },
  { number: 36, symbol: "Kr", nameAr: "كريبتون", nameEn: "Krypton", mass: 83.798, category: "noble-gas", state: "gas", group: 18, period: 4, usesAr: "مصابيح التصوير، نوافذ عازلة", usesEn: "Flash lamps, insulating windows", funFactAr: "كوكب كريبتون الخيالي في سوبرمان سُمّي باسمه!", funFactEn: "Fictional planet Krypton in Superman is named after it!", color: "#45aaf2" },
];

export const ELEMENT_MAP: Record<number, Element> = Object.fromEntries(
  ELEMENTS.map((e) => [e.number, e])
);
