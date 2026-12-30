import {
  ApplicationSector,
  CertificationItem,
  Language,
  LocalizedText,
  PageId,
  PressureTestStage,
  ProductSystem,
} from '../types/site';
import { OPTIMIZED_IMAGES } from './assets';

export function t(text: LocalizedText, lang: Language): string {
  return text[lang];
}

export const COMPANY_INFO = {
  name: { en: 'Green Pipes', ar: 'الأنابيب الخضراء' },
  legalName: {
    en: 'Green Pipes Company',
    ar: 'شركة الأنابيب الخضراء',
  },
  founder: {
    name: {
      en: 'Mohammed bin Abdullah Al-Hussain',
      ar: 'محمد بن عبدالله الحسين',
    },
    role: {
      en: 'Founder and Chairman of the Company',
      ar: 'المؤسس ورئيس مجلس الإدارة',
    },
    bio: {
      en: 'Trained technically at the Royal Institute and bringing a 27-year career in the government sector at the Ministry of Information, Mohammed established Green Pipes following extensive entrepreneurial leadership across major government projects and commercial agencies in the Kingdom of Saudi Arabia.',
      ar: 'تأهل تقنياً في المعهد الملكي ويمتلك مسيرة مهنية تمتد لـ 27 عاماً في القطاع الحكومي بوزارة الإعلام، قبل أن يؤسس شركة الأنابيب الخضراء امتداداً لخبرته الريادية في تنفيذ المشاريع الحكومية الكبرى والوكالات التجارية داخل المملكة العربية السعودية.',
    },
  },
  ceo: {
    name: {
      en: 'Abdullah bin Mohammed Al-Hussain',
      ar: 'عبدالله بن محمد الحسين',
    },
    role: { en: 'Chief Executive Officer', ar: 'الرئيس التنفيذي' },
    bio: {
      en: 'Leading Green Pipes Company’s operational execution and industrial growth across its Riyadh headquarters and 20,000 m² Al-Kharj manufacturing facility — advancing thermoplastic piping production, SASO and WRAS compliance, and dependable supply for residential, commercial, and infrastructure projects throughout the Kingdom.',
      ar: 'يقود المسيرة التشغيلية والنمو الصناعي لشركة الأنابيب الخضراء انطلاقاً من المقر الرئيسي بالرياض والمنشأة الصناعية بالخرج بمساحة 20,000 م² — مع التركيز على تطوير إنتاج أنظمة الأنابيب الحرارية، والالتزام باعتمادات SASO وWRAS، وضمان الإمداد الموثوق للمشاريع السكنية والتجارية ومشاريع البنية التحتية في المملكة.',
    },
  },
  boardOfDirectors: [
    {
      id: 'director-1',
      name: { en: 'Ibrahim bin Mohammed Al-Hussain', ar: 'ابراهيم بن محمد الحسين' },
      role: { en: 'Board Member', ar: 'عضو مجلس الإدارة' },
      image: '/assets/aistudio/_______________2ab374e2.jpg',
      alt: {
        en: 'Ibrahim bin Mohammed Al-Hussain — Board Member',
        ar: 'ابراهيم بن محمد الحسين — عضو مجلس الإدارة',
      },
      objectPosition: 'object-top',
    },
    {
      id: 'director-2',
      name: { en: 'Ibrahim Al-Hudhaif', ar: 'ابراهيم الحضيف' },
      role: { en: 'Board Member', ar: 'عضو مجلس الإدارة' },
      image: '/assets/aistudio/_______________965d89dc.jpeg',
      alt: {
        en: 'Ibrahim Al-Hudhaif — Board Member',
        ar: 'ابراهيم الحضيف — عضو مجلس الإدارة',
      },
      objectPosition: 'object-[50%_14%]',
    },
    {
      id: 'director-3',
      name: { en: 'Mohamed Abu Haider', ar: 'محمد ابوحيدر' },
      role: { en: 'Board Member', ar: 'عضو مجلس الإدارة' },
      image: '/assets/aistudio/Mohamed_I._Haider_____________11dd9de1.png',
      alt: {
        en: 'Mohamed Abu Haider — Board Member',
        ar: 'محمد ابوحيدر — عضو مجلس الإدارة',
      },
      objectPosition: 'object-top',
    },
  ],
  headOffice: {
    label: { en: 'Head Office — Riyadh', ar: 'المقر الرئيسي — الرياض' },
    address: {
      en: 'Al-Rayyan District, Eastern Ring Branch Road (between Exit 13 & 14), Riyadh, Saudi Arabia',
      ar: 'حي الريان، طريق الدائري الشرقي الفرعي (بين مخرج 13 و14)، الرياض، المملكة العربية السعودية',
    },
  },
  factory: {
    label: { en: 'Manufacturing Facility — Al-Kharj', ar: 'المنشأة الصناعية — الخرج' },
    address: {
      en: 'Al-Kharj Industrial Area, Riyadh Region, Saudi Arabia',
      ar: 'المنطقة الصناعية بالخرج، منطقة الرياض، المملكة العربية السعودية',
    },
    areaSqm: '20,000',
  },
  phones: ['+966 11 249 4654', '+966 11 249 6100'],
  poBox: {
    en: '102116, Riyadh 11675',
    ar: '102116، الرياض 11675',
  },
  establishedYear: '1994',
  email: 'sales@greenpipes.com.sa',
  website: 'https://greenpipes.com.sa',
};

export const FACTORY_GALLERY: {
  id: string;
  src: string;
  srcSet: string;
  thumbnailSrc: string;
  lightboxSrc: string;
  lightboxSrcSet: string;
  width: number;
  height: number;
  caption: LocalizedText;
  objectPosition?: string;
}[] = [
  {
    id: 'factory-signage',
    ...OPTIMIZED_IMAGES.factoryExterior,
    caption: {
      en: 'Green Pipes Factory — Main Signage Façade, Al-Kharj',
      ar: 'مصنع الأنابيب الخضراء — الواجهة الرئيسية بالخرج',
    },
    objectPosition: 'object-center',
  },
];

