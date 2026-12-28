import { CatalogueCategoryId } from '../types/catalogue';
import { LocalizedText, ProductSlug } from '../types/site';
import { MANIFOLD_IMAGES } from './assets';

export interface StoryChapter {
  id: string;
  code: string;
  label: LocalizedText;
}

export interface StoryProductFamily {
  categoryId: CatalogueCategoryId;
  code: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  imageSrc: string;
  imageAlt: LocalizedText;
  featuredSkus: string[];
  sourcePages: number[];
  relatedSystemSlug?: ProductSlug;
  isMadeToOrder?: boolean;
  highlights: LocalizedText[];
}

export interface StageHotspot {
  id: string;
  number: string;
  x: number;
  y: number;
  skuCode: string;
  label: LocalizedText;
  callout: LocalizedText;
  placement?: 'left' | 'right' | 'top' | 'bottom';
}

export interface DetailGalleryItem {
  id: string;
  skuCode?: string;
  imageSrc: string;
  title: LocalizedText;
  categoryLabel: LocalizedText;
  fact: LocalizedText;
  sourcePage: number;
}

export const STORY_CHAPTERS: StoryChapter[] = [
  { id: 'ch0', code: '00', label: { en: 'Overview', ar: 'نظرة عامة' } },
  { id: 'ch1', code: '01', label: { en: 'Engineering', ar: 'الهندسة' } },
  { id: 'ch2', code: '02', label: { en: 'Product', ar: 'المنتج' } },
  { id: 'ch3', code: '03', label: { en: 'Details', ar: 'التفاصيل' } },
  { id: 'ch4', code: '04', label: { en: 'Craft', ar: 'الدقة' } },
  { id: 'ch5', code: '05', label: { en: 'Quote', ar: 'التسعير' } },
];

