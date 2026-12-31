import { LocalizedText } from '../types/site';

// ---------------------------------------------------------------------------
// 1. FEATURES & BENEFITS OF PPR PIPES (Submittal pp. 05–06)
// ---------------------------------------------------------------------------
export type FeatureIconKey =
  | 'water'
  | 'shield'
  | 'zap'
  | 'flask'
  | 'impact'
  | 'appearance'
  | 'quiet'
  | 'install'
  | 'lifespan'
  | 'pressure';

export interface PprFeatureItem {
  id: string;
  index: string;
  icon: FeatureIconKey;
  title: LocalizedText;
  description: LocalizedText;
}

export const PPR_FEATURES: PprFeatureItem[] = [
  {
    id: 'drinking-water',
    index: '01',
    icon: 'water',
    title: {
      en: 'Suitable for Drinking Water',
      ar: 'مناسبة لنقل مياه الشرب',
    },
    description: {
      en: 'In full compliance with international standards for plastic materials carrying drinking water, conforming to World Health Organization (WHO) requirements.',
      ar: 'متوافقة تماماً مع المعايير الدولية لاستخدام المواد البلاستيكية في نقل مياه الشرب، ومطابقة لاشتراطات ومعايير منظمة الصحة العالمية (WHO).',
    },
  },
  {
    id: 'corrosion-resistant',
    index: '02',
    icon: 'shield',
    title: {
      en: 'Resistant to Corrosion',
      ar: 'مقاومة عالية للتآكل',
    },
    description: {
      en: 'Allows high flow velocity while withstanding acids and alkalis across wide concentration and temperature ranges, and safe direct contact with lime and cement.',
      ar: 'تسمح بسرعة تدفق عالية للسوائل وتتحمل الأحماض والقلويات ضمن نطاق واسع من التركيزات والحرارة، كما تقاوم التلامس المباشر مع الجير والإسمنت دون احتياطات خاصة.',
    },
  },
  {
    id: 'stray-currents',
    index: '03',
    icon: 'zap',
    title: {
      en: 'Resistant to Stray Currents',
      ar: 'مقاومة للتيارات الكهربائية الشاردة',
    },
    description: {
      en: 'PP-Random copolymer is a poor conductor of electricity, eliminating perforation and electrochemical erosion caused by stray electrical currents.',
      ar: 'يُعد البولي بروبلين العشوائي موصلاً ضعيفاً للكهرباء، مما يمنع ظاهرة التثقب أو التآكل الناتج عن التيارات الكهربائية الشاردة.',
    },
  },
  {
    id: 'chemical-resistance',
    index: '04',
    icon: 'flask',
    title: {
      en: 'High Chemical Resistance',
      ar: 'مقاومة كيميائية فائقة',
    },
    description: {
      en: 'Maintains reliable resistance even at elevated temperatures in aggressive environments, including industrial and agricultural applications.',
      ar: 'تحافظ على مقاومتها في البيئات القاسية حتى عند درجات الحرارة المرتفعة، مما يجعلها ملائمة للتطبيقات الصناعية والزراعية.',
    },
  },
  {
    id: 'impact-strength',
    index: '05',
    icon: 'impact',
    title: {
      en: 'High Impact Strength',
      ar: 'متانة عالية ومقاومة للصدمات',
    },
    description: {
      en: 'Engineered to absorb mechanical impacts without cracking or failing, making PPR piping dependable in physically demanding installation sites.',
      ar: 'مصممة لامتصاص الصدمات الميكانيكية دون تشقق أو فشل، ما يجعلها خياراً عملياً في المواقع المعرضة للإجهاد الفيزيائي.',
    },
  },
  {
    id: 'aesthetic-appearance',
    index: '06',
    icon: 'appearance',
    title: {
      en: 'Refined Appearance',
      ar: 'مظهر جمالي وتشطيب أملس',
    },
    description: {
      en: 'Smooth inner and outer walls minimize fluid resistance and feature clean, consistent industrial coloration for neat exposed or concealed runs.',
      ar: 'جدران داخلية وخارجية ملساء تقلل مقاومة التدفق، مع ألوان متجانسة ومظهر هندسي أنيق للتركيبات الظاهرة والمخفية.',
    },
  },
  {
    id: 'low-noise',
    index: '07',
    icon: 'quiet',
    title: {
      en: 'Low-Noise System',
      ar: 'نظام منخفض الضوضاء',
    },
    description: {
      en: 'High material elasticity and acoustic insulation deliver noticeable noise reduction throughout the network, even during water hammering.',
      ar: 'تمنح مرونة المادة وقدرتها العالية على العزل خفضاً ملحوظاً لضوضاء تدفق المياه داخل الشبكة حتى في حالات المطرقة المائية.',
    },
  },
  {
    id: 'easy-installation',
    index: '08',
    icon: 'install',
    title: {
      en: 'Easy Installation',
      ar: 'سهولة وسرعة التركيب',
    },
    description: {
      en: 'Lightweight polypropylene simplifies handling and jointing across both traditional construction sites and modular prefabricated wall systems.',
      ar: 'وزنها الخفيف يسهّل عمليات النقل والتركيب واللحام في المشاريع التقليدية وكذلك في الجدران والأنظمة مسبقة الصنع.',
    },
  },
  {
    id: 'long-term-reliability',
    index: '09',
    icon: 'lifespan',
    title: {
      en: 'Long-Term Reliability (50+ Years)',
      ar: 'موثوقية طويلة الأمد (+50 عاماً)',
    },
    description: {
      en: 'Under continuous recommended working pressure and temperature conditions, service life can exceed 50 years.',
      ar: 'عند التشغيل المستمر ضمن الضغط ودرجة الحرارة الموصى بهما، قد يتجاوز العمر التشغيلي للشبكة 50 عاماً.',
    },
  },
  {
    id: 'keeping-pressure',
    index: '10',
    icon: 'pressure',
    title: {
      en: 'Consistent Pressure Retention',
      ar: 'الحفاظ على ثبات الضغط',
    },
    description: {
      en: 'Non-porous internal surfaces prevent scale buildup and mineral deposits, preserving full bore capacity and required line pressure.',
      ar: 'بفضل عدم مسامية الأسطح الداخلية، لا تتكون ترسبات أو تكلسات داخل الأنابيب مما يحافظ على مستوى الضغط المطلوب.',
    },
  },
];