export const MANUFACTURING_GALLERY: {
  id: string;
  src: string;
  srcSet: string;
  thumbnailSrc: string;
  lightboxSrc: string;
  lightboxSrcSet: string;
  width: number;
  height: number;
  caption: LocalizedText;
  objectPosition?: string;
}[] = [
  {
    id: 'production-hall-ppr',
    ...OPTIMIZED_IMAGES.factoryHallPpr,
    caption: {
      en: 'Production Hall — Bundled Green PPR Pipes & Extrusion Lines',
      ar: 'صالة الإنتاج — حزم أنابيب PPR الخضراء وخطوط البثق',
    },
    objectPosition: 'object-center',
  },
  {
    id: 'hdpe-raw-materials',
    ...OPTIMIZED_IMAGES.factoryHdpeMaterials,
    caption: {
      en: 'Factory Interior — Stacked Black HDPE Pipes & Raw Materials',
      ar: 'داخل المصنع — أنابيب HDPE السوداء المكدسة والمواد الخام',
    },
    objectPosition: 'object-center',
  },
  {
    id: 'ppr-bundles-extrusion',
    ...OPTIMIZED_IMAGES.factoryExtrusionBundles,
    caption: {
      en: 'Extrusion Floor — Wrapped Green PPR Pipe Bundles',
      ar: 'أرضية البثق — حزم أنابيب PPR الخضراء المغلفة',
    },
    objectPosition: 'object-center',
  },
];

export const NAV_ITEMS: { id: PageId; label: LocalizedText }[] = [
  { id: 'home', label: { en: 'Home', ar: 'الرئيسية' } },
  { id: 'about', label: { en: 'About', ar: 'عن الشركة' } },
  { id: 'products', label: { en: 'Products', ar: 'المنتجات' } },
  { id: 'manufacturing', label: { en: 'Manufacturing', ar: 'التصنيع' } },
  { id: 'quality', label: { en: 'Quality', ar: 'الجودة والشهادات' } },
  { id: 'projects', label: { en: 'Applications', ar: 'القطاعات والتطبيقات' } },
  { id: 'contact', label: { en: 'Contact', ar: 'تواصل معنا' } },
];

export const VERIFIED_METRICS: {
  value: string;
  unit?: LocalizedText;
  label: LocalizedText;
  detail: LocalizedText;
}[] = [
  {
    value: '30+',
    unit: { en: 'Years', ar: 'عاماً' },
    label: { en: 'Industry Experience', ar: 'خبرة صناعية وتجارية' },
    detail: {
      en: 'Over three decades in piping systems, technical supply, and Saudi industrial excellence.',
      ar: 'أكثر من ثلاثة عقود من الخبرة في أنظمة الأنابيب والتوريد الفني والصناعة الوطنية.',
    },
  },
  {
    value: '20,000',
    unit: { en: 'm²', ar: 'م²' },
    label: { en: 'Al-Kharj Facility', ar: 'مساحة مصنع الخرج' },
    detail: {
      en: 'Purpose-built manufacturing complex in Al-Kharj Industrial Area with integrated production lines.',
      ar: 'منشأة صناعية متكاملة في المنطقة الصناعية بالخرج مجهزة بخطوط إنتاج حديثة.',
    },
  },
  {
    value: '15',
    unit: { en: 'Years', ar: 'عاماً' },
    label: { en: 'Comprehensive Warranty', ar: 'ضمان شامل ومعتمد' },
    detail: {
      en: 'Backed by inspection, tile restoration, and replacement coverage under approved terms.',
      ar: 'يشمل الفحص وإعادة التبليط والاستبدال وفق الشروط المعتمدة بعد اجتياز الاختبارات.',
    },
  },
  {
    value: '3',
    unit: { en: 'Stages', ar: 'مراحل' },
    label: { en: 'Complimentary Pressure Tests', ar: 'اختبار ضغط مجاني' },
    detail: {
      en: 'Supervised hydrostatic verification performed on-site prior to warranty issuance.',
      ar: 'فحوصات ضغط هيدروستاتيكية ميدانية تحت إشراف فريقنا قبل إصدار شهادة الضمان.',
    },
  },
];