export const STORY_PRODUCT_FAMILIES: StoryProductFamily[] = [
  {
    categoryId: 'standard-ppr',
    code: '01',
    title: {
      en: 'Standard PPR / PPRC',
      ar: 'منتجات PPR / PPRC القياسية',
    },
    subtitle: {
      en: 'PN-20 pressurized pipes & fusion fittings',
      ar: 'أنابيب ضغط 20 بار ووصلات لحام حراري',
    },
    description: {
      en: 'Manufactured in Saudi Arabia in 5.8 MT pipe lengths and full diameter ranges from 20MM to 110MM for pressurized hot and cold potable water networks.',
      ar: 'مصنّعة في المملكة بطول 5.8 متر وبمقاسات من 20 إلى 110 ملم لشبكات المياه الساخنة والباردة المضغوطة.',
    },
    imageSrc: '/assets/catalogue/pipes-pn20.jpg',
    imageAlt: {
      en: 'Green Pipes standard PN-20 green PPR pipes',
      ar: 'أنابيب PPR القياسية الخضراء ضغط 20 بار من الأنابيب الخضراء',
    },
    featuredSkus: ['10300', '10402', '10602', '10702'],
    sourcePages: [2],
    relatedSystemSlug: 'pprc',
    highlights: [
      { en: '5.8 MT PN-20 pipes (20–110MM)', ar: 'أنابيب ضغط 20 بار بطول 5.8 متر (20–110 ملم)' },
      { en: 'SASO Quality Mark listed range', ar: 'ضمن النطاق المعتمد بعلامة الجودة SASO' },
      { en: 'Couplers, reducers, elbows, tees & crossovers', ar: 'جلب، نقاصات، أكواع، قسامات وأكواع جمل' },
    ],
  },
  {
    categoryId: 'threaded-fittings',
    code: '02',
    title: {
      en: 'Threaded Fittings',
      ar: 'الوصلات المسننة والمحولات',
    },
    subtitle: {
      en: 'Brass-insert transition adapters & connectors',
      ar: 'محولات ووصلات انتقال بسن نحاسي داخلي وخارجي',
    },
    description: {
      en: 'Precision-molded polypropylene bodies bonded with metallic internal and external threads to connect thermoplastic risers cleanly to fixtures and manifolds.',
      ar: 'قطع بولي بروبلين مصبوبة بدقة ومزودة بسن معدني داخلي وخارجي للربط المحكم مع الخلاطات والمحابس.',
    },
    imageSrc: '/assets/catalogue/transition-female-tee.jpg',
    imageAlt: {
      en: 'Green Pipes brass-threaded transition female tee fitting',
      ar: 'قسام سن داخلي نحاسي من الأنابيب الخضراء',
    },
    featuredSkus: ['11702', '11602', '11411', '12721'],
    sourcePages: [3],
    relatedSystemSlug: 'valves-fittings',
    highlights: [
      { en: 'Round & hexagonal male/female adapters', ar: 'جلب سن دائرية وسداسية داخلية وخارجية' },
      { en: 'Transition elbows & tees (20–110MM)', ar: 'أكواع وقسامات انتقال (20–110 ملم)' },
      { en: 'Double female elbow tap connectors', ar: 'ميزان خلاط بفتحتين مسننتين' },
    ],
  },
  {
    categoryId: 'valves-components',
    code: '03',
    title: {
      en: 'Valves & Components',
      ar: 'الصمامات ومكونات التحكم',
    },
    subtitle: {
      en: 'Flow isolation, unions & concealed valves',
      ar: 'محابس عادية، سكين، دفن، وشد وصل حراري',
    },
    description: {
      en: 'Complete flow-control hardware including stop valves, ball valves, union ball valves, concealed valves, handles, brass rods, and transition unions.',
      ar: 'مجموعة تحكم متكاملة تشمل المحابس العادية والسكين والدفن والقبضات وقلوب النحاس وشد الوصل الحراري.',
    },
    imageSrc: '/assets/catalogue/union-ball-valve.jpg',
    imageAlt: {
      en: 'Green Pipes union ball valve with blue lever handle',
      ar: 'محبس سكين شد وصل من الأنابيب الخضراء',
    },
    featuredSkus: ['11800', '11826', '11920', '12004N'],
    sourcePages: [4],
    relatedSystemSlug: 'valves-fittings',
    highlights: [
      { en: 'Stop valves & ball valves (20–90MM)', ar: 'محابس عادية ومحابس سكين (20–90 ملم)' },
      { en: 'Brass & welded transition unions', ar: 'شد وصل حراري وسن نحاس من الجهتين' },
      { en: 'Concealed valves, Costa handles & extensions', ar: 'محابس دفن، قبضات كوستا وتطويلات' },
    ],
  },
  {
    categoryId: 'tools-equipment',
    code: '04',
    title: {
      en: 'Welding Tools & Equipment',
      ar: 'الأدوات ومعدات اللحام والاختبار',
    },
    subtitle: {
      en: 'Fusion machines, dies & hydrostatic pumps',
      ar: 'ماكينات لحام، لقم، مقصات وأجهزة اختبار ضغط',
    },
    description: {
      en: 'Purpose-matched installation and commissioning tools — from 20–110MM welding dies and fusion kits to hydrostatic pressure test pumps.',
      ar: 'أدوات تركيب وفحص متكاملة تشمل لقم اللحام وماكينات اللحام ومقصات الأنابيب ومكينة اختبار الضغط.',
    },
    imageSrc: '/assets/catalogue/pressure-test-machine.jpg',
    imageAlt: {
      en: 'Green Pipes hydrostatic pressure test machine',
      ar: 'مكينة اختبار الضغط من الأنابيب الخضراء',
    },
    featuredSkus: ['12722', '12404', '12400', '12500'],
    sourcePages: [5],
    highlights: [
      { en: 'Pressure test machine (SKU 12722)', ar: 'مكينة اختبار الضغط (12722)' },
      { en: 'Fusion welding machine & complete suitcase', ar: 'ماكينة لحام وعدة لحام كاملة' },
      { en: 'Welding dies from 20MM up to 110MM', ar: 'لقم لحام من 20 ملم وحتى 110 ملم' },
    ],
  },
  {
    categoryId: 'uv-resistant',
    code: '05',
    title: {
      en: 'UV-Resistant Products',
      ar: 'المنتجات المقاومة للأشعة فوق البنفسجية',
    },
    subtitle: {
      en: 'Black stabilized piping for outdoor exposure',
      ar: 'أنابيب ووصلات ومحابس سوداء للتمديدات الخارجية',
    },
    description: {
      en: 'Full black UV-stabilized range engineered for rooftop headers, exposed runs, and high-irradiance Saudi outdoor installations.',
      ar: 'مجموعة سوداء مقاومة للأشعة فوق البنفسجية مصممة لشبكات الأسطح والتمديدات الخارجية المعرّضة للشمس.',
    },
    imageSrc: '/assets/catalogue/uv-pipes.jpg',
    imageAlt: {
      en: 'Green Pipes black UV-resistant pipes',
      ar: 'أنابيب سوداء مقاومة للأشعة فوق البنفسجية من الأنابيب الخضراء',
    },
    featuredSkus: ['10300-B', '10604-B', '11826-B', '11803-B'],
    sourcePages: [6, 7],
    relatedSystemSlug: 'hdpe',
    highlights: [
      { en: '4MT and 5.8MT UV-resistant pipes', ar: 'أنابيب مقاومة للأشعة بطول 4 متر و5.8 متر' },
      { en: 'Matching UV elbows, tees, reducers & caps', ar: 'أكواع وقسامات ونقاصات وسدادات مقاومة للأشعة' },
      { en: 'UV stop, ball & union ball valves', ar: 'محابس عادية وسكين وشد وصل مقاومة للأشعة' },
    ],
  },
  {
    categoryId: 'custom-manifolds',
    code: '06',
    title: {
      en: 'Custom Manifolds',
      ar: 'تصميم الشبكات حسب الطلب',
    },
    subtitle: {
      en: 'Made-to-order tank headers & valve banks',
      ar: 'تصميم وتنفيذ بطاريات التوزيع وفق المخططات',
    },
    description: {
      en: 'Project-specific manifold assemblies fabricated in both green PPR and black UV-resistant configurations to match approved plumbing layouts.',
      ar: 'تجميعات توزيع مخصصة باللون الأخضر أو الأسود المقاوم للأشعة حسب مخططات السباكة المعتمدة للمشروع.',
    },
    imageSrc: MANIFOLD_IMAGES.greenPpr,
    imageAlt: {
      en: 'Green Pipes custom fabricated green PPR valve manifold',
      ar: 'شبكة توزيع PPR خضراء مخصصة من الأنابيب الخضراء',
    },
    featuredSkus: [],
    sourcePages: [7],
    isMadeToOrder: true,
    highlights: [
      { en: 'Fabricated in standard PPR or UV-resistant black', ar: 'تصنيع بالـ PPR القياسي أو الأسود المقاوم للأشعة' },
      { en: 'Multi-outlet headers with integrated valves', ar: 'بطاريات متعددة المخارج مع محابس مدمجة' },
      { en: 'Quoted directly from project drawings', ar: 'تسعير مباشر حسب مخططات ومواصفات المشروع' },
    ],
  },
];