// ---------------------------------------------------------------------------
// 2. BASIC MATERIALS & POLYPROPYLENE TYPES (Submittal pp. 03–04)
// ---------------------------------------------------------------------------
export const PP_TYPES: {
  type: string;
  code: string;
  name: LocalizedText;
  highlight?: boolean;
  summary: LocalizedText;
}[] = [
  {
    type: 'Type 1',
    code: 'PP-H',
    name: { en: 'Polypropylene Homopolymer', ar: 'بولي بروبلين هوموبوليمر (PP-H)' },
    summary: {
      en: 'Rigid crystalline polymer grade used for industrial structural and chemical-handling applications.',
      ar: 'درجة بوليمر بلورية صلبة تُستخدم في التطبيقات الصناعية والإنشائية ومقاومة المواد الكيميائية.',
    },
  },
  {
    type: 'Type 2',
    code: 'PP-B',
    name: { en: 'Polypropylene Block Copolymer', ar: 'بولي بروبلين بلوك كوبوليمر (PP-B)' },
    summary: {
      en: 'Enhanced impact-resistance copolymer suited for lower-temperature mechanical and utility piping.',
      ar: 'كوبوليمر يتميز بمقاومة محسّنة للصدمات وملائم لتطبيقات الشبكات والمرافق الميكانيكية.',
    },
  },
  {
    type: 'Type 3',
    code: 'PP-R',
    name: { en: 'Polypropylene Random Copolymer', ar: 'بولي بروبلين راندوم كوبوليمر (PP-R)' },
    highlight: true,
    summary: {
      en: 'Core Green Pipes resin engineered for demanding pressurized hot and cold potable water, heating, and ventilation networks.',
      ar: 'الخامة الأساسية لأنظمة الأنابيب الخضراء، مصممة لتطبيقات المياه الساخنة والباردة المضغوطة والتدفئة والتهوية.',
    },
  },
];