export const PRODUCT_SYSTEMS: ProductSystem[] = [
  {
    slug: 'pprc',
    categoryKey: 'pprc',
    code: '01',
    name: {
      en: 'Polypropylene Pipes & Fittings (PPR / PPRC)',
      ar: 'أنابيب ووصلات البولي بروبلين (PPR / PPRC)',
    },
    shortName: { en: 'PPR / PPRC Systems', ar: 'أنظمة PPR / PPRC' },
    tagline: {
      en: 'Pressurized hot & cold water distribution built for Saudi building standards.',
      ar: 'أنظمة مضغوطة للمياه الباردة والساخنة مطابقة للمواصفات السعودية والأوروبية.',
    },
    summary: {
      en: 'Engineered for domestic water networks, pressurized plumbing, commercial building services, and hydronic radiant heating and cooling installations.',
      ar: 'مصممة لشبكات المياه المنزلية، والسباكة المضغوطة، وخدمات المباني التجارية، وأنظمة التدفئة والتبريد المائية.',
    },
    description: [
      {
        en: 'Green Pipes Polypropylene Random Copolymer (PPR / PPRC) piping systems are manufactured at our Al-Kharj Industrial Area facility to satisfy demanding hot and cold water distribution requirements across residential, commercial, and institutional buildings.',
        ar: 'تُصنّع أنابيب ووصلات البولي بروبلين (PPR / PPRC) في مصنع الأنابيب الخضراء بالمنطقة الصناعية بالخرج لتلبية متطلبات شبكات المياه الباردة والساخنة في المشاريع السكنية والتجارية والمؤسسية.',
      },
      {
        en: 'Produced under ISO 9001 quality management protocols and verified against Saudi (SASO) and relevant European standards, every system pairs with complimentary three-stage on-site pressure testing to qualify for our 15-year comprehensive warranty.',
        ar: 'تخضع كافة خطوط الإنتاج لنظام إدارة الجودة ISO 9001 ومعايير الهيئة السعودية للمواصفات والمقاييس والجودة (SASO) والمعايير الأوروبية ذات الصلة، مع أهلية النظام للضمان الشامل لمدة 15 عاماً بعد اجتياز مراحل اختبار الضغط الثلاث المجانية.',
      },
    ],
    imageKey: 'pprc',
    pressureSummary: { en: 'PN16 / PN20 Pressure Classes', ar: 'فئات ضغط PN16 / PN20' },
    standards: ['SASO', 'WRAS', 'DIN', 'ISO 9001'],
    applications: [
      { en: 'Hot & cold potable water plumbing', ar: 'سباكة المياه الصالحة للشرب الباردة والساخنة' },
      { en: 'Residential & commercial building networks', ar: 'شبكات المياه للمباني السكنية والتجارية' },
      { en: 'Hydronic radiant heating & cooling', ar: 'أنظمة التدفئة والتبريد المائية' },
      { en: 'Pressurized mechanical riser lines', ar: 'الخطوط الميكانيكية المضغوطة داخل المباني' },
    ],
    features: [
      {
        en: 'Compliant with recognized Saudi (SASO) and European piping standards',
        ar: 'متوافقة مع المواصفات القياسية السعودية (SASO) والمعايير الأوروبية المعتمدة',
      },
      {
        en: 'WRAS-aligned material suitability for potable water applications',
        ar: 'مواد متوافقة مع اشتراطات WRAS لتطبيقات المياه الصالحة للشرب',
      },
      {
        en: 'Backed by 3-stage complimentary field pressure verification',
        ar: 'مدعومة ببرنامج اختبار الضغط الميداني المجاني من ثلاث مراحل',
      },
      {
        en: 'Eligible for the 15-year comprehensive Green Pipes warranty',
        ar: 'مؤهلة للحصول على ضمان الأنابيب الخضراء الشامل لمدة 15 عاماً',
      },
    ],
    specRows: [
      {
        label: { en: 'Material Class', ar: 'نوع المادة' },
        value: { en: 'Polypropylene Random Copolymer (PPR / PPRC)', ar: 'بولي بروبلين عشوائي (PPR / PPRC)' },
      },
      {
        label: { en: 'Verified Pressure Classes', ar: 'فئات الضغط الموثقة' },
        value: { en: 'PN16, PN20 (project-specific schedule on submittal)', ar: 'PN16 وPN20 (جداول المشروع عند الاعتماد)' },
      },
      {
        label: { en: 'Applicable Standards', ar: 'المعايير المطبقة' },
        value: { en: 'SASO, WRAS compliance, relevant DIN standards', ar: 'SASO، توافق WRAS، ومعايير DIN ذات الصلة' },
      },
      {
        label: { en: 'Manufacturing Origin', ar: 'بلد وموقع التصنيع' },
        value: { en: 'Al-Kharj Industrial Area, Saudi Arabia (Saudi Made)', ar: 'المنطقة الصناعية بالخرج، المملكة العربية السعودية (صناعة سعودية)' },
      },
      {
        label: { en: 'Diameter & Wall-Thickness Matrix', ar: 'جدول الأقطار وسماكة الجدار' },
        value: {
          en: 'Provided directly via official technical submittal',
          ar: 'يتوفر عبر نشرة الاعتماد الفني الرسمية عند الطلب',
        },
      },
      {
        label: { en: 'Warranty Eligibility', ar: 'الضمان المعتمد' },
        value: {
          en: '15-year comprehensive warranty (after 3 pressure tests)',
          ar: 'ضمان شامل لمدة 15 عاماً (بعد اجتياز 3 اختبارات ضغط)',
        },
      },
    ],
    submittalNote: {
      en: 'To maintain technical accuracy, exact diameter schedules, thermal curves, and installation manuals are supplied directly by Green Pipes engineering with every project submittal.',
      ar: 'حرصاً على الدقة الهندسية، يتم تزويد العملاء بجداول الأقطار التفصيلية ومنحنيات الحرارة وأدلة التركيب المعتمدة مباشرة من القسم الهندسي عند تقديم طلب الاعتماد الفني.',
    },
  },
  {
    slug: 'hdpe',
    categoryKey: 'hdpe',
    code: '02',
    name: {
      en: 'Polyethylene Pipes & Fittings (HDPE)',
      ar: 'أنابيب ووصلات البولي إيثيلين (HDPE)',
    },
    shortName: { en: 'HDPE Systems', ar: 'أنظمة HDPE' },
    tagline: {
      en: 'Corrosion-resistant infrastructure piping engineered for underground durability.',
      ar: 'حلول بنية تحتية مقاومة للتآكل مصممة للشبكات المدفونة والتطبيقات الصناعية.',
    },
    summary: {
      en: 'High-density polyethylene piping systems developed for underground water supply networks, sewerage, drainage, gas distribution, and industrial lines.',
      ar: 'أنظمة بولي إيثيلين عالي الكثافة لشبكات إمدادات المياه المدفونة، والصرف الصحي، وتوزيع الغاز، والخطوط الصناعية.',
    },
    description: [
      {
        en: 'Built for buried infrastructure and demanding environments, Green Pipes HDPE systems combine flexibility, long-term structural toughness, and strong resistance to chemical exposure and corrosion.',
        ar: 'صُممت أنظمة البولي إيثيلين عالي الكثافة (HDPE) لتعمل بكفاءة عالية في شبكات البنية التحتية المدفونة والبيئات القاسية، حيث تجمع بين المرونة والمتانة ومقاومة التآكل والمواد الكيميائية.',
      },
      {
        en: 'Manufactured under strict quality, environmental, and occupational safety management systems (ISO 9001, ISO 14001, ISO 45001), our HDPE solutions serve civil contractors, utilities, and industrial developers across the Kingdom.',
        ar: 'تُنتج أنابيب ووصلات HDPE وفق أنظمة الجودة والبيئة والسلامة المهنية (ISO 9001 وISO 14001 وISO 45001) لخدمة شركات المقاولات ومشاريع البنية التحتية والمنشآت الصناعية.',
      },
    ],
    imageKey: 'hdpe',
    pressureSummary: { en: 'Infrastructure & Industrial Grades', ar: 'فئات للبنية التحتية والصناعة' },
    standards: ['SASO', 'ISO 9001', 'ISO 14001', 'ISO 45001'],
    applications: [
      { en: 'Underground water supply networks', ar: 'شبكات إمدادات المياه المدفونة' },
      { en: 'Municipal sewerage & drainage systems', ar: 'أنظمة الصرف الصحي وتصريف المياه' },
      { en: 'Gas distribution infrastructure', ar: 'شبكات توزيع الغاز' },
      { en: 'Industrial fluid & chemical process lines', ar: 'الخطوط الصناعية ونقل السوائل' },
    ],
    features: [
      {
        en: 'High resistance to soil corrosion and aggressive chemical environments',
        ar: 'مقاومة عالية للتآكل الناتج عن التربة والبيئات الكيميائية',
      },
      {
        en: 'Mechanical flexibility accommodating underground ground movement',
        ar: 'مرونة ميكانيكية تستوعب حركة التربة في الشبكات المدفونة',
      },
      {
        en: 'Produced at Al-Kharj under integrated ISO quality & safety standards',
        ar: 'تُصنّع في مصنع الخرج تحت منظومة الجودة والسلامة المتكاملة ISO',
      },
      {
        en: 'Paired with coordinated HDPE fittings for reliable network continuity',
        ar: 'متوافقة مع وصلات HDPE لضمان تكامل وسلامة الشبكة',
      },
    ],
    specRows: [
      {
        label: { en: 'Material Class', ar: 'نوع المادة' },
        value: { en: 'High-Density Polyethylene (HDPE)', ar: 'بولي إيثيلين عالي الكثافة (HDPE)' },
      },
      {
        label: { en: 'Primary Use Cases', ar: 'الاستخدامات الرئيسية' },
        value: { en: 'Underground water, sewerage, drainage, gas & industrial', ar: 'المياه المدفونة، الصرف الصحي، التصريف، الغاز والصناعة' },
      },
      {
        label: { en: 'Quality & Safety Systems', ar: 'أنظمة الجودة والسلامة' },
        value: { en: 'ISO 9001:2015, ISO 14001, ISO 45001, SASO', ar: 'ISO 9001:2015 وISO 14001 وISO 45001 وSASO' },
      },
      {
        label: { en: 'Manufacturing Origin', ar: 'بلد وموقع التصنيع' },
        value: { en: 'Al-Kharj Industrial Area, Saudi Arabia (Saudi Made)', ar: 'المنطقة الصناعية بالخرج، المملكة العربية السعودية (صناعة سعودية)' },
      },
      {
        label: { en: 'SDR / OD / Coil Schedule', ar: 'جداول الأقطار و SDR واللفات' },
        value: {
          en: 'Provided directly via official technical submittal',
          ar: 'يتوفر عبر نشرة الاعتماد الفني الرسمية عند الطلب',
        },
      },
    ],
    submittalNote: {
      en: 'Exact SDR classes, outside diameters, fusion parameters, and project datasheets are issued directly by our technical team upon RFQ submission.',
      ar: 'يتم إصدار فئات SDR والأقطار الخارجية ومعايير اللحام والنشرات الفنية الخاصة بكل مشروع مباشرة عبر فريقنا الفني عند تقديم طلب التسعير.',
    },
  },
  {
    slug: 'valves-fittings',
    categoryKey: 'components',
    code: '03',
    name: {
      en: 'Associated Valves & Grooved Fittings',
      ar: 'الصمامات والوصلات الملحقة والمخددة',
    },
    shortName: { en: 'Valves & Fittings', ar: 'الصمامات والوصلات' },
    tagline: {
      en: 'Coordinated flow-control components designed for complete system integrity.',
      ar: 'مكونات تحكم وتوصيل متكاملة لضمان موثوقية شبكات الأنابيب.',
    },
    summary: {
      en: 'Complementary valves and grooved fittings supplied alongside our PPR and HDPE piping systems to deliver single-source reliability on project sites.',
      ar: 'صمامات ووصلات مخددة تُورّد بالتكامل مع أنظمة PPR وHDPE لتوفير حلول موثوقة وموحدة للمشاريع.',
    },
    description: [
      {
        en: 'A piping network is only as dependable as its joints and isolation hardware. Green Pipes supplies associated valves and grooved fittings engineered to integrate cleanly with our core thermoplastic piping lines.',
        ar: 'تعتمد موثوقية أي شبكة أنابيب على كفاءة وصلاتها ومكونات التحكم بها، لذا توفر الأنابيب الخضراء صمامات ووصلات مخددة متوافقة مع أنظمتها الأساسية لضمان تكامل الأداء.',
      },
      {
        en: 'Whether specifying residential plumbing isolation or commercial mechanical room manifolds, our supply team coordinates compatible assemblies matched to your project drawings.',
        ar: 'سواء لمشاريع السباكة السكنية أو غرف الميكانيك في المباني التجارية، يعمل فريق التوريد على مواءمة المكونات والوصلات وفق مخططات المشروع.',
      },
    ],
    imageKey: 'infrastructure',
    pressureSummary: { en: 'Project-Matched Assemblies', ar: 'تجميعات مخصصة حسب المشروع' },
    standards: ['SASO', 'ISO 9001', 'Saudi Made'],
    applications: [
      { en: 'Mechanical room isolation & manifold assemblies', ar: 'غرف الميكانيك وشبكات التجميع والعزل' },
      { en: 'Commercial & institutional plumbing risers', ar: 'الصواعد الميكانيكية في المباني التجارية والمؤسسية' },
      { en: 'Network tie-ins and directional transitions', ar: 'ربط الشبكات والتحويلات الاتجاهية' },
    ],
    features: [
      {
        en: 'Single-supplier coordination with PPR/PPRC and HDPE orders',
        ar: 'توريد متكامل من مصدر واحد مع طلبات أنظمة PPR وHDPE',
      },
      {
        en: 'Verified supply compatibility for commercial & infrastructure contractors',
        ar: 'توافق فني موثوق لمقاولي المشاريع التجارية والبنية التحتية',
      },
      {
        en: 'Technical specification support directly from our Riyadh headquarters',
        ar: 'دعم فني ومواصفات مباشرة من المقر الرئيسي بالرياض',
      },
    ],
    specRows: [
      {
        label: { en: 'Component Range', ar: 'نطاق المكونات' },
        value: { en: 'Associated valves, PPR/HDPE fittings & grooved fittings', ar: 'صمامات، وصلات PPR وHDPE، ووصلات مخددة' },
      },
      {
        label: { en: 'System Compatibility', ar: 'التوافق مع الأنظمة' },
        value: { en: 'Green Pipes PPR/PPRC and HDPE piping networks', ar: 'شبكات الأنابيب الخضراء من أنظمة PPR وHDPE' },
      },
      {
        label: { en: 'Supply Model', ar: 'آلية التوريد' },
        value: { en: 'Bill-of-quantities (BOQ) takeoff & project coordination', ar: 'توريد حسب جداول الكميات (BOQ) ومواصفات المشروع' },
      },
      {
        label: { en: 'Technical Documentation', ar: 'الوثائق الفنية' },
        value: {
          en: 'Issued upon request with BOQ specification',
          ar: 'تُزوَّد للعميل مباشرة عند إرسال جدول الكميات',
        },
      },
    ],
    submittalNote: {
      en: 'Share your project BOQ or mechanical schedule through our quotation form to receive verified fitting availability and lead times.',
      ar: 'شارك جدول الكميات (BOQ) أو المخطط الميكانيكي عبر نموذج طلب التسعير للحصول على قائمة الوصلات المتوفرة ومواعيد التوريد.',
    },
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'iso-9001',
    category: 'management',
    code: 'ISO 9001:2015',
    title: { en: 'Quality Management System', ar: 'نظام إدارة الجودة' },
    issuingBody: { en: 'International Organization for Standardization', ar: 'المنظمة الدولية للمعايير' },
    summary: {
      en: 'Certifies consistent manufacturing controls, documented process discipline, and continuous quality improvement across operations.',
      ar: 'يؤكد تطبيق ضوابط تصنيع ثابتة وإجراءات موثقة والتحسين المستمر للجودة في جميع العمليات.',
    },
    scope: {
      en: 'Applies across production planning, raw material verification, extrusion, testing, and customer delivery.',
      ar: 'يشمل تخطيط الإنتاج، فحص المواد الخام، عمليات البثق، الاختبارات، والتسليم.',
    },
  },
  {
    id: 'iso-14001',
    category: 'management',
    code: 'ISO 14001',
    title: { en: 'Environmental Management System', ar: 'نظام الإدارة البيئية' },
    issuingBody: { en: 'International Organization for Standardization', ar: 'المنظمة الدولية للمعايير' },
    summary: {
      en: 'Demonstrates structured environmental stewardship, resource responsibility, and compliance inside our Al-Kharj manufacturing plant.',
      ar: 'يعكس التزام المصنع في الخرج بحماية البيئة والاستخدام المسؤول للموارد والامتثال للاشتراطات البيئية.',
    },
    scope: {
      en: 'Covers responsible waste management, energy discipline, and sustainable industrial manufacturing practices.',
      ar: 'يغطي إدارة المخلفات الصناعية، وكفاءة الطاقة، وممارسات التصنيع المستدام.',
    },
  },
  {
    id: 'iso-45001',
    category: 'management',
    code: 'ISO 45001',
    title: { en: 'Occupational Health & Safety', ar: 'الصحة والسلامة المهنية' },
    issuingBody: { en: 'International Organization for Standardization', ar: 'المنظمة الدولية للمعايير' },
    summary: {
      en: 'Safeguards engineers, technicians, and production teams through preventive workplace risk management protocols.',
      ar: 'يضمن حماية المهندسين والفنيين وفرق الإنتاج عبر إجراءات وقائية لإدارة مخاطر بيئة العمل.',
    },
    scope: {
      en: 'Governs factory-floor safety, equipment handling, laboratory testing environments, and incident prevention.',
      ar: 'ينظم سلامة خطوط الإنتاج والتعامل مع المعدات ومختبرات الفحص والوقاية من الحوادث.',
    },
  },
  {
    id: 'saso',
    category: 'conformity',
    code: 'SASO',
    title: { en: 'Saudi Quality & Conformity', ar: 'شهادة الجودة والمطابقة السعودية' },
    issuingBody: {
      en: 'Saudi Standards, Metrology and Quality Organization',
      ar: 'الهيئة السعودية للمواصفات والمقاييس والجودة',
    },
    summary: {
      en: 'Confirms product conformity with the Kingdom of Saudi Arabia’s mandatory technical regulations for thermoplastic piping systems.',
      ar: 'تثبت مطابقة المنتجات للوائح الفنية الإلزامية في المملكة العربية السعودية لأنظمة الأنابيب الحرارية.',
    },
    scope: {
      en: 'Validates dimensional integrity, mechanical strength, and safe deployment in Saudi construction projects.',
      ar: 'تتحقق من دقة الأبعاد والمتانة الميكانيكية وسلامة الاستخدام في مشاريع البناء السعودية.',
    },
  },
  {
    id: 'wras',
    category: 'conformity',
    code: 'WRAS',
    title: { en: 'Water Regulations Advisory Scheme', ar: 'الامتثال لمعايير مياه الشرب WRAS' },
    issuingBody: { en: 'WRAS Compliance Standard', ar: 'معيار الامتثال لأنظمة المياه' },
    summary: {
      en: 'Supports potable water hygiene suitability, confirming that materials are engineered not to compromise drinking water quality.',
      ar: 'يدعم ملاءمة المواد للاستخدام مع المياه الصالحة للشرب دون التأثير على جودتها أو نقائها.',
    },
    scope: {
      en: 'Relevant to pressurized domestic and commercial drinking water distribution networks.',
      ar: 'مرتبط بشبكات توزيع مياه الشرب المضغوطة في المباني السكنية والتجارية.',
    },
  },
  {
    id: 'saudi-made',
    category: 'origin',
    code: 'SAUDI MADE',
    title: { en: 'Saudi Made National Program', ar: 'علامة صناعة سعودية' },
    issuingBody: { en: 'Saudi Industrial Development Program', ar: 'برنامج صناعة سعودية الوطني' },
    summary: {
      en: 'Recognizes domestic industrial manufacturing inside the Kingdom, reinforcing local supply reliability and national capability.',
      ar: 'تعكس التصنيع الوطني داخل المملكة، مما يعزز موثوقية سلاسل الإمداد المحلية والقدرات الصناعية الوطنية.',
    },
    scope: {
      en: 'Manufactured at the 20,000 m² Green Pipes facility in the Al-Kharj Industrial Area.',
      ar: 'مصنّعة بالكامل في منشأة الأنابيب الخضراء البالغة مساحتها 20,000 م² بالمنطقة الصناعية بالخرج.',
    },
  },
];