export const STAGE_HOTSPOTS: StageHotspot[] = [
  {
    id: 'hs-stop-valve',
    number: '1',
    x: 15,
    y: 15,
    skuCode: '11800',
    label: { en: 'Stop Valve', ar: 'محبس عادي' },
    callout: {
      en: 'Standard PPR stop valve with red handwheel for positive shut-off.',
      ar: 'محبس عادي بمقبض أحمر للتحكم وإغلاق تدفق المياه.',
    },
    placement: 'right',
  },
  {
    id: 'hs-ball-valve',
    number: '2',
    x: 38,
    y: 10,
    skuCode: '11826',
    label: { en: 'Ball Valve', ar: 'محبس سكين' },
    callout: {
      en: 'Quarter-turn PPR ball valve with ergonomic black lever handle.',
      ar: 'محبس سكين بذراع أسود مريح للفتح والإغلاق السريع.',
    },
    placement: 'bottom',
  },
  {
    id: 'hs-uv-stop-valve',
    number: '3',
    x: 59,
    y: 26,
    skuCode: '11803-B',
    label: { en: 'UV Stop Valve', ar: 'محبس عادي مقاوم للأشعة' },
    callout: {
      en: 'Black UV-resistant stop valve built for exposed outdoor headers.',
      ar: 'محبس عادي أسود مقاوم للأشعة مخصص للشبكات الخارجية المكشوفة.',
    },
    placement: 'bottom',
  },
  {
    id: 'hs-uv-adapter',
    number: '4',
    x: 47,
    y: 44,
    skuCode: '11210-B',
    label: { en: 'UV Female Adapter', ar: 'جلبة سن داخلي مقاوم للأشعة' },
    callout: {
      en: 'Metallic internal-thread insert molded into UV-stabilized black body.',
      ar: 'جلبة بسن معدني داخلي مدمجة مع جسم أسود مقاوم للأشعة.',
    },
    placement: 'right',
  },
  {
    id: 'hs-uv-elbow',
    number: '5',
    x: 79,
    y: 45,
    skuCode: '10604-B',
    label: { en: 'UV Elbow 90°', ar: 'كوع عادي مقاوم للأشعة' },
    callout: {
      en: '90-degree socket-fusion elbow for outdoor UV-protected pipe routing.',
      ar: 'كوع 90 درجة أسود مقاوم للأشعة لتغيير مسار الشبكات الخارجية.',
    },
    placement: 'left',
  },
  {
    id: 'hs-transition-tee',
    number: '6',
    x: 28,
    y: 66,
    skuCode: '11702',
    label: { en: 'Transition Female Tee', ar: 'قسام سن داخلي' },
    callout: {
      en: 'Three-way fusion tee with precision-machined threaded female outlet.',
      ar: 'قسام لحام ثلاثي مع مخرج مسنن داخلي عالي الدقة.',
    },
    placement: 'right',
  },
  {
    id: 'hs-socket-coupler',
    number: '7',
    x: 48,
    y: 61,
    skuCode: '10402',
    label: { en: 'Socket (Coupler)', ar: 'جلبة عادي' },
    callout: {
      en: 'Straight fusion coupler for seamless, leak-free pipe extensions.',
      ar: 'جلبة لحام حراري لوصل الأنابيب بشكل متجانس ومحكم.',
    },
    placement: 'top',
  },
  {
    id: 'hs-male-adapter',
    number: '8',
    x: 87,
    y: 61,
    skuCode: '11411',
    label: { en: 'Hex Male Adapter', ar: 'جلبة سن خارجي سداسي' },
    callout: {
      en: 'Hexagonal external-thread adapter designed for wrench-tight connections.',
      ar: 'جلبة بسن خارجي سداسي مصممة للربط المحكم بالمفتاح.',
    },
    placement: 'left',
  },
  {
    id: 'hs-uv-pipe',
    number: '9',
    x: 56,
    y: 84,
    skuCode: '10300-B',
    label: { en: 'UV Pipe 5.8 MT', ar: 'أنبوب أسود مقاوم للأشعة 5.8 متر' },
    callout: {
      en: 'UV-stabilized black pipe stamped with SASO & ISO quality markings.',
      ar: 'أنبوب أسود مقاوم للأشعة مطبوع عليه علامات الجودة السعودية وISO.',
    },
    placement: 'top',
  },
  {
    id: 'hs-ppr-pipe',
    number: '10',
    x: 31,
    y: 85,
    skuCode: '10300',
    label: { en: 'PPR Pipe PN-20', ar: 'أنبوب PPR ضغط 20 بار' },
    callout: {
      en: 'Signature green PN-20 potable water pipe manufactured in Saudi Arabia.',
      ar: 'أنبوب المياه الخضراء ضغط 20 بار المصنّع في المملكة العربية السعودية.',
    },
    placement: 'top',
  },
];