export const PPR_MATERIAL_ADVANTAGES: LocalizedText[] = [
  {
    en: 'High resistance to chemical corrosion while enduring elevated temperatures and pressures in hot and cold supply networks.',
    ar: 'مقاومة عالية للتآكل الكيميائي مع تحمل درجات الحرارة والضغوط المرتفعة في شبكات المياه الساخنة والباردة.',
  },
  {
    en: 'Flexible routing that adapts cleanly to complex building layouts and tight mechanical shafts.',
    ar: 'مرونة تساعد على مواءمة تصميم الشبكة بسهولة حتى في المسارات المعقدة أو المساحات الضيقة.',
  },
  {
    en: 'Hygienic, non-toxic, and leak-proof jointing achieved through homogeneous hot-melt fusion welding.',
    ar: 'صحية وغير سامة ومانعة للتسرب بفضل تقنية اللحام الحراري المتجانس.',
  },
  {
    en: 'Resistant to peeling, scaling, and corrosion — lowering maintenance and replacement costs over decades.',
    ar: 'مقاومة للتقشر والتكلس والتآكل، مما يقلل تكاليف الصيانة والاستبدال على المدى الطويل.',
  },
];

// ---------------------------------------------------------------------------
// 3. QUALITY CONTROL & ASSURANCE (Submittal pp. 02, 07–08)
// ---------------------------------------------------------------------------
export const QC_MANUFACTURING_CONTROLS: LocalizedText[] = [
  {
    en: 'Precision machinery and automated extrusion systems.',
    ar: 'مكائن تصنيع دقيقة وأنظمة بثق وأتمتة متقدمة.',
  },
  {
    en: 'Highly trained engineers and skilled production personnel.',
    ar: 'مهندسون وفنيو إنتاج مدربون وذوو كفاءة عالية.',
  },
  {
    en: 'Real-time ultrasonic wall-thickness and geometry measurements.',
    ar: 'قياسات فورية بالموجات فوق الصوتية لسماكة الجدار والأبعاد.',
  },
  {
    en: 'In-process data logging and continuous deviation monitoring.',
    ar: 'تسجيل ومراقبة مستمرة لبيانات الإنتاج لرصد وتصحيح أي انحراف فوراً.',
  },
];

export const QC_LAB_TESTS: LocalizedText[] = [
  {
    en: 'Dimensional and physical testing to DIN & SASO ISO tolerances.',
    ar: 'الاختبارات الفيزيائية وقياسات الأبعاد وفق معايير DIN وSASO ISO.',
  },
  {
    en: 'Raw material and chemical composition analysis.',
    ar: 'تحليل التركيب الكيميائي وفحص جودة المواد الخام.',
  },
  {
    en: 'Accelerated hydrostatic pressure testing simulating long-term service.',
    ar: 'اختبارات الضغط الهيدروستاتيكي المعجّل لمحاكاة الأداء طويل الأمد.',
  },
  {
    en: 'Thermal and mechanical performance verification before dispatch.',
    ar: 'التحقق من الأداء الحراري والميكانيكي قبل اعتماد الشحن.',
  },
];

// ---------------------------------------------------------------------------
// 4. PHYSICAL, THERMAL & MECHANICAL PROPERTIES (Submittal pp. 09–10)
// ---------------------------------------------------------------------------
export type PropertyCategory = 'all' | 'physical' | 'thermal' | 'mechanical';

export interface PprPropertyRow {
  id: string;
  category: Exclude<PropertyCategory, 'all'>;
  property: LocalizedText;
  unit: string;
  value: string;
  valueAr?: string;
  reference: string;
  referenceAr?: string;
}

