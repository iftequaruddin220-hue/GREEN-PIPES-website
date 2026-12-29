import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Language } from '../types/site';
import {
  MODEL_OPTIONS,
  ModelId,
  computeWheelRotationDeg,
  wrapModelIndex,
} from '../three/assemblyConfig';

interface ModelSelectorWheelProps {
  lang: Language;
  activeModel: ModelId;
  onSelectModel: (id: ModelId) => void;
}

/** Crisp custom geometric vector silhouettes representing each real 3D Green Pipes model. */
function ModelGlyph({ id, active }: { id: ModelId; active: boolean }) {
  const stroke = active ? '#0B110E' : 'currentColor';
  const accent = active ? '#064E3B' : '#34D399';
  switch (id) {
    case 'manifold':
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" aria-hidden="true">
          <path d="M3 16h18M3 9h14v-3" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 9v7M11 12.5v3.5" stroke={accent} strokeWidth="1.9" strokeLinecap="round" />
          <circle cx="11" cy="12.5" r="2" fill={stroke} />
          <path d="M16 14h4v4h-4z" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case 'stop-valve':
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" aria-hidden="true">
          <path d="M3 15.5h18M12 7v8.5" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" />
          <path d="M7.5 6.5c1.2-1.4 7.8-1.4 9 0" stroke={active ? '#B91C1C' : '#F87171'} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="12" cy="15.5" r="3" fill={active ? '#0B110E' : '#10B981'} stroke={stroke} strokeWidth="1.3" />
          <path d="M9.5 10h5" stroke={accent} strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'ball-valve':
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" aria-hidden="true">
          <path d="M2.5 14h5M16.5 14h5" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" />
          <rect x="7.5" y="10.5" width="9" height="7" rx="2.5" stroke={stroke} strokeWidth="1.7" />
          <path d="M12 10.5V7h6.5" stroke={active ? '#1D4ED8' : '#60A5FA'} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="14" r="1.7" fill={accent} />
        </svg>
      );
    case 'tee-adapter':
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" aria-hidden="true">
          <path d="M3 14.5h13M12 6v8.5" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M16 11.5h5v6h-5z" stroke={active ? '#92400E' : '#E5B95C'} strokeWidth="1.7" />
          <path d="M18 11.5v6M20 11.5v6" stroke={active ? '#92400E' : '#E5B95C'} strokeWidth="1.2" />
          <path d="M9.5 5.5h5" stroke={accent} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'header':
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" aria-hidden="true">
          <path d="M2.5 16.5h19" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M6.5 16.5V9.5M12 16.5V9.5M17.5 16.5V9.5" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M5 9.5h3M10.5 9.5h3M16 9.5h3" stroke={active ? '#B91C1C' : '#F87171'} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="6.5" cy="13" r="1.1" fill={accent} />
          <circle cx="12" cy="13" r="1.1" fill={accent} />
          <circle cx="17.5" cy="13" r="1.1" fill={accent} />
        </svg>
      );
  }
}