export const PRESSURE_TEST_STAGES: PressureTestStage[] = [
  {
    stage: 1,
    label: { en: 'Stage 01', ar: 'المرحلة 01' },
    title: { en: 'Post-Installation Verification', ar: 'بعد التركيب وقبل اللياسة' },
    timing: {
      en: 'Immediately after pipework installation and prior to plastering',
      ar: 'مباشرة بعد تركيب شبكة الأنابيب وقبل أعمال اللياسة',
    },
    description: {
      en: 'Our technical team conducts the first complimentary hydrostatic pressure test on exposed internal lines to detect joint or fusion anomalies while full access remains open.',
      ar: 'ينفذ فريقنا الفني الاختبار الهيدروستاتيكي المجاني الأول للشبكة المكشوفة قبل الإغلاق للتحقق من سلامة اللحامات والوصلات أثناء سهولة الوصول إليها.',
    },
    outcome: {
      en: 'Documented Stage 1 clearance before wall finishing proceeds.',
      ar: 'اعتماد وتوثيق المرحلة الأولى قبل البدء في أعمال التشطيب واللياسة.',
    },
  },
  {
    stage: 2,
    label: { en: 'Stage 02', ar: 'المرحلة 02' },
    title: { en: 'Tank Network & Buried Line Test', ar: 'شبكة الخزان وقبل الدفان' },
    timing: {
      en: 'After tank network connection and prior to backfilling',
      ar: 'بعد تركيب شبكة الخزان وقبل أعمال الدفان',
    },
    description: {
      en: 'A second supervised pressure test verifies the feeder lines, risers, and tank network integrity under sustained pressure before trenches or shafts are sealed.',
      ar: 'يتم إجراء اختبار الضغط الثاني تحت إشراف مهندسي الشركة لفحص خطوط التغذية وشبكة الخزان تحت ضغط مستمر قبل الدفان أو الإغلاق.',
    },
    outcome: {
      en: 'Confirmed leak-free continuity across external and riser networks.',
      ar: 'التأكد الكامل من خلو الشبكات الخارجية وخطوط التغذية من أي تسربات.',
    },
  },
  {
    stage: 3,
    label: { en: 'Stage 03', ar: 'المرحلة 03' },
    title: { en: 'Final Pre-Fixture Inspection', ar: 'الاختبار النهائي قبل الخلاطات' },
    timing: {
      en: 'Prior to final mixer and sanitary fixture installation',
      ar: 'قبل تركيب الخلاطات والأدوات الصحية النهائية',
    },
    description: {
      en: 'The third complimentary inspection validates the complete closed system after construction trades finish adjacent work, unlocking eligibility for the 15-year comprehensive warranty.',
      ar: 'الاختبار المجاني الثالث والأخير للتحقق من سلامة الشبكة بالكامل بعد انتهاء أعمال الموقع المجاورة، تمهيداً لإصدار شهادة الضمان الشامل لمدة 15 عاماً.',
    },
    outcome: {
      en: '15-year comprehensive warranty activation upon approved sign-off.',
      ar: 'تفعيل وإصدار شهادة الضمان الشامل لمدة 15 عاماً وفق الشروط المعتمدة.',
    },
  },
];