export const PPR_PROPERTIES: PprPropertyRow[] = [
  // Physical (3)
  {
    id: 'density',
    category: 'physical',
    property: { en: 'Density at 23°C', ar: 'الكثافة عند 23 م°' },
    unit: 'g/cm³',
    value: '0.90 – 0.91',
    reference: 'ISO 1183',
  },
  {
    id: 'mfi',
    category: 'physical',
    property: { en: 'Melt Flow Index (MFI)', ar: 'مؤشر تدفق الانصهار (MFI)' },
    unit: 'g/10 min',
    value: '0.2 – 0.45 (at 230°C / 2.16 kg)',
    valueAr: '0.2 – 0.45 (عند \u2066230°C\u2069 / 2.16 كجم)',
    reference: 'ISO 1133',
  },
  {
    id: 'color',
    category: 'physical',
    property: { en: 'Color Options', ar: 'خيارات الألوان' },
    unit: '—',
    value: 'Green / Grey / White / Blue',
    valueAr: 'أخضر / رمادي / أبيض / أزرق',
    reference: 'UV stabilized grades available',
    referenceAr: 'تتوفر درجات مقاومة للأشعة فوق البنفسجية (UV)',
  },
  // Thermal (5)
  {
    id: 'thermal-conductivity',
    category: 'thermal',
    property: { en: 'Thermal Conductivity at 60–10°C', ar: 'الموصلية الحرارية عند \u206660–10°C\u2069' },
    unit: 'W/m·K',
    value: '0.24',
    reference: 'ISO 22007, DIN 52612',
  },
  {
    id: 'specific-heat',
    category: 'thermal',
    property: { en: 'Specific Heat Capacity at 20°C', ar: 'السعة الحرارية النوعية عند \u206620°C\u2069' },
    unit: 'J/kg·K',
    value: '2000',
    reference: 'Calorimeter',
    referenceAr: 'المسعر الحراري (Calorimeter)',
  },
  {
    id: 'linear-expansion',
    category: 'thermal',
    property: {
      en: 'Coefficient of Linear Expansion (110–0°C)',
      ar: 'معامل التمدد الطولي (\u2066110–0°C\u2069)',
    },
    unit: 'mm/m·K',
    value: '0.18 – 0.15 × 10⁻⁴',
    reference: 'DIN 53752',
  },
  {
    id: 'working-temp',
    category: 'thermal',
    property: { en: 'Working Temperature Range', ar: 'نطاق درجة حرارة التشغيل' },
    unit: '°C',
    value: '0 to 95',
    valueAr: 'من 0 إلى 95',
    reference: 'Intermittent up to 95°C',
    referenceAr: 'متقطع حتى \u206695°C\u2069',
  },
  {
    id: 'vicat',
    category: 'thermal',
    property: { en: 'Vicat Softening Temperature', ar: 'درجة حرارة التليّن (Vicat)' },
    unit: '°C',
    value: '1 kg: 130  /  5 kg: 60',
    valueAr: '1 كجم: 130  /  5 كجم: 60',
    reference: 'ISO 306',
  },
  // Mechanical (10)
  {
    id: 'yield-strength',
    category: 'mechanical',
    property: {
      en: 'Yield Strength (23°C) — 50 / 100 mm/min',
      ar: 'إجهاد الخضوع (23 م°) — 50 / 100 مم/د',
    },
    unit: 'N/mm²',
    value: '25 / 23',
    reference: 'ISO 527',
  },
  {
    id: 'elongation-yield',
    category: 'mechanical',
    property: {
      en: 'Elongation at Yield (23°C) — 50 / 100 mm/min',
      ar: 'الاستطالة عند الخضوع (23 م°) — 50 / 100 مم/د',
    },
    unit: '%',
    value: '13.51 / 18',
    reference: 'ISO 527',
  },
  {
    id: 'breaking-strength',
    category: 'mechanical',
    property: {
      en: 'Breaking Strength (23°C) — 50 / 100 mm/min',
      ar: 'مقاومة الكسر (23 م°) — 50 / 100 مم/د',
    },
    unit: 'N/mm²',
    value: '21.5 / 34',
    reference: 'ISO 527',
  },
  {
    id: 'elongation-break',
    category: 'mechanical',
    property: {
      en: 'Elongation at Break (23°C) — 50 / 100 mm/min',
      ar: 'الاستطالة عند الكسر (23 م°) — 50 / 100 مم/د',
    },
    unit: '%',
    value: '>500 / >500',
    reference: 'ISO 527',
  },
  {
    id: 'elastic-modulus',
    category: 'mechanical',
    property: { en: 'Elastic Modulus at 23°C', ar: 'معامل المرونة عند 23 م°' },
    unit: 'N/mm²',
    value: '800',
    reference: 'ISO 527',
  },
  {
    id: 'flexural-modulus',
    category: 'mechanical',
    property: { en: 'Flexural Modulus (23°C)', ar: 'معامل الانحناء عند 23 م°' },
    unit: 'N/mm²',
    value: '874',
    reference: 'ISO 527',
  },
  {
    id: 'stiffness-modulus',
    category: 'mechanical',
    property: {
      en: 'Stiffness Modulus, Torsion Test (23°C)',
      ar: 'معامل الصلابة — اختبار الالتواء (23 م°)',
    },
    unit: 'N/mm²',
    value: '185',
    reference: 'DIN 53447',
  },
  {
    id: 'hardness',
    category: 'mechanical',
    property: { en: 'Hardness (Shore D)', ar: 'الصلادة (Shore D)' },
    unit: '—',
    value: '60',
    reference: 'ISO R868',
  },
  {
    id: 'impact-charpy',
    category: 'mechanical',
    property: {
      en: 'Impact Strength (Charpy, 23°C & 0°C)',
      ar: 'مقاومة الصدمات (Charpy عند \u206623°C\u2069 و \u20660°C\u2069)',
    },
    unit: 'kJ/m²',
    value: 'No Break',
    valueAr: 'لا يوجد كسر',
    reference: 'ISO 1/179eA',
  },
  {
    id: 'hydrostatic-resistance',
    category: 'mechanical',
    property: {
      en: 'Hydrostatic Pressure Resistance (20°C & 95°C)',
      ar: 'مقاومة الضغط الهيدروستاتيكي (20 م° و95 م°)',
    },
    unit: 'MPa',
    value: '3.5 – 16',
    reference: 'ISO 3-15874, DIN 8078/8077, ISO 1167',
  },
];