export const DETAIL_GALLERY_ITEMS: DetailGalleryItem[] = [
  {
    id: 'detail-brass-union',
    skuCode: '12004N',
    imageSrc: '/assets/catalogue/transition-union-brass.jpg',
    title: {
      en: 'Transition Union (Brass)',
      ar: 'شد وصل حراري جهتين سن نحاس',
    },
    categoryLabel: { en: 'Valves & Components', ar: 'صمامات ومكونات' },
    fact: {
      en: 'Dual-end brass threaded welding union for serviceable equipment joints.',
      ar: 'شد وصل بسن نحاسي من الجهتين لتسهيل الصيانة والفك والتركيب.',
    },
    sourcePage: 4,
  },
  {
    id: 'detail-tap-connector',
    skuCode: '12721',
    imageSrc: '/assets/catalogue/double-female-elbow-tap-connector.jpg',
    title: {
      en: 'Double Female Tap Connector',
      ar: 'ميزان خلاط',
    },
    categoryLabel: { en: 'Threaded Fittings', ar: 'وصلات مسننة' },
    fact: {
      en: 'Aligned twin-port wall connector keeping mixer outlets true to spacing.',
      ar: 'ميزان خلاط مزدوج يحافظ على استقامة وتباعد مخارج المياه بدقة.',
    },
    sourcePage: 3,
  },
  {
    id: 'detail-union-ball-valve',
    skuCode: '11920',
    imageSrc: '/assets/catalogue/union-ball-valve.jpg',
    title: {
      en: 'Union Ball Valve',
      ar: 'محبس سكين شد وصل',
    },
    categoryLabel: { en: 'Valves & Components', ar: 'صمامات ومكونات' },
    fact: {
      en: 'Integrated union nuts allow valve servicing without cutting the pipe.',
      ar: 'يتيح فك وصيانة المحبس عبر صواميل شد الوصل دون قص الأنبوب.',
    },
    sourcePage: 4,
  },
  {
    id: 'detail-costa-handle',
    skuCode: '11815',
    imageSrc: '/assets/catalogue/concealed-valve-handle.jpg',
    title: {
      en: 'Concealed Valve Handle',
      ar: 'قبضة كوستا',
    },
    categoryLabel: { en: 'Control Trim', ar: 'ملحقات المحابس' },
    fact: {
      en: 'Chrome-finished trim paired with concealed valves in wet areas.',
      ar: 'قبضة تشطيب معدني مخصصة لمحابس الدفن في الحمامات والمطابخ.',
    },
    sourcePage: 4,
  },
  {
    id: 'detail-pressure-machine',
    skuCode: '12722',
    imageSrc: '/assets/catalogue/pressure-test-machine.jpg',
    title: {
      en: 'Pressure Test Machine',
      ar: 'مكينة ضغط',
    },
    categoryLabel: { en: 'Commissioning', ar: 'أجهزة الاختبار' },
    fact: {
      en: 'Manual hydrostatic pump supporting three-stage site verification.',
      ar: 'مضخة اختبار ضغط هيدروستاتيكي لإنجاز الفحوصات الميدانية الثلاثة.',
    },
    sourcePage: 5,
  },
  {
    id: 'detail-fusion-welder',
    skuCode: '12404',
    imageSrc: '/assets/catalogue/fusion-welding-machine.jpg',
    title: {
      en: 'Fusion Welding Machine',
      ar: 'ماكينة لحام',
    },
    categoryLabel: { en: 'Tools & Equipment', ar: 'أدوات ومعدات' },
    fact: {
      en: 'Socket-fusion welder calibrated for consistent PPR joint assembly.',
      ar: 'ماكينة لحام حراري مصممة لتنفيذ وصلات متجانسة وعالية الاعتمادية.',
    },
    sourcePage: 5,
  },
  {
    id: 'detail-uv-reducer',
    skuCode: '10508-B',
    imageSrc: '/assets/catalogue/uv-reducer.jpg',
    title: {
      en: 'UV-Resistant Reducer',
      ar: 'نقاص مقاوم للأشعة',
    },
    categoryLabel: { en: 'UV-Resistant', ar: 'مقاومة للأشعة' },
    fact: {
      en: 'Clean diameter transition built for outdoor rooftop distribution.',
      ar: 'تحويل أقطار سلس مخصص لتمديدات الأسطح المعرّضة للشمس.',
    },
    sourcePage: 6,
  },
  {
    id: 'detail-custom-manifold',
    imageSrc: MANIFOLD_IMAGES.multiPortBlack,
    title: {
      en: 'Multi-Outlet Header',
      ar: 'بطارية توزيع متعددة المخارج',
    },
    categoryLabel: { en: 'Custom Manifolds', ar: 'شبكات مخصصة' },
    fact: {
      en: 'Shop-welded black UV header built to project outlet counts.',
      ar: 'بطارية توزيع سوداء مجمّعة مسبقاً حسب عدد المخارج المطلوبة للمشروع.',
    },
    sourcePage: 7,
  },
];
