import { ProductSlug } from '../types/site';

export type ProjectNeed =
  | 'building-water'
  | 'hvac'
  | 'underground-water'
  | 'drainage'
  | 'gas-industrial'
  | 'mechanical-room';

export type EnvironmentType = 'internal' | 'buried' | 'manifold';

export interface SystemRecommendation {
  slug: ProductSlug;
  secondarySlug?: ProductSlug;
  reasonEn: string;
  reasonAr: string;
  warrantyEligible: boolean;
}

export function recommendPipingSystem(
  need: ProjectNeed,
  environment: EnvironmentType
): SystemRecommendation {
  if (environment === 'manifold' || need === 'mechanical-room') {
    return {
      slug: 'valves-fittings',
      secondarySlug: 'pprc',
      reasonEn:
        'Mechanical rooms and riser transitions require coordinated valves and grooved fittings matched to your PPR/PPRC or HDPE piping schedule.',
      reasonAr:
        'تتطلب غرف الميكانيك ونقاط الربط صمامات ووصلات مخددة متوافقة مع جداول أنابيب PPR أو HDPE في المشروع.',
      warrantyEligible: false,
    };
  }

  if (
    need === 'underground-water' ||
    need === 'drainage' ||
    need === 'gas-industrial' ||
    environment === 'buried'
  ) {
    return {
      slug: 'hdpe',
      secondarySlug: 'valves-fittings',
      reasonEn:
        'HDPE piping delivers chemical and soil corrosion resistance along with mechanical flexibility tailored for buried networks, drainage, gas distribution, and industrial lines.',
      reasonAr:
        'توفر أنابيب البولي إيثيلين (HDPE) مقاومة عالية للتآكل والتربة ومرونة ميكانيكية مناسبة للشبكات المدفونة والصرف والغاز والخطوط الصناعية.',
      warrantyEligible: false,
    };
  }

  return {
    slug: 'pprc',
    secondarySlug: 'valves-fittings',
    reasonEn:
      'PPR / PPRC pressurized systems are engineered for hot and cold potable water plumbing and hydronic heating/cooling circuits, eligible for the 15-year warranty after 3-stage pressure testing.',
    reasonAr:
      'صُممت أنظمة PPR / PPRC المضغوطة لمياه الشرب الباردة والساخنة ودارات التدفئة والتبريد المائية، وهي مؤهلة للضمان الشامل لمدة 15 عاماً بعد اختبارات الضغط الثلاثة.',
    warrantyEligible: true,
  };
}
