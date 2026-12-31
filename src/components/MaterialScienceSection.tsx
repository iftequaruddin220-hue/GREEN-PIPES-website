import { Check } from 'lucide-react';
import { t } from '../data/content';
import { PP_TYPES, PPR_MATERIAL_ADVANTAGES } from '../data/submittalData';
import { Language } from '../types/site';
import { Reveal } from './Reveal';

interface MaterialScienceSectionProps {
  lang: Language;
}

/** Razor-sharp vector SVG of the Polypropylene molecular chain (Submittal p. 04) */
function PolypropyleneChainDiagram({ isAr }: { isAr: boolean }) {
  const atoms = [
    { x: 60, y: 120, topH: true, bottomH: 'H' },
    { x: 140, y: 158, topH: false, bottomH: 'H', bracketed: true },
    { x: 220, y: 120, topH: true, bottomH: 'H' },
    { x: 300, y: 158, topH: false, bottomH: 'H' },
    { x: 380, y: 120, topH: true, bottomH: 'H' },
    { x: 460, y: 158, topH: false, bottomH: 'H' },
    { x: 540, y: 120, topH: true, bottomH: 'H' },
    { x: 620, y: 158, topH: false, bottomH: 'H₃' },
  ];

  return (
    <div className="bg-white border border-[#101814]/12 p-5 sm:p-7">
      <div className="flex items-center justify-between gap-4 pb-4 mb-4 border-b border-[#101814]/8 text-xs">
        <span className="font-semibold text-[#101814]">
          {isAr
            ? 'التركيب الجزيئي لمادة البولي بروبلين (PP-R)'
            : 'Polypropylene Molecular Chain Structure'}
        </span>
        <span dir="ltr" className="font-mono text-[#064E3B] font-semibold">
          (C₃H₆)ₙ
        </span>
      </div>

      <svg
        viewBox="0 0 680 250"
        className="w-full h-auto"
        role="img"
        aria-label={
          isAr
            ? 'رسم توضيحي للتركيب الجزيئي لبوليمر البولي بروبلين'
            : 'Polypropylene repeating polymer chain molecular diagram'
        }
      >
        {/* Repeating Monomer Unit Bracket */}
        <path
          d="M 110 24 L 96 24 L 96 232 L 110 232"
          fill="none"
          stroke="#064E3B"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <path
          d="M 192 24 L 206 24 L 206 232 L 192 232"
          fill="none"
          stroke="#064E3B"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <rect x="96" y="24" width="110" height="208" fill="#10B981" fillOpacity="0.06" />
        <text
          x="151"
          y="18"
          textAnchor="middle"
          fontSize="10"
          fontWeight="600"
          fill="#064E3B"
          fontFamily="ui-monospace, monospace"
        >
          {isAr ? 'وحدة متكررة' : 'MONOMER UNIT'}
        </text>

        {/* Backbone zig-zag bonds */}
        <polyline
          points="16,142 60,120 140,158 220,120 300,158 380,120 460,158 540,120 620,158 664,136"
          fill="none"
          stroke="#101814"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Atom nodes and H/H3 side bonds */}
        {atoms.map((atom, i) => (
          <g key={i}>
            {atom.topH && (
              <>
                <line
                  x1={atom.x}
                  y1={atom.y - 16}
                  x2={atom.x}
                  y2={58}
                  stroke="#435048"
                  strokeWidth="1.5"
                />
                <text
                  x={atom.x}
                  y={48}
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="600"
                  fill="#435048"
                  fontFamily="ui-monospace, monospace"
                >
                  H
                </text>
              </>
            )}

            <line
              x1={atom.x}
              y1={atom.y + 16}
              x2={atom.x}
              y2={atom.topH ? 190 : 210}
              stroke="#435048"
              strokeWidth="1.5"
            />
            <text
              x={atom.x}
              y={atom.topH ? 206 : 226}
              textAnchor="middle"
              fontSize="13"
              fontWeight="600"
              fill={atom.bottomH === 'H₃' ? '#064E3B' : '#435048'}
              fontFamily="ui-monospace, monospace"
            >
              {atom.bottomH}
            </text>

            {/* Carbon atom pill */}
            <circle cx={atom.x} cy={atom.y} r="14" fill="#FFFFFF" stroke="#064E3B" strokeWidth="1.8" />
            <text
              x={atom.x}
              y={atom.y + 5}
              textAnchor="middle"
              fontSize="14"
              fontWeight="700"
              fill="#064E3B"
              fontFamily="ui-monospace, monospace"
            >
              C
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function MaterialScienceSection({ lang }: MaterialScienceSectionProps) {
  const isAr = lang === 'ar';

  return (
    <section
      id="materials"
      aria-label={isAr ? 'المواد الخام والبولي بروبلين' : 'Basic Materials & Polypropylene'}
      className="bg-[#EEEFE9] text-[#101814] py-20 lg:py-28 border-b border-[#101814]/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end mb-12 lg:mb-14">
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-semibold text-[#064E3B] mb-3 font-tabular">
              {isAr ? 'هندسة المواد الخام' : 'Basic Materials Science'}
            </p>
            <h2 className="text-[clamp(1.9rem,3.4vw,2.9rem)] font-bold leading-[1.08] rtl:leading-[1.28] tracking-tight text-[#101814] [text-wrap:balance]">
              {isAr
                ? 'البوليمرات الحرارية وأنواع البولي بروبلين (PP)'
                : 'Thermoplastics & Polypropylene (PP-R) Engineering.'}
            </h2>
          </Reveal>
          <Reveal delay={0.05} className="lg:col-span-6">
            <p className="text-[15px] text-[#435048] leading-[1.78]">
              {isAr
                ? 'اللدائن الحرارية هي بوليمرات تلين عند التسخين وتتصلب عند التبريد في عملية قابلة للعكس دون تغيرات كيميائية جوهرية، ما يتيح تصنيع الأنابيب والوصلات بتقنيات البثق والحقن بدرجة عالية من الثبات الميكانيكي والحراري.'
                : 'Thermoplastics are polymers that soften when heated and solidify when cooled — a reversible process enabling high-precision extrusion and injection molding. Common industrial examples include polyethylene (PE) and polypropylene (PP).'}
            </p>
          </Reveal>
        </div>

        {/* 3 Polypropylene Types */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          {PP_TYPES.map((item, idx) => (
            <Reveal
              key={item.code}
              delay={idx * 0.05}
              className={`p-6 sm:p-7 border flex flex-col justify-between gap-4 ${
                item.highlight
                  ? 'bg-[#064E3B] text-white border-[#064E3B]'
                  : 'bg-white text-[#101814] border-[#101814]/12'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`text-xs font-mono font-tabular font-semibold ${
                    item.highlight ? 'text-[#6EE7B7]' : 'text-[#064E3B]'
                  }`}
                >
                  {item.type}
                </span>
                <span
                  dir="ltr"
                  className={`text-sm font-mono font-bold ${
                    item.highlight ? 'text-white' : 'text-[#101814]'
                  }`}
                >
                  {item.code}
                </span>
              </div>
              <div>
                <h3 className="text-lg font-bold leading-snug mb-2">
                  {t(item.name, lang)}
                </h3>
                <p
                  className={`text-sm leading-relaxed ${
                    item.highlight ? 'text-white/80' : 'text-[#435048]'
                  }`}
                >
                  {t(item.summary, lang)}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* PP-R Advantages + Vector Molecular Chain */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-5">
            <div>
              <p className="text-xs font-semibold text-[#064E3B] mb-2">
                {isAr ? 'مزايا مادة البولي بروبلين العشوائي' : 'Why PP-R Type 3'}
              </p>
              <h3 className="text-2xl sm:text-[1.7rem] font-bold text-[#101814] leading-snug">
                {isAr
                  ? 'مادة مصممة للشبكات المضغوطة في المباني السكنية والتجارية والعالية'
                  : 'Built for Demanding Pressure Piping in Modern Buildings.'}
              </h3>
            </div>

            <ul className="space-y-3.5 pt-2">
              {PPR_MATERIAL_ADVANTAGES.map((adv) => (
                <li
                  key={adv.en}
                  className="flex items-start gap-3 text-[14.5px] text-[#435048] leading-relaxed"
                >
                  <span className="mt-1 w-5 h-5 bg-[#064E3B] text-white flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" strokeWidth={2.5} />
                  </span>
                  <span>{t(adv, lang)}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <PolypropyleneChainDiagram isAr={isAr} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