// ---------------------------------------------------------------------------
// 5. FIELDS OF APPLICATION & WHY / WHEN / WHERE (Submittal p. 11)
// ---------------------------------------------------------------------------
export type ApplicationIconKey =
  | 'potable'
  | 'pool'
  | 'irrigation'
  | 'fire'
  | 'chemical'
  | 'industrial'
  | 'heating'
  | 'infrastructure';

export const PPR_APPLICATIONS_GRID: {
  id: string;
  icon: ApplicationIconKey;
  title: LocalizedText;
}[] = [
  {
    id: 'potable-water',
    icon: 'potable',
    title: { en: 'Potable Water Applications', ar: 'شبكات مياه الشرب' },
  },
  {
    id: 'swimming-pool',
    icon: 'pool',
    title: { en: 'Swimming Pool Systems', ar: 'أنظمة المسابح' },
  },
  {
    id: 'irrigation',
    icon: 'irrigation',
    title: { en: 'Irrigation & Agriculture', ar: 'أنظمة الري والزراعة' },
  },
  {
    id: 'fire-protection',
    icon: 'fire',
    title: { en: 'Fire Protection Sprinklers', ar: 'أنظمة رشاشات إطفاء الحريق' },
  },
  {
    id: 'chemical-industrial',
    icon: 'chemical',
    title: { en: 'Chemical Industrial Systems', ar: 'التطبيقات الكيميائية الصناعية' },
  },
  {
    id: 'industrial-buildings',
    icon: 'industrial',
    title: { en: 'Industrial Building Systems', ar: 'أنظمة المباني الصناعية' },
  },
  {
    id: 'underfloor-heating',
    icon: 'heating',
    title: { en: 'Underfloor Heating Systems', ar: 'أنظمة التدفئة الأرضية' },
  },
  {
    id: 'infrastructure',
    icon: 'infrastructure',
    title: { en: 'Infrastructure Systems', ar: 'مشاريع البنية التحتية' },
  },
];