export const APPLICATION_SECTORS: ApplicationSector[] = [
  {
    id: 'residential-commercial',
    code: '01',
    title: {
      en: 'Residential & Commercial Building Services',
      ar: 'المباني السكنية والتجارية',
    },
    summary: {
      en: 'Reliable pressurized hot and cold potable water piping for homes, towers, and mixed-use developments.',
      ar: 'شبكات مياه باردة وساخنة مضغوطة وموثوقة للفلل والمجمعات السكنية والأبراج التجارية.',
    },
    systems: { en: 'PPR / PPRC & Valves', ar: 'أنظمة PPR / PPRC والصمامات' },
    description: {
      en: 'Engineered to maintain stable pressure and clean water delivery across villas, residential complexes, offices, and hospitality environments with full three-stage field test coverage.',
      ar: 'مصممة للحفاظ على ثبات الضغط ونقاء المياه في المشاريع السكنية والمكتبية والضيافة مع دعم اختبارات الضغط الميدانية على ثلاث مراحل.',
    },
    imageKey: 'infrastructure',
    highlights: [
      { en: 'Potable hot & cold water distribution', ar: 'توزيع المياه الباردة والساخنة الصالحة للشرب' },
      { en: 'WRAS-aligned hygiene characteristics', ar: 'خصائص صحية متوافقة مع اشتراطات WRAS' },
      { en: '15-year comprehensive warranty eligibility', ar: 'أهلية الضمان الشامل لمدة 15 عاماً' },
    ],
  },
  {
    id: 'hydronic-hvac',
    code: '02',
    title: {
      en: 'Hydronic Radiant Heating & Cooling',
      ar: 'أنظمة التدفئة والتبريد المائية',
    },
    summary: {
      en: 'Thermoplastic piping designed for closed-loop mechanical heating and cooling circuits.',
      ar: 'أنابيب حرارية مخصصة لدارات التدفئة والتبريد المائية المغلقة والأنظمة الميكانيكية.',
    },
    systems: { en: 'PPR / PPRC Systems', ar: 'أنظمة PPR / PPRC' },
    description: {
      en: 'Supports building engineers seeking corrosion-free mechanical distribution lines for radiant heating, chilled water branches, and temperature-controlled commercial corridors.',
      ar: 'توفر للمهندسين الميكانيكيين خطوط توزيع مقاومة للتآكل لتطبيقات التدفئة الإشعاعية والمياه المبردة داخل المباني الحديثة.',
    },
    imageKey: 'pprc',
    highlights: [
      { en: 'Thermal stability for hot & chilled loops', ar: 'ثبات حراري لدارات المياه الساخنة والمبردة' },
      { en: 'Scale and corrosion resistance', ar: 'مقاومة للترسبات والتآكل الداخلي' },
      { en: 'Matched elbows, tees & transition fittings', ar: 'وصلات متكاملة للزوايا والتفرعات والتحويلات' },
    ],
  },
  {
    id: 'underground-water',
    code: '03',
    title: {
      en: 'Underground Water Supply Networks',
      ar: 'شبكات إمدادات المياه المدفونة',
    },
    summary: {
      en: 'Flexible, corrosion-resistant HDPE infrastructure for municipal and district feeder lines.',
      ar: 'بنية تحتية مرنة ومقاومة للتآكل من البولي إيثيلين لخطوط الإمداد الرئيسية والفرعية.',
    },
    systems: { en: 'HDPE Systems', ar: 'أنظمة HDPE' },
    description: {
      en: 'Purpose-engineered for buried water mains across urban expansions, industrial cities, and public utility projects requiring dependable underground resilience.',
      ar: 'مصممة لخطوط المياه الرئيسية المدفونة في التوسعات العمرانية والمدن الصناعية ومشاريع المرافق العامة التي تتطلب تحملاً عالياً.',
    },
    imageKey: 'hdpe',
    highlights: [
      { en: 'Strong chemical & soil corrosion resistance', ar: 'مقاومة عالية للتآكل الكيميائي وتربة الموقع' },
      { en: 'Structural durability under buried loads', ar: 'متانة عالية لتحمل أحمال الدفان تحت الأرض' },
      { en: 'Saudi Made supply from Al-Kharj', ar: 'تصنيع وطني وتوريد مباشر من الخرج' },
    ],
  },
  {
    id: 'sewerage-drainage',
    code: '04',
    title: {
      en: 'Sewerage & Drainage Infrastructure',
      ar: 'أنظمة الصرف الصحي وتصريف المياه',
    },
    summary: {
      en: 'Heavy-duty polyethylene piping engineered for long-term wastewater and stormwater transport.',
      ar: 'أنابيب بولي إيثيلين متينة لنقل مياه الصرف الصحي وتصريف السيول والمياه الجوفية.',
    },
    systems: { en: 'HDPE Systems', ar: 'أنظمة HDPE' },
    description: {
      en: 'Provides civil contractors and municipalities with resilient drainage conduits capable of withstanding challenging ground conditions and corrosive effluent environments.',
      ar: 'تمنح شركات المقاولات والجهات المعنية حلول تصريف موثوقة تتحمل ظروف التربة الصعبة والسوائل ذات الطبيعة الكيميائية.',
    },
    imageKey: 'factory',
    highlights: [
      { en: 'Resistant to aggressive wastewater media', ar: 'مقاومة للسوائل المسببة للتآكل' },
      { en: 'Quality tested under ISO 9001 controls', ar: 'اختبارات جودة وفق نظام ISO 9001' },
      { en: 'Coordinated project delivery logistics', ar: 'تنسيق توريد لوجستي للمشاريع الكبرى' },
    ],
  },
  {
    id: 'gas-industrial',
    code: '05',
    title: {
      en: 'Gas Distribution & Industrial Piping',
      ar: 'شبكات توزيع الغاز والتطبيقات الصناعية',
    },
    summary: {
      en: 'High-integrity thermoplastic solutions tailored for industrial utility corridors and gas networks.',
      ar: 'أنظمة أنابيب حرارية عالية الموثوقية لشبكات توزيع الغاز والمرافق الصناعية.',
    },
    systems: { en: 'HDPE & Grooved Fittings', ar: 'أنظمة HDPE والوصلات المخددة' },
    description: {
      en: 'Produced under occupational health, safety, and environmental standards (ISO 45001 & ISO 14001) to support industrial plants, energy corridors, and specialized process lines.',
      ar: 'تُنتج تحت أنظمة السلامة المهنية والبيئة (ISO 45001 وISO 14001) لخدمة المصانع والمجمعات الصناعية وخطوط نقل الغاز والخدمات.',
    },
    imageKey: 'lab',
    highlights: [
      { en: 'Manufactured under ISO 45001 safety governance', ar: 'تصنيع محكوم بمعيار السلامة ISO 45001' },
      { en: 'Chemical tolerance for industrial media', ar: 'تحمل كيميائي مناسب للوسائط الصناعية' },
      { en: 'Technical submittal coordination with engineers', ar: 'تنسيق فني مباشر لاعتماد المخططات مع المهندسين' },
    ],
  },
];