export function ModelSelectorWheel({
  lang,
  activeModel,
  onSelectModel,
}: ModelSelectorWheelProps) {
  const isAr = lang === 'ar';
  const count = MODEL_OPTIONS.length;
  const activeIndex = Math.max(
    0,
    MODEL_OPTIONS.findIndex((m) => m.id === activeModel)
  );
  const currentOption = MODEL_OPTIONS[activeIndex];
  const dialAngle = computeWheelRotationDeg(activeIndex, count);
  const wheelLockRef = useRef<number>(0);

  const stepModel = (delta: number) => {
    const nextIdx = wrapModelIndex(activeIndex + delta, count);
    onSelectModel(MODEL_OPTIONS[nextIdx].id);
  };

  const handleWheelScroll = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const now = performance.now();
    if (now - wheelLockRef.current < 180) return;
    wheelLockRef.current = now;
    stepModel(e.deltaY > 0 ? 1 : -1);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      stepModel(1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      stepModel(-1);
    }
  };

  // Polar geometry for 5 evenly spaced orbiting model nodes inside a 180×180 precision dial
  const SIZE = 180;
  const CENTER = SIZE / 2;
  const NODE_RING_RADIUS = 66;

  return (
    <div
      className="flex flex-col items-center gap-1.5 select-none"
      dir={isAr ? 'rtl' : 'ltr'}
      data-testid="model-selector-wheel"
    >
      {/* Dial Instrument Housing — solid dark anodized surface (NO backdrop-filter over WebGL) */}
      <div
        role="group"
        aria-label={isAr ? 'قرص اختيار النموذج ثلاثي الأبعاد' : '3D model selector wheel'}
        tabIndex={0}
        onWheel={handleWheelScroll}
        onKeyDown={handleKeyDown}
        className="relative w-[180px] h-[180px] rounded-full bg-[#09120E]/95 border border-white/15 shadow-[0_18px_40px_rgba(0,0,0,0.52),inset_0_1px_0_rgba(255,255,255,0.08)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#34D399]"
      >
        {/* Fixed top machined brass detent pointer */}
        <svg
          viewBox="0 0 24 12"
          className="pointer-events-none absolute top-[2px] left-1/2 -translate-x-1/2 w-5 h-2.5 z-20"
          aria-hidden="true"
        >
          <polygon points="12,11 4,1 20,1" fill="#E5B95C" stroke="#09120E" strokeWidth="1" />
        </svg>

        {/* Rotating SVG graduated precision scale ring & orbital connector arcs */}
        <div
          className="absolute inset-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `rotate(${dialAngle}deg)` }}
        >
          <svg
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            className="w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            {/* Outer knurled ring */}
            <circle
              cx={CENTER}
              cy={CENTER}
              r={84}
              fill="none"
              stroke="rgba(255,255,255,0.10)"
              strokeWidth="1"
            />
            {/* Inner guide track connecting the 5 model detents */}
            <circle
              cx={CENTER}
              cy={CENTER}
              r={NODE_RING_RADIUS}
              fill="none"
              stroke="rgba(16,185,129,0.22)"
              strokeWidth="1.2"
              strokeDasharray="3 4"
            />
            {/* Precision graduation ticks (30 ticks = 12° spacing, major ticks every 72°) */}
            {Array.from({ length: 30 }).map((_, idx) => {
              const angle = (idx / 30) * Math.PI * 2 - Math.PI / 2;
              const isMajor = idx % 6 === 0;
              const rOuter = 82;
              const rInner = isMajor ? 75 : 79;
              const x1 = CENTER + Math.cos(angle) * rInner;
              const y1 = CENTER + Math.sin(angle) * rInner;
              const x2 = CENTER + Math.cos(angle) * rOuter;
              const y2 = CENTER + Math.sin(angle) * rOuter;
              return (
                <line
                  key={idx}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={isMajor ? '#34D399' : 'rgba(255,255,255,0.22)'}
                  strokeWidth={isMajor ? 1.8 : 1}
                />
              );
            })}
          </svg>

          {/* 5 Orbiting Clickable Model Nodes (counter-rotated so glyphs stay upright!) */}
          {MODEL_OPTIONS.map((opt, idx) => {
            const nodeDeg = (idx * 360) / count;
            const nodeRad = ((nodeDeg - 90) * Math.PI) / 180;
            const nx = CENTER + Math.cos(nodeRad) * NODE_RING_RADIUS;
            const ny = CENTER + Math.sin(nodeRad) * NODE_RING_RADIUS;
            const active = opt.id === activeModel;
            const label = isAr ? opt.fullLabelAr : opt.fullLabelEn;

            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSelectModel(opt.id)}
                data-testid={`wheel-model-${opt.id}`}
                aria-label={`${label} (${opt.skuCode})`}
                aria-pressed={active}
                title={`${label} · ${opt.skuCode}`}
                style={{
                  left: `${nx}px`,
                  top: `${ny}px`,
                  transform: `translate(-50%, -50%) rotate(${-dialAngle}deg)`,
                }}
                className={`absolute w-[36px] h-[36px] rounded-full flex items-center justify-center border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#34D399] ${
                  active
                    ? 'bg-[#34D399] border-[#A7F3D0] text-[#0B110E] scale-110 shadow-[0_0_0_3px_rgba(16,185,129,0.25),0_6px_16px_rgba(0,0,0,0.5)] z-10'
                    : 'bg-[#101D17] border-white/18 text-white/75 hover:text-white hover:border-[#34D399]/70 hover:bg-[#14261E]'
                }`}
              >
                <ModelGlyph id={opt.id} active={active} />
              </button>
            );
          })}
        </div>

        {/* Fixed Inner Hub Readout + Tactile Prev/Next Stepper */}
        <div className="absolute inset-[47px] rounded-full bg-[#060E0B] border border-white/12 flex flex-col items-center justify-center text-center px-1.5 shadow-[inset_0_4px_12px_rgba(0,0,0,0.65)] z-10">
          <span className="text-[8.5px] font-mono text-[#E5B95C] tracking-wide leading-none whitespace-nowrap">
            {currentOption.skuCode}
          </span>
          <span
            className="mt-1 text-[10.5px] font-semibold text-white leading-tight line-clamp-2 max-w-[70px]"
            data-testid="wheel-active-label"
          >
            {isAr ? currentOption.shortLabelAr : currentOption.shortLabelEn}
          </span>
          <div className="mt-1 flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => stepModel(-1)}
              aria-label={isAr ? 'النموذج السابق' : 'Previous 3D model'}
              data-testid="wheel-prev"
              className="w-5 h-5 rounded-full flex items-center justify-center text-white/65 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <ChevronLeft className={`w-3 h-3 ${isAr ? 'rotate-180' : ''}`} />
            </button>
            <span className="text-[9px] font-mono text-white/45 leading-none tabular-nums">
              {activeIndex + 1}/{count}
            </span>
            <button
              type="button"
              onClick={() => stepModel(1)}
              aria-label={isAr ? 'النموذج التالي' : 'Next 3D model'}
              data-testid="wheel-next"
              className="w-5 h-5 rounded-full flex items-center justify-center text-white/65 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <ChevronRight className={`w-3 h-3 ${isAr ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Concise caption below the wheel */}
      <span className="text-[10.5px] font-medium text-white/55 tracking-wide whitespace-nowrap">
        {isAr ? 'اختر النموذج' : 'Model Dial · 5 Views'}
      </span>
    </div>
  );
}