export const PPR_WHY_WHEN_WHERE: {
  id: 'why' | 'when' | 'where';
  kicker: LocalizedText;
  subtitle: LocalizedText;
  body?: LocalizedText;
  bullets?: LocalizedText[];
}[] = [
  {
    id: 'why',
    kicker: { en: 'Why', ar: 'لماذا' },
    subtitle: { en: 'Why we need PPR', ar: 'نختار أنابيب PPR' },
    body: {
      en: 'They are among the most dependable carriers for high-pressure potable hot and cold water in domestic networks, as well as chemical and compressed-air industrial lines — balancing performance with lifecycle value.',
      ar: 'تُعد من أكثر الأنظمة كفاءة لنقل مياه الشرب المضغوطة (الباردة والساخنة) في المباني السكنية، بالإضافة إلى خطوط المواد الكيميائية والهواء المضغوط في التطبيقات الصناعية، بجودة وتكلفة متوازنة.',
    },
  },
  {
    id: 'when',
    kicker: { en: 'When', ar: 'متى' },
    subtitle: { en: 'When we need PPR', ar: 'نعتمد أنظمة PPR' },
    body: {
      en: 'Whenever long-term continuous performance under demanding conditions is required without deviating from standards — and when high environmental stress crack resistance (ESCR) is essential.',
      ar: 'عندما يتطلب المشروع أداءً طويل الأمد في ظروف تشغيل قاسية دون الإخلال بالمعايير الهندسية، وحيث تكون المقاومة العالية للتشقق الناتج عن الإجهاد البيئي (ESCR) مطلوبة.',
    },
  },
  {
    id: 'where',
    kicker: { en: 'Where', ar: 'أين' },
    subtitle: { en: 'Where we need PPR', ar: 'تُستخدم أنظمة PPR' },
    bullets: [
      { en: 'Hot and cold water supply', ar: 'إمدادات المياه الساخنة والباردة' },
      { en: 'Water-tight plumbing systems', ar: 'شبكات السباكة المانعة للتسرب' },
      { en: 'Residential applications', ar: 'المباني والمجمعات السكنية' },
      { en: 'Heating systems', ar: 'أنظمة التدفئة المائية' },
      { en: 'Pressure-resistant networks', ar: 'الشبكات المقاومة للضغط العالي' },
      { en: 'Chemical-resistant pipelines', ar: 'خطوط النقل المقاومة للمواد الكيميائية' },
    ],
  },
];

// ---------------------------------------------------------------------------
// 6. FLOW RATE CHART DATA — PN 20 SDR6 (Submittal p. 12)
//    Digitized linear slopes Q (L/s) per 1.0 m/s velocity matching PDF curves
// ---------------------------------------------------------------------------
export interface FlowCurveSpec {
  diameterMm: number;
  label: string;
  flowAt1Ms: number; // L/s per m/s
  maxVelocity: number; // where line exits top of chart (Q ≈ 2.95 L/s) or 2.0 m/s
  color: string;
  dashed: boolean;
}

export const PN20_FLOW_CURVES: FlowCurveSpec[] = [
  { diameterMm: 75, label: '75 mm', flowAt1Ms: 2.30, maxVelocity: 1.28, color: '#064E3B', dashed: true },
  { diameterMm: 63, label: '63 mm', flowAt1Ms: 1.61, maxVelocity: 1.83, color: '#101814', dashed: true },
  { diameterMm: 50, label: '50 mm', flowAt1Ms: 1.17, maxVelocity: 2.0, color: '#047857', dashed: true },
  { diameterMm: 40, label: '40 mm', flowAt1Ms: 0.79, maxVelocity: 2.0, color: '#101814', dashed: true },
  { diameterMm: 32, label: '32 mm', flowAt1Ms: 0.51, maxVelocity: 2.0, color: '#059669', dashed: true },
  { diameterMm: 25, label: '25 mm', flowAt1Ms: 0.31, maxVelocity: 2.0, color: '#101814', dashed: true },
  { diameterMm: 20, label: '20 mm', flowAt1Ms: 0.19, maxVelocity: 2.0, color: '#10B981', dashed: true },
];

// ---------------------------------------------------------------------------
// 7. PRESSURE CLARIFICATION TABLE — SDR vs PN (Submittal p. 14)
// ---------------------------------------------------------------------------
export interface SdrPressureRow {
  sdr: string;
  pn: string;
  range: string;
  ringRatio: number; // visual inner/outer wall ratio (higher = thicker wall)
}