export const VALUE_PROPOSITIONS: {
  code: string;
  title: LocalizedText;
  description: LocalizedText;
}[] = [
  {
    code: '01',
    title: { en: 'Saudi Manufacturing Strength', ar: 'تصنيع وطني في قلب المملكة' },
    description: {
      en: 'Produced inside our 20,000 m² Al-Kharj Industrial Area facility under the Saudi Made designation, ensuring dependable local supply and project responsiveness.',
      ar: 'تُصنّع منتجاتنا داخل مصنعنا الممتد على مساحة 20,000 م² في المنطقة الصناعية بالخرج تحت شعار صناعة سعودية لضمان سرعة التوريد وموثوقية الإمداد.',
    },
  },
  {
    code: '02',
    title: { en: 'Saudi & European Standards', ar: 'مطابقة للمعايير السعودية والأوروبية' },
    description: {
      en: 'Manufacturing processes and materials are aligned with SASO, WRAS, DIN references, and integrated ISO 9001, 14001, and 45001 management systems.',
      ar: 'تخضع عملياتنا وموادنا لمواصفات SASO وWRAS ومعايير DIN ذات الصلة ومنظومة الإدارة المتكاملة ISO 9001 و14001 و45001.',
    },
  },
  {
    code: '03',
    title: { en: '3-Stage Free Pressure Testing', ar: 'اختبار ضغط مجاني على 3 مراحل' },
    description: {
      en: 'Dedicated field technicians inspect your network after installation, after tank tie-in, and before final fixture mounting—at zero added cost.',
      ar: 'يشرف فريقنا الفني ميدانياً على فحص الشبكة مجاناً بعد التركيب، وبعد شبكة الخزان، وقبل تركيب الخلاطات النهائية.',
    },
  },
  {
    code: '04',
    title: { en: '15-Year Comprehensive Warranty', ar: 'ضمان شامل لمدة 15 عاماً' },
    description: {
      en: 'Verified projects receive written warranty protection covering inspection services, tile removal and reinstallation, and replacement products under approved terms.',
      ar: 'تحصل المشاريع المجتازة للاختبارات على ضمان شامل يغطي الفحص وإزالة وإعادة التبليط وتوريد وتركيب البدائل وفق الشروط المعتمدة.',
    },
  },
  {
    code: '05',
    title: { en: 'Laboratory Quality Verification', ar: 'اختبارات مخبرية دقيقة' },
    description: {
      en: 'Specialized engineers oversee continuous physical, mechanical, and dimensional testing at Al-Kharj before products leave the plant.',
      ar: 'يشرف مهندسون وفنيون متخصصون على الاختبارات الفيزيائية والميكانيكية واختبارات الأبعاد قبل مغادرة المنتجات للمصنع.',
    },
  },
  {
    code: '06',
    title: { en: 'Direct Engineering Support', ar: 'دعم هندسي وفني مباشر' },
    description: {
      en: 'From initial BOQ review to technical submittals and site testing coordination, our Riyadh headquarters works directly with consultants and contractors.',
      ar: 'من مراجعة جداول الكميات وإصدار الاعتمادات الفنية وحتى تنسيق الفحوصات الميدانية، يتواصل مكتبنا بالرياض مباشرة مع الاستشاريين والمقاولين.',
    },
  },
];

