import { ReactNode, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { t } from '../data/content';
import {
  PN10_META,
  PN10_PIPE_SPECS,
  PN20_FLOW_CURVES,
  PPR_PROPERTIES,
  PropertyCategory,
  SDR_PRESSURE_TABLE,
} from '../data/submittalData';
import { Language } from '../types/site';
import { Reveal } from './Reveal';

type SuiteTab = 'properties' | 'pressure' | 'flow' | 'pn10';

interface PprEngineeringSuiteProps {
  lang: Language;
}

/** Interactive SVG Flow Rate Chart (PN 20 SDR6 — Submittal p. 12) */
function FlowRateChart({ lang }: { lang: Language }) {
  const isAr = lang === 'ar';
  const [velocity, setVelocity] = useState(1.0);
  const [hoveredDia, setHoveredDia] = useState<number | null>(null);

  const width = 760;
  const height = 430;
  const padL = 62;
  const padR = 76;
  const padT = 32;
  const padB = 56;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const maxV = 2.0;
  const maxQ = 2.95;

  const xOf = (v: number) => padL + (v / maxV) * plotW;
  const yOf = (q: number) => padT + plotH - (Math.min(q, maxQ) / maxQ) * plotH;

  const yTicks = [0.2, 0.4, 0.6, 0.8, 1.0, 1.2, 1.4, 1.6, 1.8, 2.0, 2.2, 2.4, 2.6, 2.8];
  const xTicks = [0.25, 0.5, 0.75, 1.0, 1.25, 1.5, 1.75, 2.0];

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
      <div className="xl:col-span-8 bg-white border border-[#101814]/12 p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-4 border-b border-[#101814]/10">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-[#101814]">
              {isAr
                ? 'معدل التدفق حسب القطر والسرعة (PN 20 SDR6)'
                : 'Flow Rate Based on Diameter & Velocity (PN 20 SDR6)'}
            </h3>
            <p className="text-xs text-[#5D6A62] mt-0.5">
              {isAr
                ? 'التدفق وفق وحدة الاحتمال — اسحب شريط السرعة أو مرّر المؤشر على الخطوط لقراءة القيم'
                : 'Flows in accordance with the unit of probability — adjust velocity to inspect outputs'}
            </p>
          </div>
          <span
            dir="ltr"
            className="text-xs font-mono font-bold text-[#064E3B] bg-[#EEEFE9] px-3 py-1.5 font-tabular"
          >
            v = {velocity.toFixed(2)} m/s
          </span>
        </div>

        <div dir="ltr">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-auto"
            role="img"
            aria-label={
              isAr
                ? 'رسم بياني لمعدل التدفق مقابل سرعة التدفق لأنابيب PN 20 SDR6'
                : 'Flow rate in liters per second versus flow velocity in meters per second for PN 20 SDR6 pipes'
            }
          >
          {/* Plot border & gridlines */}
          {yTicks.map((qt) => (
            <g key={`y-${qt}`}>
              <line
                x1={padL}
                y1={yOf(qt)}
                x2={width - padR}
                y2={yOf(qt)}
                stroke="#101814"
                strokeOpacity={0.09}
                strokeWidth={1}
              />
              <text
                x={padL - 10}
                y={yOf(qt) + 4}
                textAnchor="end"
                fontSize="10.5"
                fill="#5D6A62"
                fontFamily="ui-monospace, monospace"
              >
                {qt.toFixed(1)}
              </text>
            </g>
          ))}
          {xTicks.map((vt) => (
            <g key={`x-${vt}`}>
              <line
                x1={xOf(vt)}
                y1={padT}
                x2={xOf(vt)}
                y2={padT + plotH}
                stroke="#101814"
                strokeOpacity={0.09}
                strokeWidth={1}
              />
              <text
                x={xOf(vt)}
                y={padT + plotH + 20}
                textAnchor="middle"
                fontSize="10.5"
                fill="#5D6A62"
                fontFamily="ui-monospace, monospace"
              >
                {vt}
              </text>
            </g>
          ))}

          <rect
            x={padL}
            y={padT}
            width={plotW}
            height={plotH}
            fill="none"
            stroke="#101814"
            strokeOpacity={0.28}
            strokeWidth={1}
          />

          {/* Active velocity vertical guide */}
          <line
            x1={xOf(velocity)}
            y1={padT}
            x2={xOf(velocity)}
            y2={padT + plotH}
            stroke="#064E3B"
            strokeWidth={1.5}
            strokeDasharray="3 3"
            opacity={0.75}
          />

          {/* Curves */}
          {PN20_FLOW_CURVES.map((curve) => {
            const x1 = xOf(0);
            const y1 = yOf(0);
            const endV = curve.maxVelocity;
            const endQ = Math.min(curve.flowAt1Ms * endV, maxQ);
            const x2 = xOf(endV);
            const y2 = yOf(endQ);
            const isDim = hoveredDia !== null && hoveredDia !== curve.diameterMm;
            const isFocused = hoveredDia === curve.diameterMm;
            const sampleQ = curve.flowAt1Ms * velocity;
            const showDot = sampleQ <= maxQ;

            return (
              <g
                key={curve.diameterMm}
                opacity={isDim ? 0.25 : 1}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setHoveredDia(curve.diameterMm)}
                onMouseLeave={() => setHoveredDia(null)}
              >
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={curve.color}
                  strokeWidth={isFocused ? 3.5 : 2.2}
                  strokeDasharray="3 3"
                />
                {showDot && (
                  <circle
                    cx={xOf(velocity)}
                    cy={yOf(sampleQ)}
                    r={isFocused ? 5.5 : 4}
                    fill={curve.color}
                    stroke="#FFFFFF"
                    strokeWidth={1.5}
                  />
                )}
                <text
                  x={endV < maxV ? x2 : x2 + 8}
                  y={endV < maxV ? y2 - 8 : y2 + 4}
                  textAnchor={endV < maxV ? 'middle' : 'start'}
                  fontSize="11.5"
                  fontWeight="700"
                  fill={isFocused ? '#064E3B' : '#101814'}
                  fontFamily="ui-monospace, monospace"
                >
                  {curve.diameterMm}mm
                </text>
              </g>
            );
          })}

          {/* Axis Labels */}
          <text
            x={padL + plotW / 2}
            y={height - 10}
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            fill="#101814"
          >
            Flow Velocity (m/s)
          </text>
          <text
            x={16}
            y={padT + plotH / 2}
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            fill="#101814"
            transform={`rotate(-90 16 ${padT + plotH / 2})`}
          >
            Flow Rate (L/s)
          </text>
        </svg>
        </div>

        {/* Velocity Slider Control */}
        <div className="mt-5 pt-4 border-t border-[#101814]/10 flex flex-col sm:flex-row sm:items-center gap-4">
          <label
            htmlFor="velocity-slider"
            className="text-xs font-semibold text-[#101814] whitespace-nowrap"
          >
            {isAr ? 'ضبط سرعة التدفق (م/ث):' : 'Adjust Flow Velocity (m/s):'}
          </label>
          <input
            id="velocity-slider"
            type="range"
            min={0.25}
            max={2.0}
            step={0.05}
            value={velocity}
            onChange={(e) => setVelocity(Number(e.target.value))}
            className="flex-1 accent-[#064E3B] cursor-pointer"
          />
          <div className="flex items-center gap-1.5 shrink-0">
            {[0.5, 1.0, 1.5, 2.0].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setVelocity(preset)}
                className={`px-2.5 py-1 text-[11px] font-mono font-tabular border transition-colors ${
                  Math.abs(velocity - preset) < 0.01
                    ? 'bg-[#064E3B] text-white border-[#064E3B]'
                    : 'bg-[#F7F8F5] text-[#435048] border-[#101814]/15 hover:border-[#064E3B]'
                }`}
              >
                {preset.toFixed(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live Readout Table */}
      <div className="xl:col-span-4 bg-white border border-[#101814]/12 overflow-hidden">
        <div className="px-5 py-4 bg-[#101814] text-white flex items-center justify-between gap-2">
          <span className="text-xs font-semibold">
            {isAr ? 'قراءة التدفق عند السرعة المحددة' : 'Flow Readout at Selected Velocity'}
          </span>
          <span dir="ltr" className="text-xs font-mono text-[#34D399] font-tabular">
            {velocity.toFixed(2)} m/s
          </span>
        </div>
        <div className="divide-y divide-[#101814]/10">
          {PN20_FLOW_CURVES.map((curve) => {
            const q = curve.flowAt1Ms * velocity;
            const outOfScale = q > maxQ;
            return (
              <div
                key={curve.diameterMm}
                onMouseEnter={() => setHoveredDia(curve.diameterMm)}
                onMouseLeave={() => setHoveredDia(null)}
                className={`px-5 py-3 flex items-center justify-between text-sm transition-colors cursor-default ${
                  hoveredDia === curve.diameterMm ? 'bg-[#EEEFE9]' : 'hover:bg-[#F7F8F5]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-2.5 h-2.5 shrink-0"
                    style={{ backgroundColor: curve.color }}
                  />
                  <span dir="ltr" className="font-mono font-semibold text-[#101814]">
                    Ø {curve.diameterMm} mm
                  </span>
                </div>
                <span
                  dir="ltr"
                  className={`font-mono font-tabular font-bold ${
                    outOfScale ? 'text-[#5D6A62]' : 'text-[#064E3B]'
                  }`}
                >
                  {outOfScale ? '> 2.95 L/s' : `${q.toFixed(2)} L/s`}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/** Proportional Pipe Cross-Section Rings (Submittal p. 14) */
function PressureSdrPanel({ lang }: { lang: Language }) {
  const isAr = lang === 'ar';

  return (
    <div className="space-y-10">
      <div className="p-5 sm:p-6 bg-[#064E3B] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-sm sm:text-base font-semibold">
          {isAr
            ? 'تُصنّع أنابيب PPR من الأنابيب الخضراء وفق المواصفة الألمانية DIN 8077 والمواصفة السعودية SASO-ISO-15874.'
            : 'Green Pipes PPR pipes are manufactured according to German standard DIN 8077 and SASO-ISO-15874.'}
        </p>
        <span dir="ltr" className="font-mono text-xs text-[#6EE7B7] shrink-0">
          Ø16 – Ø315 mm
        </span>
      </div>

      {/* 5 Proportional Wall-Thickness Rings */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {SDR_PRESSURE_TABLE.map((row) => {
          const outerR = 52;
          const wall = Math.round(outerR * row.ringRatio * 1.45);
          const strokeR = outerR - wall / 2;
          return (
            <div
              key={row.sdr}
              className="bg-white border border-[#101814]/12 p-5 flex flex-col items-center text-center gap-3"
            >
              <span dir="ltr" className="text-[11px] font-mono text-[#5D6A62]">
                {row.range}
              </span>
              <svg
                viewBox="0 0 120 120"
                className="w-24 h-24 sm:w-28 sm:h-28"
                aria-label={`${row.sdr} ${row.pn}`}
              >
                <circle
                  cx="60"
                  cy="60"
                  r={strokeR}
                  fill="none"
                  stroke="#077A4B"
                  strokeWidth={wall}
                />
                <text
                  x="60"
                  y="64"
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="700"
                  letterSpacing="-0.03em"
                  fill="#064E3B"
                  fontFamily="ui-monospace, monospace"
                >
                  {row.sdr}
                </text>
              </svg>
              <div>
                <p dir="ltr" className="text-lg font-bold text-[#101814] font-tabular">
                  {row.pn}
                </p>
                <p className="text-[11px] text-[#5D6A62]">
                  {isAr ? 'ضغط اسمي (بار)' : 'Nominal Pressure'}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pressure Clarification Table */}
      <div className="max-w-2xl mx-auto bg-white border border-[#101814]/12 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-[#077A4B] text-white">
            <tr>
              <th className="py-3.5 px-6 text-center font-semibold">
                {isAr ? 'نسبة الأبعاد القياسية (SDR)' : 'Standard Dimension Ratio (SDR)'}
              </th>
              <th className="py-3.5 px-6 text-center font-semibold border-s border-white/20">
                {isAr ? 'تصنيف الضغط (PN)' : 'Nominal Pressure Rating'}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#101814]/12">
            {SDR_PRESSURE_TABLE.map((row) => (
              <tr key={row.sdr} className="hover:bg-[#F7F8F5] transition-colors">
                <td dir="ltr" className="py-3.5 px-6 text-center font-mono font-bold text-[#101814]">
                  {row.sdr}
                </td>
                <td
                  dir="ltr"
                  className="py-3.5 px-6 text-center font-mono font-bold text-[#064E3B] border-s border-[#101814]/12"
                >
                  {row.pn}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** PN 10 Plain PPR Pipes Product Range Spec Sheet (Submittal p. 15) */
function Pn10SpecsPanel({ lang }: { lang: Language }) {
  const isAr = lang === 'ar';

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-[#101814]/12 p-6 sm:p-8">
        <div className="lg:col-span-7 space-y-5">
          <div>
            <p className="text-xs font-semibold text-[#064E3B] mb-1">
              {isAr ? 'نطاق المنتجات — PN 10' : 'Product Range Specification'}
            </p>
            <h3 className="text-2xl font-bold text-[#101814]">
              {isAr ? 'أنابيب PPR العادية — PN 10' : 'PN 10 Plain PPR Pipes'}
            </h3>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 pt-4 border-t border-[#101814]/10 text-sm">
            {PN10_META.map((item) => (
              <div key={item.label.en} className="flex flex-col items-start gap-1">
                <dt className="text-xs text-[#5D6A62]">{t(item.label, lang)}</dt>
                <dd dir="ltr" className="font-mono font-bold text-[#101814] text-left">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Di / D / s Technical Cross-Section Diagram */}
        <div
          dir="ltr"
          className="lg:col-span-5 flex flex-col items-center justify-center p-4 bg-[#F7F8F5] border border-[#101814]/10"
        >
          <svg
            viewBox="0 0 260 190"
            className="w-full max-w-[260px] h-auto"
            role="img"
            aria-label="Pipe outer diameter D, inner diameter Di, and wall thickness s diagram"
          >
            {/* Outer & Inner pipe cross-section */}
            <circle cx="130" cy="95" r="56" fill="none" stroke="#077A4B" strokeWidth="18" />
            {/* Center crosshairs */}
            <line x1="60" y1="95" x2="200" y2="95" stroke="#101814" strokeDasharray="3 3" strokeOpacity="0.45" />
            <line x1="130" y1="25" x2="130" y2="165" stroke="#101814" strokeDasharray="3 3" strokeOpacity="0.45" />

            {/* Di dimension (left) */}
            <line x1="36" y1="48" x2="130" y2="48" stroke="#101814" strokeWidth="0.9" strokeOpacity="0.6" />
            <line x1="36" y1="142" x2="130" y2="142" stroke="#101814" strokeWidth="0.9" strokeOpacity="0.6" />
            <line x1="42" y1="48" x2="42" y2="142" stroke="#101814" strokeWidth="1.2" />
            <polygon points="42,48 39,56 45,56" fill="#101814" />
            <polygon points="42,142 39,134 45,134" fill="#101814" />
            <text x="30" y="99" textAnchor="end" fontSize="13" fontWeight="700" fill="#101814" fontFamily="ui-monospace, monospace">
              Di
            </text>

            {/* D dimension (right) */}
            <line x1="130" y1="30" x2="226" y2="30" stroke="#101814" strokeWidth="0.9" strokeOpacity="0.6" />
            <line x1="130" y1="160" x2="226" y2="160" stroke="#101814" strokeWidth="0.9" strokeOpacity="0.6" />
            <line x1="218" y1="30" x2="218" y2="160" stroke="#101814" strokeWidth="1.2" />
            <polygon points="218,30 215,38 221,38" fill="#101814" />
            <polygon points="218,160 215,152 221,152" fill="#101814" />
            <text x="230" y="99" textAnchor="start" fontSize="13" fontWeight="700" fill="#101814" fontFamily="ui-monospace, monospace">
              D
            </text>

            {/* s wall thickness label */}
            <line x1="78" y1="115" x2="94" y2="131" stroke="#FFFFFF" strokeWidth="1.8" />
            <text x="86" y="131" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0B110E" fontFamily="ui-monospace, monospace">
              s
            </text>
          </svg>
          <p dir={isAr ? 'rtl' : 'ltr'} className="mt-3 text-[11px] text-[#5D6A62] text-center flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span>
              <bdi dir="ltr" className="font-mono font-bold text-[#101814]">D</bdi>:{' '}
              {isAr ? 'القطر الخارجي' : 'Outer Diameter'}
            </span>
            <span aria-hidden>·</span>
            <span>
              <bdi dir="ltr" className="font-mono font-bold text-[#101814]">Di</bdi>:{' '}
              {isAr ? 'القطر الداخلي' : 'Inner Diameter'}
            </span>
            <span aria-hidden>·</span>
            <span>
              <bdi dir="ltr" className="font-mono font-bold text-[#101814]">s</bdi>:{' '}
              {isAr ? 'سماكة الجدار' : 'Wall Thickness'}
            </span>
          </p>
        </div>
      </div>

      {/* Exact 9-row PN 10 Dimensional Table */}
      <div className="bg-white border border-[#101814]/12 overflow-x-auto">
        <table className="w-full min-w-[720px] text-xs sm:text-sm">
          <thead className="bg-[#077A4B] text-white">
            <tr>
              <th rowSpan={2} className="py-3 px-4 text-center font-semibold border-e border-white/20">
                {isAr ? 'المقاس' : 'Size'}
              </th>
              <th rowSpan={2} className="py-3 px-4 text-center font-semibold border-e border-white/20">
                {isAr ? 'الأبعاد' : 'Dimension'}
              </th>
              <th rowSpan={2} className="py-3 px-4 text-center font-semibold border-e border-white/20">
                {isAr ? 'القطر الخارجي (D)' : 'Outer Dia (D)'}
              </th>
              <th colSpan={2} className="py-2 px-4 text-center font-semibold border-b border-e border-white/20">
                {isAr ? 'سماكة الجدار (s)' : 'Wall Thickness (s)'}
              </th>
              <th rowSpan={2} className="py-3 px-4 text-center font-semibold border-e border-white/20">
                {isAr ? 'البيضاوية' : 'Ovality'}
              </th>
              <th rowSpan={2} className="py-3 px-4 text-center font-semibold border-e border-white/20">
                {isAr ? 'القطر الداخلي (Di)' : 'Inner Dia (Di)'}
              </th>
              <th rowSpan={2} className="py-3 px-4 text-center font-semibold">
                {isAr ? 'الوزن (كجم/م)' : 'Wt/Mtr (kg/m)'}
              </th>
            </tr>
            <tr>
              <th className="py-2 px-3 text-center font-medium border-e border-white/20">
                {isAr ? 'الأدنى' : 'Min'}
              </th>
              <th className="py-2 px-3 text-center font-medium border-e border-white/20">
                {isAr ? 'الأقصى' : 'Max'}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#101814]/10 font-mono font-tabular" dir="ltr">
            {PN10_PIPE_SPECS.map((row) => (
              <tr key={row.size} className="hover:bg-[#F7F8F5] transition-colors">
                <td className="py-3 px-4 text-center font-bold text-[#064E3B] border-e border-[#101814]/10">
                  {row.size}
                </td>
                <td className="py-3 px-4 text-center text-[#101814] border-e border-[#101814]/10">
                  {row.dimension}
                </td>
                <td className="py-3 px-4 text-center text-[#435048] border-e border-[#101814]/10">
                  {row.outerDia}
                </td>
                <td className="py-3 px-3 text-center text-[#101814] border-e border-[#101814]/10">
                  {row.wallMin}
                </td>
                <td className="py-3 px-3 text-center text-[#101814] border-e border-[#101814]/10">
                  {row.wallMax}
                </td>
                <td className="py-3 px-4 text-center text-[#435048] border-e border-[#101814]/10">
                  {row.ovality}
                </td>
                <td className="py-3 px-4 text-center text-[#101814] border-e border-[#101814]/10">
                  {row.innerDia}
                </td>
                <td className="py-3 px-4 text-center font-semibold text-[#101814]">
                  {row.weightKgM}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function PprEngineeringSuite({ lang }: PprEngineeringSuiteProps) {
  const isAr = lang === 'ar';
  const [activeTab, setActiveTab] = useState<SuiteTab>('properties');
  const [propCategory, setPropCategory] = useState<PropertyCategory>('all');

  const tabs: { id: SuiteTab; label: ReactNode }[] = [
    { id: 'properties', label: isAr ? 'الخواص الفيزيائية والحرارية والميكانيكية' : 'Properties Matrix' },
    {
      id: 'pressure',
      label: isAr ? (
        <>الضغط ونسبة <bdi dir="ltr">SDR</bdi></>
      ) : (
        'Pressure & SDR'
      ),
    },
    {
      id: 'flow',
      label: isAr ? (
        <>مخطط التدفق (<bdi dir="ltr">PN 20</bdi>)</>
      ) : (
        'Flow Rate Chart'
      ),
    },
    {
      id: 'pn10',
      label: isAr ? (
        <>مقاسات أنابيب <bdi dir="ltr">PN 10</bdi></>
      ) : (
        'PN 10 Dimensions'
      ),
    },
  ];

  const propCategories: { id: PropertyCategory; label: string; count: number }[] = useMemo(
    () => [
      { id: 'all', label: isAr ? 'الكل' : 'All', count: PPR_PROPERTIES.length },
      {
        id: 'physical',
        label: isAr ? 'فيزيائية' : 'Physical',
        count: PPR_PROPERTIES.filter((p) => p.category === 'physical').length,
      },
      {
        id: 'thermal',
        label: isAr ? 'حرارية' : 'Thermal',
        count: PPR_PROPERTIES.filter((p) => p.category === 'thermal').length,
      },
      {
        id: 'mechanical',
        label: isAr ? 'ميكانيكية' : 'Mechanical',
        count: PPR_PROPERTIES.filter((p) => p.category === 'mechanical').length,
      },
    ],
    [isAr]
  );

  const visibleProperties = useMemo(
    () =>
      propCategory === 'all'
        ? PPR_PROPERTIES
        : PPR_PROPERTIES.filter((p) => p.category === propCategory),
    [propCategory]
  );

  return (
    <section
      id="ppr-engineering-data"
      aria-label={isAr ? 'البيانات الهندسية لأنابيب PPR' : 'PPR Engineering Data & Specifications'}
      className="bg-[#EEEFE9] py-16 lg:py-24 border-y border-[#101814]/10 scroll-mt-24"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <Reveal className="max-w-3xl mb-10">
          <p className="text-xs font-semibold text-[#064E3B] mb-3 font-tabular">
            {isAr ? 'المرجع الهندسي الرسمي — PPR Submittal' : 'Official Technical Submittal Data'}
          </p>
          <h2 className="text-[clamp(1.9rem,3.4vw,2.85rem)] font-bold leading-[1.08] rtl:leading-[1.28] tracking-tight text-[#101814]">
            {isAr
              ? 'المواصفات الفنية والخواص الفيزيائية والحرارية والميكانيكية.'
              : 'Verified Properties, SDR Pressure Classes & Flow Engineering.'}
          </h2>
        </Reveal>

        {/* Primary Suite Tabs */}
        <div
          role="tablist"
          aria-label={isAr ? 'أقسام البيانات الفنية' : 'Engineering datasheet sections'}
          className="flex items-center gap-1.5 overflow-x-auto pb-1 mb-8 border-b border-[#101814]/12"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                  active
                    ? 'border-[#064E3B] text-[#064E3B] bg-white'
                    : 'border-transparent text-[#435048] hover:text-[#101814]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Active Panel */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          {activeTab === 'properties' && (
            <div className="space-y-5">
              <div className="inline-flex items-center gap-1 p-1 bg-white border border-[#101814]/12">
                {propCategories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setPropCategory(cat.id)}
                    className={`px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      propCategory === cat.id
                        ? 'bg-[#064E3B] text-white'
                        : 'text-[#435048] hover:text-[#101814]'
                    }`}
                  >
                    {cat.label} ({cat.count})
                  </button>
                ))}
              </div>

              <div className="bg-white border border-[#101814]/12 overflow-x-auto">
                <table className="w-full min-w-[600px] sm:min-w-[680px] text-xs sm:text-sm">
                  <thead className="bg-[#077A4B] text-white">
                    <tr>
                      <th className="py-3.5 px-3.5 sm:px-5 text-start font-semibold w-[32%] sm:w-auto">
                        {isAr ? 'الخاصية' : 'Property'}
                      </th>
                      <th className="py-3.5 px-3 sm:px-4 text-center font-semibold border-s border-white/20 w-[14%] sm:w-auto">
                        {isAr ? 'الوحدة' : 'Unit'}
                      </th>
                      <th className="py-3.5 px-3 sm:px-4 text-center font-semibold border-s border-white/20 w-[26%] sm:w-auto">
                        {isAr ? 'القيمة القياسية' : 'Typical Value'}
                      </th>
                      <th className="py-3.5 px-3.5 sm:px-5 text-center font-semibold border-s border-white/20 w-[28%] sm:w-auto">
                        {isAr ? 'المعيار المرجعي / ملاحظات' : 'Standard Reference / Remarks'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#101814]/10">
                    {visibleProperties.map((row) => (
                      <tr key={row.id} className="hover:bg-[#F7F8F5] transition-colors">
                        <td className="py-3 px-3.5 sm:px-5 font-medium text-[#101814] leading-snug">
                          {t(row.property, lang)}
                        </td>
                        <td
                          dir="ltr"
                          className="py-3 px-3 sm:px-4 text-center font-mono text-[11px] sm:text-xs text-[#435048] border-s border-[#101814]/10 whitespace-nowrap"
                        >
                          {row.unit}
                        </td>
                        <td
                          dir={isAr && row.valueAr ? 'rtl' : 'ltr'}
                          className={`py-3 px-3 sm:px-4 text-center font-bold text-[#064E3B] border-s border-[#101814]/10 ${
                            isAr && row.valueAr ? 'font-sans' : 'font-mono'
                          }`}
                        >
                          {isAr && row.valueAr ? row.valueAr : row.value}
                        </td>
                        <td
                          dir={isAr && row.referenceAr ? 'rtl' : 'ltr'}
                          className={`py-3 px-3.5 sm:px-5 text-center text-[11px] sm:text-xs text-[#5D6A62] border-s border-[#101814]/10 ${
                            isAr && row.referenceAr ? 'font-sans' : 'font-mono'
                          }`}
                        >
                          {isAr && row.referenceAr ? row.referenceAr : row.reference}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'pressure' && <PressureSdrPanel lang={lang} />}
          {activeTab === 'flow' && <FlowRateChart lang={lang} />}
          {activeTab === 'pn10' && <Pn10SpecsPanel lang={lang} />}
        </motion.div>
      </div>
    </section>
  );
}