export const SDR_PRESSURE_TABLE: SdrPressureRow[] = [
  { sdr: 'SDR11', pn: 'PN10', range: 'Ø16–Ø315', ringRatio: 0.09 },
  { sdr: 'SDR9', pn: 'PN12', range: 'Ø16–Ø315', ringRatio: 0.115 },
  { sdr: 'SDR7.4', pn: 'PN16', range: 'Ø16–Ø315', ringRatio: 0.14 },
  { sdr: 'SDR6', pn: 'PN20', range: 'Ø16–Ø315', ringRatio: 0.17 },
  { sdr: 'SDR5', pn: 'PN25', range: 'Ø16–Ø315', ringRatio: 0.205 },
];

// ---------------------------------------------------------------------------
// 8. PN 10 PLAIN PPR PIPES PRODUCT RANGE (Submittal p. 15)
// ---------------------------------------------------------------------------
export interface Pn10PipeSpecRow {
  size: string;
  dimension: string;
  outerDia: string;
  wallMin: string;
  wallMax: string;
  ovality: string;
  innerDia: string;
  weightKgM: string;
}

export const PN10_PIPE_SPECS: Pn10PipeSpecRow[] = [
  { size: 'P10 - 20', dimension: '20 × 1.90mm', outerDia: '20 + 0.30mm', wallMin: '1.90', wallMax: '2.30', ovality: '1.2', innerDia: '16.2', weightKgM: '0.107' },
  { size: 'P10 - 25', dimension: '25 × 2.30mm', outerDia: '25 + 0.30mm', wallMin: '2.30', wallMax: '2.80', ovality: '1.2', innerDia: '20.4', weightKgM: '0.164' },
  { size: 'P10 - 32', dimension: '32 × 2.90mm', outerDia: '32 + 0.30mm', wallMin: '2.90', wallMax: '3.40', ovality: '1.3', innerDia: '26.2', weightKgM: '0.261' },
  { size: 'P10 - 40', dimension: '40 × 3.70mm', outerDia: '40 + 0.40mm', wallMin: '3.70', wallMax: '4.10', ovality: '1.4', innerDia: '32.6', weightKgM: '0.412' },
  { size: 'P10 - 50', dimension: '50 × 4.60mm', outerDia: '50 + 0.50mm', wallMin: '4.60', wallMax: '5.30', ovality: '1.5', innerDia: '40.8', weightKgM: '0.638' },
  { size: 'P10 - 63', dimension: '63 × 5.80mm', outerDia: '63 + 0.60mm', wallMin: '5.80', wallMax: '6.60', ovality: '1.6', innerDia: '51.4', weightKgM: '1.01' },
  { size: 'P10 - 75', dimension: '75 × 6.80mm', outerDia: '75 + 0.70mm', wallMin: '6.80', wallMax: '7.70', ovality: '1.6', innerDia: '61.4', weightKgM: '1.41' },
  { size: 'P10 - 90', dimension: '90 × 8.20mm', outerDia: '90 + 0.90mm', wallMin: '8.20', wallMax: '9.20', ovality: '1.8', innerDia: '73.6', weightKgM: '2.03' },
  { size: 'P10 - 110', dimension: '110 × 10.00mm', outerDia: '110 + 0.90mm', wallMin: '10.00', wallMax: '11.30', ovality: '2.2', innerDia: '90.0', weightKgM: '3.01' },
];

export const PN10_META = [
  { label: { en: 'Pressure Rating', ar: 'تصنيف الضغط' }, value: 'PN 10' },
  { label: { en: 'SDR Class', ar: 'نسبة الأبعاد (SDR)' }, value: '11' },
  { label: { en: 'Standards', ar: 'المواصفات' }, value: 'DIN 8077/78, SASO-ISO-15874 + Class A' },
  { label: { en: 'Material', ar: 'المادة' }, value: 'PPR TYPE 3' },
  { label: { en: 'Size Range', ar: 'نطاق المقاسات' }, value: '20 – 110 mm' },
];