export const MANUFACTURING_STEPS: {
  code: string;
  title: LocalizedText;
  description: LocalizedText;
}[] = [
  {
    code: '01',
    title: { en: 'Raw Material Control', ar: 'فحص وضبط المواد الخام' },
    description: {
      en: 'Incoming thermoplastic resins are checked for consistency and specification alignment before entering production lines.',
      ar: 'يتم فحص المواد الخام الحرارية عند الاستلام للتأكد من جودتها ومطابقتها للمواصفات المعتمدة قبل دخولها خطوط الإنتاج.',
    },
  },
  {
    code: '02',
    title: { en: 'Automated Extrusion & Molding', ar: 'البثق الآلي وتشكيل الوصلات' },
    description: {
      en: 'Modern machinery across our 20,000 m² facility runs integrated PPR/PPRC and HDPE extrusion lines overseen by specialized technicians.',
      ar: 'تعمل خطوط الإنتاج الحديثة داخل مساحة 20,000 م² على بثق أنابيب PPR وHDPE وتشكيل وصلاتها بإشراف فني متخصص.',
    },
  },
  {
    code: '03',
    title: { en: 'Physical & Mechanical Testing', ar: 'الاختبارات الفيزيائية والميكانيكية' },
    description: {
      en: 'On-site quality engineers execute rigorous dimensional, physical, and mechanical assessments aligned with Saudi and European standards.',
      ar: 'يُجري مهندسو الجودة اختبارات فيزيائية وميكانيكية وفحوصات أبعاد دقيقة متوافقة مع المعايير السعودية والأوروبية.',
    },
  },
  {
    code: '04',
    title: { en: 'Dispatch & Field Verification', ar: 'الشحن والفحص الميداني بالموقع' },
    description: {
      en: 'Cleared lots ship from Al-Kharj to project sites across Saudi Arabia, supported by our complimentary 3-stage on-site pressure testing team.',
      ar: 'تُشحن الشحنات المعتمدة من الخرج إلى مواقع المشاريع في مختلف مناطق المملكة بدعم فريق اختبار الضغط الميداني المجاني.',
    },
  },
];
