import { Language, RouteState } from '../types/site';

export interface RouteMetadata {
  title: string;
  description: string;
}

export function getRouteMetadata(route: RouteState, lang: Language): RouteMetadata {
  const isAr = lang === 'ar';

  switch (route.page) {
    case 'home':
      return isAr
        ? {
            title: 'الأنابيب الخضراء | أنظمة الأنابيب الحرارية — المملكة العربية السعودية',
            description:
              'شركة الأنابيب الخضراء تصنّع أنظمة أنابيب ووصلات PPR/PPRC والمقاومة للأشعة فوق البنفسجية في الخرج، بخبرة تتجاوز 30 عاماً وضمان 15 عاماً.',
          }
        : {
            title: 'Green Pipes | Thermoplastic Piping Systems — Saudi Arabia',
            description:
              'Green Pipes Company manufactures PPR/PPRC and UV-resistant thermoplastic piping systems in Al-Kharj, Saudi Arabia, backed by 30+ years of experience and a 15-year warranty.',
          };

    case 'about':
      return isAr
        ? {
            title: 'عن الشركة | شركة الأنابيب الخضراء',
            description:
              'تعرّف على تاريخ شركة الأنابيب الخضراء وقيادتها ومقرها في الرياض ومصنعها المتكامل في المنطقة الصناعية بالخرج.',
          }
        : {
            title: 'About Us | Green Pipes Company',
            description:
              'Learn about Green Pipes Company, our leadership, Riyadh headquarters, and 20,000 m² manufacturing facility in Al-Kharj Industrial Area.',
          };

    case 'products':
      return isAr
        ? {
            title: 'كتالوج المنتجات | الأنابيب الخضراء',
            description:
              'تصفح 313 صنفاً من أنابيب PPR، الوصلات المسننة، الصمامات، أدوات اللحام، والمنتجات المقاومة للأشعة فوق البنفسجية.',
          }
        : {
            title: 'Product Catalogue | Green Pipes Company',
            description:
              'Browse 313 verified SKUs across PN-20 PPR piping, brass-threaded fittings, valves, welding equipment, and UV-resistant systems.',
          };

    case 'product-detail': {
      switch (route.productSlug) {
        case 'hdpe':
          return isAr
            ? {
                title: 'أنظمة الأنابيب المقاومة للأشعة فوق البنفسجية | الأنابيب الخضراء',
                description:
                  'أنابيب ووصلات وصمامات سوداء مقاومة للأشعة فوق البنفسجية للتمديدات الخارجية المكشوفة وأسطح المباني.',
              }
            : {
                title: 'UV-Resistant Piping Systems | Green Pipes Company',
                description:
                  'Black UV-stabilized pipes, fittings, adapters, and valves engineered for exposed rooftop and outdoor installations.',
              };
        case 'valves-fittings':
          return isAr
            ? {
                title: 'الصمامات والوصلات المسننة | الأنابيب الخضراء',
                description:
                  'محابس دفن وسكين وعادية وشد وصل ووصلات نحاسية مسننة ومكونات تحكم لأنظمة المياه الساخنة والباردة.',
              }
            : {
                title: 'Valves & Threaded Fittings | Green Pipes Company',
                description:
                  'Concealed valves, ball valves, union valves, brass-threaded transitions, and control components for pressurized piping networks.',
              };
        case 'pprc':
        default:
          return isAr
            ? {
                title: 'أنظمة أنابيب PPR / PPRC القياسية | الأنابيب الخضراء',
                description:
                  'أنابيب ضغط PN-20 بطول 5.8 متر ووصلات لحام حراري معتمدة لنقل المياه الساخنة والباردة.',
              }
            : {
                title: 'Standard PPR / PPRC Piping Systems | Green Pipes Company',
                description:
                  'PN-20 pipes (5.8 m) and fusion-welded fittings certified for pressurized hot and cold water distribution.',
              };
      }
    }

    case 'manufacturing':
      return isAr
        ? {
            title: 'التصنيع والمنشأة الصناعية | الأنابيب الخضراء',
            description:
              'قدرات التصنيع في مصنع الأنابيب الخضراء بالخرج على مساحة 20,000 متر مربع بتقنية ألمانية ومختبرات ضبط جودة.',
          }
        : {
            title: 'Manufacturing Facility | Green Pipes Company',
            description:
              'Explore Green Pipes production capabilities at our 20,000 m² Al-Kharj Industrial Area plant powered by German extrusion technology.',
          };

    case 'quality':
      return isAr
        ? {
            title: 'الجودة والشهادات المعتمدة | الأنابيب الخضراء',
            description:
              'شهادات ISO 9001:2015 وISO 14001:2015 وISO 45001:2018 واعتماد FM Approvals (FM 1613) وشركة المياه الوطنية NWC ومركز الترقيم السعودي GS1 وفحص ضغط من ثلاث مراحل.',
          }
        : {
            title: 'Quality & Certifications | Green Pipes Company',
            description:
              'Official Bureau Veritas ISO 9001:2015, ISO 14001:2015, ISO 45001:2018, FM Approvals (FM 1613), NWC Material Approval, GS1 Saudi Arabia certificates, and 3-stage pressure testing.',
          };

    case 'projects':
      return isAr
        ? {
            title: 'التطبيقات والمشاريع | الأنابيب الخضراء',
            description:
              'حلول الأنابيب الخضراء للمشاريع السكنية والتجارية والحكومية وشبكات التوزيع الخارجية في المملكة العربية السعودية.',
          }
        : {
            title: 'Applications & Projects | Green Pipes Company',
            description:
              'Engineered Green Pipes piping solutions serving residential, commercial, government, and outdoor utility projects across Saudi Arabia.',
          };

    case 'contact':
      return isAr
        ? {
            title: 'تواصل معنا | الأنابيب الخضراء',
            description:
              'معلومات الاتصال ومواقع مقر الرياض ومصنع الخرج لإرسال الاستفسارات العامة.',
          }
        : {
            title: 'Contact Us | Green Pipes Company',
            description:
              'Contact Green Pipes Company for general enquiries, Riyadh headquarters details, and Al-Kharj factory directions.',
          };
  }
}

function setMetaContent(selector: string, content: string): void {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) {
    el.setAttribute('content', content);
  }
}

function setLinkHref(selector: string, href: string): void {
  const el = document.querySelector<HTMLLinkElement>(selector);
  if (el) {
    el.setAttribute('href', href);
  }
}

export function applyRouteMetadata(route: RouteState, lang: Language): void {
  const meta = getRouteMetadata(route, lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = meta.title;

  setMetaContent('meta[name="description"]', meta.description);
  setMetaContent('meta[property="og:title"]', meta.title);
  setMetaContent('meta[property="og:description"]', meta.description);
  setMetaContent('meta[property="og:locale"]', lang === 'ar' ? 'ar_SA' : 'en_US');
  setMetaContent('meta[property="og:locale:alternate"]', lang === 'ar' ? 'en_US' : 'ar_SA');
  setMetaContent('meta[name="twitter:title"]', meta.title);
  setMetaContent('meta[name="twitter:description"]', meta.description);

  if (typeof window !== 'undefined' && window.location.origin) {
    const baseUrl = window.location.origin + window.location.pathname;
    const ogImageUrl = `${window.location.origin}/assets/optimized/factory-exterior-og.jpg`;
    setLinkHref('link[rel="canonical"]', baseUrl);
    setMetaContent('meta[property="og:url"]', baseUrl);
    setMetaContent('meta[property="og:image"]', ogImageUrl);
    setMetaContent('meta[name="twitter:image"]', ogImageUrl);
  }
}
