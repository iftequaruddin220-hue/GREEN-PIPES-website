import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react';
import { Language } from '../types/site';
import {
  MODEL_OPTIONS,
  ModelId,
  computeShortestWheelStep,
  computeWrappedArcOffset,
  wrapModelIndex,
} from '../three/assemblyConfig';

interface ModelSelectorWheelProps {
  lang: Language;
  activeModel: ModelId;
  onSelectModel: (id: ModelId) => void;
  variant?: 'vertical' | 'horizontal';
}

/** Crisp custom geometric vector silhouettes representing each real 3D Green Pipes model. */
function ModelGlyph({ id, active, size = 19 }: { id: ModelId; active: boolean; size?: number }) {
  const stroke = active ? '#04120C' : 'currentColor';
  const accent = active ? '#064E3B' : '#34D399';
  return (
    <svg
      viewBox="0 0 24 24"
      style={{ width: size, height: size }}
      fill="none"
      aria-hidden="true"
    >
      {id === 'manifold' && (
        <>
          <path d="M3 16h18M3 9h14v-3" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 9v7M11 12.5v3.5" stroke={accent} strokeWidth="1.9" strokeLinecap="round" />
          <circle cx="11" cy="12.5" r="2.1" fill={stroke} />
          <path d="M16 14h4v4h-4z" stroke={stroke} strokeWidth="1.5" />
        </>
      )}
      {id === 'stop-valve' && (
        <>
          <path d="M3 15.5h18M12 7v8.5" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" />
          <path d="M7.5 6.5c1.2-1.4 7.8-1.4 9 0" stroke={active ? '#B91C1C' : '#F87171'} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="12" cy="15.5" r="3" fill={active ? '#04120C' : '#10B981'} stroke={stroke} strokeWidth="1.3" />
          <path d="M9.5 10h5" stroke={accent} strokeWidth="1.7" strokeLinecap="round" />
        </>
      )}
      {id === 'ball-valve' && (
        <>
          <path d="M2.5 14h5M16.5 14h5" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" />
          <rect x="7.5" y="10.5" width="9" height="7" rx="2.5" stroke={stroke} strokeWidth="1.7" />
          <path d="M12 10.5V7h6.5" stroke={active ? '#1D4ED8' : '#60A5FA'} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="14" r="1.7" fill={accent} />
        </>
      )}
      {id === 'tee-adapter' && (
        <>
          <path d="M3 14.5h13M12 6v8.5" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M16 11.5h5v6h-5z" stroke={active ? '#92400E' : '#E5B95C'} strokeWidth="1.7" />
          <path d="M18 11.5v6M20 11.5v6" stroke={active ? '#92400E' : '#E5B95C'} strokeWidth="1.2" />
          <path d="M9.5 5.5h5" stroke={accent} strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {id === 'header' && (
        <>
          <path d="M2.5 16.5h19" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M6.5 16.5V9.5M12 16.5V9.5M17.5 16.5V9.5" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M5 9.5h3M10.5 9.5h3M16 9.5h3" stroke={active ? '#B91C1C' : '#F87171'} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="6.5" cy="13" r="1.1" fill={accent} />
          <circle cx="12" cy="13" r="1.1" fill={accent} />
          <circle cx="17.5" cy="13" r="1.1" fill={accent} />
        </>
      )}
    </svg>
  );
}

/**
 * Glassmorphism Dynamic Half-Wheel Rotary Selector.
 * - `vertical` (desktop): Frosted semi-circular glass dome emerging from the start edge with
 *   continuous shortest-path orbital rotation, pointer drag spinning, and a glowing active lens.
 * - `horizontal` (mobile/tablet): Wide semi-circular bottom-arc frosted glass crown dial below the 3D stage.
 */
export function ModelSelectorWheel({
  lang,
  activeModel,
  onSelectModel,
  variant = 'vertical',
}: ModelSelectorWheelProps) {
  const isAr = lang === 'ar';
  const count = MODEL_OPTIONS.length;
  const activeIndex = Math.max(
    0,
    MODEL_OPTIONS.findIndex((m) => m.id === activeModel)
  );
  const currentOption = MODEL_OPTIONS[activeIndex];

  // Continuous accumulated float position for shortest-path spinning without wraparound jump
  const [wheelPos, setWheelPos] = useState<number>(activeIndex);
  const wheelPosRef = useRef<number>(activeIndex);
  const [dragging, setDragging] = useState<boolean>(false);

  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number;
    startCoord: number;
    startPos: number;
    moved: boolean;
  }>({ active: false, pointerId: -1, startCoord: 0, startPos: activeIndex, moved: false });

  const wheelLockRef = useRef<number>(0);

  // Sync external model changes along the shortest circular path
  useEffect(() => {
    const currentWrapped = wrapModelIndex(Math.round(wheelPosRef.current), count);
    if (currentWrapped !== activeIndex && !dragStateRef.current.active) {
      const step = computeShortestWheelStep(currentWrapped, activeIndex, count);
      const nextPos = wheelPosRef.current + step;
      wheelPosRef.current = nextPos;
      setWheelPos(nextPos);
    }
  }, [activeIndex, count]);

  const jumpToIndex = (targetIdx: number) => {
    const wrappedTarget = wrapModelIndex(targetIdx, count);
    const currentNearest = Math.round(wheelPosRef.current);
    const currentWrapped = wrapModelIndex(currentNearest, count);
    const step = computeShortestWheelStep(currentWrapped, wrappedTarget, count);
    const nextPos = currentNearest + step;
    wheelPosRef.current = nextPos;
    setWheelPos(nextPos);
    onSelectModel(MODEL_OPTIONS[wrappedTarget].id);
  };

  const stepModel = (delta: number) => {
    const nextPos = Math.round(wheelPosRef.current) + delta;
    const wrapped = wrapModelIndex(nextPos, count);
    wheelPosRef.current = nextPos;
    setWheelPos(nextPos);
    onSelectModel(MODEL_OPTIONS[wrapped].id);
  };

  const handleWheelScroll = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const now = performance.now();
    if (now - wheelLockRef.current < 160) return;
    wheelLockRef.current = now;
    const delta = variant === 'horizontal' ? (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) : e.deltaY;
    stepModel(delta > 0 ? 1 : -1);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      stepModel(1);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      stepModel(-1);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Allow direct button clicks to fire cleanly without dragging interference
    if ((e.target as HTMLElement).closest('button')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startCoord: variant === 'vertical' ? e.clientY : e.clientX,
      startPos: wheelPosRef.current,
      moved: false,
    };
    setDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active || dragStateRef.current.pointerId !== e.pointerId) return;
    const coord = variant === 'vertical' ? e.clientY : e.clientX;
    const pxDelta = coord - dragStateRef.current.startCoord;
    if (Math.abs(pxDelta) > 4) dragStateRef.current.moved = true;
    const sensitivity = variant === 'vertical' ? 76 : 68;
    const nextPos = dragStateRef.current.startPos - pxDelta / sensitivity;
    wheelPosRef.current = nextPos;
    setWheelPos(nextPos);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active || dragStateRef.current.pointerId !== e.pointerId) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // safe no-op if already released
    }
    dragStateRef.current.active = false;
    setDragging(false);
    const snapped = Math.round(wheelPosRef.current);
    const wrapped = wrapModelIndex(snapped, count);
    wheelPosRef.current = snapped;
    setWheelPos(snapped);
    if (wrapped !== activeIndex) {
      onSelectModel(MODEL_OPTIONS[wrapped].id);
    }
  };

  // Visual specular rotation angle linked continuously to wheelPos
  const dialTickRotationDeg = -(wheelPos * 42);
  const sheenShift = Math.sin(wheelPos * 1.15) * 18;

  if (variant === 'horizontal') {
    // Mobile / Tablet: Compact Glassmorphism Half-Arc Crown Wheel rising below canvas
    const W = 276;
    const H = 102;
    const CX = W / 2;
    const CY = 122;
    const R_OUTER = 120;
    const R_TRACK = 86;
    const ANGLE_STEP_DEG = 34;

    return (
      <div
        className="flex flex-col items-center select-none"
        dir={isAr ? 'rtl' : 'ltr'}
        data-testid="model-selector-wheel"
      >
        <div
          role="group"
          aria-label={isAr ? 'قرص اختيار النموذج ثلاثي الأبعاد' : '3D model selector wheel'}
          tabIndex={0}
          onWheel={handleWheelScroll}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{ width: W, height: H, touchAction: 'none' }}
          className="relative overflow-hidden cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-[#34D399]"
        >
          {/* Frosted Glassmorphism Half-Circle Dome */}
          <div
            aria-hidden="true"
            style={{
              left: CX - R_OUTER,
              top: CY - R_OUTER,
              width: R_OUTER * 2,
              height: R_OUTER * 2,
              background:
                'linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.06) 24%, rgba(16,185,129,0.10) 58%, rgba(6,78,59,0.28) 100%)',
              boxShadow:
                'inset 0 1.5px 1px rgba(255,255,255,0.44), inset 0 18px 40px rgba(52,211,153,0.12), 0 -10px 36px rgba(0,0,0,0.42)',
            }}
            className="pointer-events-none absolute rounded-full border border-white/25 backdrop-blur-md"
          />

          {/* Top Emerald Caustic Lens Spotlight */}
          <div
            aria-hidden="true"
            style={{
              left: CX - 44,
              top: -6,
              width: 88,
              height: 60,
              background:
                'radial-gradient(ellipse at 50% 45%, rgba(52,211,153,0.34), rgba(52,211,153,0.0) 72%)',
            }}
            className="pointer-events-none absolute"
          />

          {/* Rotating Engraved Glass Tick Ring */}
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="pointer-events-none absolute inset-0 w-full h-full"
            aria-hidden="true"
          >
            <g
              style={{
                transformOrigin: `${CX}px ${CY}px`,
                transform: `rotate(${dialTickRotationDeg}deg)`,
                transition: dragging ? 'none' : 'transform 560ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <circle
                cx={CX}
                cy={CY}
                r={R_TRACK}
                fill="none"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="1"
                strokeDasharray="2 5"
              />
              {Array.from({ length: 48 }).map((_, idx) => {
                const rad = (idx / 48) * Math.PI * 2;
                const major = idx % 4 === 0;
                const r1 = R_OUTER - (major ? 14 : 9);
                const r2 = R_OUTER - 3;
                return (
                  <line
                    key={idx}
                    x1={CX + Math.cos(rad) * r1}
                    y1={CY + Math.sin(rad) * r1}
                    x2={CX + Math.cos(rad) * r2}
                    y2={CY + Math.sin(rad) * r2}
                    stroke={major ? 'rgba(110,231,183,0.68)' : 'rgba(255,255,255,0.24)'}
                    strokeWidth={major ? 1.6 : 0.9}
                  />
                );
              })}
            </g>
            {/* Fixed brass top detent indicator */}
            <polygon points={`${CX},12 ${CX - 6},2 ${CX + 6},2`} fill="#E5B95C" opacity="0.95" />
          </svg>

          {/* Dynamic Orbiting Model Nodes */}
          {MODEL_OPTIONS.map((opt, idx) => {
            const arcOffset = computeWrappedArcOffset(idx, wheelPos, count);
            const deg = arcOffset * ANGLE_STEP_DEG;
            const rad = ((deg - 90) * Math.PI) / 180;
            const nx = CX + Math.cos(rad) * R_TRACK;
            const ny = CY + Math.sin(rad) * R_TRACK;
            const dist = Math.abs(arcOffset);
            const scale = Math.max(0.68, 1.18 - dist * 0.22);
            const opacity = Math.max(0.24, 1 - dist * 0.34);
            const active = opt.id === activeModel;
            const label = isAr ? opt.fullLabelAr : opt.fullLabelEn;

            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => jumpToIndex(idx)}
                data-testid={`wheel-model-${opt.id}`}
                aria-label={`${label} (${opt.skuCode})`}
                aria-pressed={active}
                style={{
                  left: nx,
                  top: ny,
                  transform: `translate(-50%, -50%) scale(${scale})`,
                  opacity,
                  transition: dragging
                    ? 'opacity 140ms ease'
                    : 'left 560ms cubic-bezier(0.22,1,0.36,1), top 560ms cubic-bezier(0.22,1,0.36,1), transform 560ms cubic-bezier(0.22,1,0.36,1), opacity 400ms ease, background-color 300ms ease',
                }}
                className={`absolute w-[34px] h-[34px] rounded-full flex items-center justify-center border cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#34D399] ${
                  active
                    ? 'bg-gradient-to-br from-[#6EE7B7] via-[#34D399] to-[#10B981] border-white/80 text-[#04120C] shadow-[0_0_0_3px_rgba(52,211,153,0.24),0_6px_18px_rgba(0,0,0,0.45)] z-20'
                    : 'bg-white/[0.10] border-white/25 text-white/80 hover:bg-white/[0.18] hover:border-[#6EE7B7]/70 z-10'
                }`}
              >
                <ModelGlyph id={opt.id} active={active} size={15} />
              </button>
            );
          })}

          {/* Inner Glass Readout Hub with Left/Right Stepper */}
          <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.08] border border-white/20 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] z-20">
            <button
              type="button"
              onClick={() => stepModel(-1)}
              aria-label={isAr ? 'النموذج السابق' : 'Previous 3D model'}
              data-testid="wheel-prev"
              className="w-4.5 h-4.5 rounded-full flex items-center justify-center text-white/75 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
            >
              <ChevronLeft className={`w-3 h-3 ${isAr ? 'rotate-180' : ''}`} />
            </button>
            <div className="flex flex-col items-center leading-none min-w-[66px]">
              <span className="text-[8px] font-mono text-[#E5B95C] tracking-wider whitespace-nowrap">
                {currentOption.skuCode} · {activeIndex + 1}/{count}
              </span>
              <span
                className="mt-0.5 text-[10px] font-semibold text-white whitespace-nowrap"
                data-testid="wheel-active-label"
              >
                {isAr ? currentOption.shortLabelAr : currentOption.shortLabelEn}
              </span>
            </div>
            <button
              type="button"
              onClick={() => stepModel(1)}
              aria-label={isAr ? 'النموذج التالي' : 'Next 3D model'}
              data-testid="wheel-next"
              className="w-4.5 h-4.5 rounded-full flex items-center justify-center text-white/75 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
            >
              <ChevronRight className={`w-3 h-3 ${isAr ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Desktop: Sleek Compact Glassmorphism Half-Wheel Arc emerging from start edge
  const W = 148;
  const H = 264;
  const CX = isAr ? W + 8 : -8;
  const CY = H / 2;
  const R_OUTER = 130;
  const R_TRACK = 96;
  const R_INNER_RING = 61;
  const ANGLE_STEP_DEG = 34;

  return (
    <div
      className="relative flex items-center select-none"
      dir={isAr ? 'rtl' : 'ltr'}
      data-testid="model-selector-wheel"
    >
      {/* Interactive Half-Wheel Glass Stage */}
      <div
        role="group"
        aria-label={isAr ? 'قرص اختيار النموذج ثلاثي الأبعاد' : '3D model selector wheel'}
        tabIndex={0}
        onWheel={handleWheelScroll}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{ width: W, height: H, touchAction: 'none' }}
        className="relative overflow-hidden cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-[#34D399]"
      >
        {/* Main Liquid-Glass Half-Circle Dome */}
        <div
          aria-hidden="true"
          style={{
            left: CX - R_OUTER,
            top: CY - R_OUTER,
            width: R_OUTER * 2,
            height: R_OUTER * 2,
            background:
              'linear-gradient(135deg, rgba(255,255,255,0.20) 0%, rgba(255,255,255,0.06) 32%, rgba(16,185,129,0.09) 64%, rgba(6,78,59,0.28) 100%)',
            boxShadow:
              'inset 1.5px 1.5px 1px rgba(255,255,255,0.48), inset -2px -2px 16px rgba(52,211,153,0.16), 12px 18px 48px rgba(0,0,0,0.46)',
          }}
          className="pointer-events-none absolute rounded-full border border-white/25 backdrop-blur-md"
        />

        {/* Dynamic Shifting Specular Glass Sheen Band */}
        <div
          aria-hidden="true"
          style={{
            left: CX - R_OUTER,
            top: CY - R_OUTER,
            width: R_OUTER * 2,
            height: R_OUTER * 2,
            background: `linear-gradient(${115 + sheenShift}deg, transparent 22%, rgba(255,255,255,0.18) 44%, transparent 56%)`,
            transition: dragging ? 'none' : 'background 560ms ease',
          }}
          className="pointer-events-none absolute rounded-full"
        />

        {/* Active Apex Caustic Spotlight Glow */}
        <div
          aria-hidden="true"
          style={{
            [isAr ? 'left' : 'right']: 2,
            top: CY - 44,
            width: 84,
            height: 88,
            background:
              'radial-gradient(ellipse at 50% 50%, rgba(52,211,153,0.34), rgba(52,211,153,0.0) 70%)',
          }}
          className="pointer-events-none absolute"
        />

        {/* Inner Dark-Frosted Core Arc */}
        <div
          aria-hidden="true"
          style={{
            left: CX - R_INNER_RING,
            top: CY - R_INNER_RING,
            width: R_INNER_RING * 2,
            height: R_INNER_RING * 2,
            background:
              'radial-gradient(circle at 50% 50%, rgba(5,18,13,0.72), rgba(7,24,17,0.42))',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.22)',
          }}
          className="pointer-events-none absolute rounded-full border border-white/18"
        />

        {/* Rotating Engraved SVG Precision Ring & Graduation Ticks */}
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="pointer-events-none absolute inset-0 w-full h-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="gp-glass-arc-rim" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.55)" />
              <stop offset="50%" stopColor="rgba(110,231,183,0.42)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.12)" />
            </linearGradient>
          </defs>

          <g
            style={{
              transformOrigin: `${CX}px ${CY}px`,
              transform: `rotate(${dialTickRotationDeg}deg)`,
              transition: dragging ? 'none' : 'transform 580ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <circle
              cx={CX}
              cy={CY}
              r={R_TRACK}
              fill="none"
              stroke="url(#gp-glass-arc-rim)"
              strokeWidth="1.2"
              strokeDasharray="3 6"
            />
            {Array.from({ length: 48 }).map((_, idx) => {
              const rad = (idx / 48) * Math.PI * 2;
              const isMajor = idx % 4 === 0;
              const r1 = R_OUTER - (isMajor ? 16 : 10);
              const r2 = R_OUTER - 3;
              return (
                <line
                  key={idx}
                  x1={CX + Math.cos(rad) * r1}
                  y1={CY + Math.sin(rad) * r1}
                  x2={CX + Math.cos(rad) * r2}
                  y2={CY + Math.sin(rad) * r2}
                  stroke={isMajor ? 'rgba(110,231,183,0.75)' : 'rgba(255,255,255,0.28)'}
                  strokeWidth={isMajor ? 1.8 : 0.9}
                />
              );
            })}
          </g>

          {/* Machined Brass Detent Notch pointing straight into active focal lens */}
          {isAr ? (
            <polygon points={`2,${CY} 13,${CY - 6} 13,${CY + 6}`} fill="#E5B95C" />
          ) : (
            <polygon points={`${W - 2},${CY} ${W - 13},${CY - 6} ${W - 13},${CY + 6}`} fill="#E5B95C" />
          )}
        </svg>

        {/* Orbiting Glass Model Nodes smoothly traversing the semi-circular track */}
        {MODEL_OPTIONS.map((opt, idx) => {
          const arcOffset = computeWrappedArcOffset(idx, wheelPos, count);
          const deg = arcOffset * ANGLE_STEP_DEG;
          const rad = ((isAr ? 180 - deg : deg) * Math.PI) / 180;
          const nx = CX + Math.cos(rad) * R_TRACK;
          const ny = CY + Math.sin(rad) * R_TRACK;
          const dist = Math.abs(arcOffset);
          const scale = Math.max(0.66, 1.2 - dist * 0.22);
          const opacity = Math.max(0.22, 1 - dist * 0.34);
          const active = opt.id === activeModel;
          const label = isAr ? opt.fullLabelAr : opt.fullLabelEn;

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => jumpToIndex(idx)}
              data-testid={`wheel-model-${opt.id}`}
              aria-label={`${label} (${opt.skuCode})`}
              aria-pressed={active}
              title={`${label} · ${opt.skuCode}`}
              style={{
                left: nx,
                top: ny,
                transform: `translate(-50%, -50%) scale(${scale})`,
                opacity,
                transition: dragging
                  ? 'opacity 140ms ease'
                  : 'left 580ms cubic-bezier(0.22,1,0.36,1), top 580ms cubic-bezier(0.22,1,0.36,1), transform 580ms cubic-bezier(0.22,1,0.36,1), opacity 400ms ease, background-color 280ms ease, box-shadow 280ms ease',
              }}
              className={`absolute w-[34px] h-[34px] rounded-full flex items-center justify-center border cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#34D399] ${
                active
                  ? 'bg-gradient-to-br from-[#A7F3D0] via-[#34D399] to-[#10B981] border-white/90 text-[#04120C] shadow-[0_0_0_4px_rgba(52,211,153,0.22),0_8px_22px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.75)] z-20'
                  : 'bg-white/[0.11] border-white/25 text-white/85 hover:bg-white/[0.22] hover:border-[#6EE7B7]/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] z-10'
              }`}
            >
              <ModelGlyph id={opt.id} active={active} size={15} />
            </button>
          );
        })}

        {/* Inner Hub Tactile Vertical Stepper */}
        <div
          style={{
            [isAr ? 'right' : 'left']: 8,
            top: CY,
            transform: 'translateY(-50%)',
          }}
          className="absolute flex flex-col items-center gap-1 z-20"
        >
          <button
            type="button"
            onClick={() => stepModel(-1)}
            aria-label={isAr ? 'النموذج السابق' : 'Previous 3D model'}
            data-testid="wheel-prev"
            className="w-6 h-6 rounded-full flex items-center justify-center bg-white/[0.08] border border-white/20 text-white/75 hover:text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            <ChevronUp className="w-3 h-3" />
          </button>
          <span className="text-[8.5px] font-mono text-[#6EE7B7]/90 leading-none tabular-nums">
            {activeIndex + 1}/{count}
          </span>
          <button
            type="button"
            onClick={() => stepModel(1)}
            aria-label={isAr ? 'النموذج التالي' : 'Next 3D model'}
            data-testid="wheel-next"
            className="w-6 h-6 rounded-full flex items-center justify-center bg-white/[0.08] border border-white/20 text-white/75 hover:text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            <ChevronDown className="w-3 h-3" />
          </button>
        </div>

        {/* Crisp Flat Seam Edge Hairline along Viewport Start */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-1 bottom-1 w-px bg-gradient-to-b from-transparent via-white/35 to-transparent ${
            isAr ? 'right-0' : 'left-0'
          }`}
        />
      </div>

      {/* Compact Frosted Glass Active Model Callout beside the Apex Spotlight Lens */}
      <div
        className="pointer-events-none -ms-1.5 px-2.5 py-1.5 rounded-lg border border-white/22 backdrop-blur-md shadow-[0_10px_26px_rgba(0,0,0,0.36),inset_0_1px_0_rgba(255,255,255,0.34)]"
        style={{
          background:
            'linear-gradient(135deg, rgba(255,255,255,0.14) 0%, rgba(16,185,129,0.08) 100%)',
        }}
      >
        <p className="text-[8.5px] font-mono text-[#E5B95C] tracking-wider leading-none whitespace-nowrap">
          {currentOption.skuCode}
        </p>
        <p
          className="mt-0.5 text-[11px] font-semibold text-white leading-tight whitespace-nowrap"
          data-testid="wheel-active-label"
        >
          {isAr ? currentOption.shortLabelAr : currentOption.shortLabelEn}
        </p>
      </div>
    </div>
  );
}
