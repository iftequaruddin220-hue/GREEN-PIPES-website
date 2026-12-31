import { LocalizedText } from '../types/site';

export type PprStandardGroup = 'all' | 'piping' | 'welding';

export interface PprStandardItem {
  id: string;
  index: string;
  code: string;
  group: Exclude<PprStandardGroup, 'all'>;
  category: LocalizedText;
  description: LocalizedText;
}

export const PPR_STANDARDS: PprStandardItem[] = [
  {
    id: 'din-saso-iso-15874-2',
    index: '01',
    code: 'DIN SASO ISO 15874 - 2',
    group: 'piping',
    category: { en: 'Piping Systems', ar: 'أنظمة الأنابيب' },
    description: {
      en: 'Plastics piping for hot and cold water installations — Polypropylene.',
      ar: 'أنابيب البلاستيك لتمديدات المياه الساخنة والباردة — البولي بروبلين.',
    },
  },
  {
    id: 'din-saso-iso-15874-3',
    index: '02',
    code: 'DIN SASO ISO 15874 - 3',
    group: 'piping',
    category: { en: 'Fittings', ar: 'الوصلات' },
    description: {
      en: 'Fittings for plastics piping for hot and cold water installations — Polypropylene (PP).',
      ar: 'وصلات أنابيب البلاستيك لتمديدات المياه الساخنة والباردة — البولي بروبلين (PP).',
    },
  },
  {
    id: 'din-8077',
    index: '03',
    code: 'DIN 8077',
    group: 'piping',
    category: { en: 'Dimensions', ar: 'الأبعاد والمقاسات' },
    description: {
      en: 'Polypropylene pipes — Dimensions.',
      ar: 'أبعاد ومقاسات أنابيب البولي بروبلين.',
    },
  },
  {
    id: 'din-8078',
    index: '04',
    code: 'DIN 8078',
    group: 'piping',
    category: { en: 'Quality & Testing', ar: 'الجودة والاختبارات' },
    description: {
      en: 'Polypropylene pipe, type 1, 2 & 3: general quality requirements and testing.',
      ar: 'أنابيب البولي بروبلين، النوع 1 و2 و3: متطلبات الجودة العامة والاختبارات.',
    },
  },
  {
    id: 'din-16962',
    index: '05',
    code: 'DIN 16962',
    group: 'piping',
    category: { en: 'Pressure Joints', ar: 'وصلات الضغط' },
    description: {
      en: 'Pipe joints and their elements for Polypropylene pipes under pressure: Manufacture and test.',
      ar: 'وصلات الأنابيب وعناصرها لأنابيب البولي بروبلين تحت الضغط: التصنيع والاختبار.',
    },
  },
  {
    id: 'din-16960',
    index: '06',
    code: 'DIN 16960',
    group: 'welding',
    category: { en: 'Welding Principles', ar: 'مبادئ اللحام' },
    description: {
      en: 'Welding of thermoplastic materials: principles.',
      ar: 'لحام المواد الحرارية البلاستيكية: المبادئ العامة.',
    },
  },
  {
    id: 'dvs-2207',
    index: '07',
    code: 'DVS 2207',
    group: 'welding',
    category: { en: 'Pipe Welding', ar: 'لحام الأنابيب' },
    description: {
      en: 'Welding thermoplastic materials, polypropylene type 1 & 2, pipes and pipe fittings.',
      ar: 'لحام المواد الحرارية البلاستيكية، البولي بروبلين النوع 1 و2، الأنابيب والوصلات.',
    },
  },
  {
    id: 'dvs-2208',
    index: '08',
    code: 'DVS 2208',
    group: 'welding',
    category: { en: 'Welding Equipment', ar: 'معدات اللحام' },
    description: {
      en: 'Tools and equipment for welding thermoplastic materials, welding thermal elements.',
      ar: 'أدوات ومعدات لحام المواد الحرارية البلاستيكية، وعناصر اللحام الحرارية.',
    },
  },
  {
    id: 'dvs-2203',
    index: '09',
    code: 'DVS 2203',
    group: 'welding',
    category: { en: 'Joint Testing', ar: 'اختبار اللحام' },
    description: {
      en: 'Testing welded thermoplastic joints.',
      ar: 'اختبار وفحص وصلات اللحام الحراري البلاستيكية.',
    },
  },
];
