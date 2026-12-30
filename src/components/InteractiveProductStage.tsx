import { useEffect, useRef, useState } from 'react';
import { Move, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { StageHotspot } from '../data/productStory';
import { Language } from '../types/site';
import { clampPanOffset } from '../utils/productStory';

interface InteractiveProductStageProps {
  src: string;
  alt: string;
  lang: Language;
  mode?: 'hero' | 'inspect';
  hotspots?: StageHotspot[];
  activeHotspotId?: string | null;
  onSelectHotspot?: (hotspot: StageHotspot) => void;
  priority?: boolean;
  className?: string;
}

const ZOOM_STEPS = [1, 1.6, 2.2] as const;

export function InteractiveProductStage({
  src,
  alt,
  lang,
  mode = 'hero',
  hotspots = [],
  activeHotspotId = null,
  onSelectHotspot,
  priority = false,
  className = '',
}: InteractiveProductStageProps) {
  const isAr = lang === 'ar';
  const prefersReducedMotion = useReducedMotion();
  const viewportRef = useRef<HTMLDivElement>(null);

  const [zoomIndex, setZoomIndex] = useState(0);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [dragging, setDragging] = useState(false);
  const dragOrigin = useRef<{ px: number; py: number; ox: number; oy: number } | null>(null);

  const zoom = ZOOM_STEPS[zoomIndex];

  useEffect(() => {
    if (zoom === 1) {
      setPan({ x: 0, y: 0 });
    }
  }, [zoom]);

  const handleZoomIn = () => {
    setZoomIndex((idx) => Math.min(ZOOM_STEPS.length - 1, idx + 1));
  };

  const handleZoomOut = () => {
    setZoomIndex((idx) => Math.max(0, idx - 1));
  };

  const handleReset = () => {
    setZoomIndex(0);
    setPan({ x: 0, y: 0 });
    setTilt({ rx: 0, ry: 0 });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = viewportRef.current;
    if (!el) return;

    if (dragging && dragOrigin.current && zoom > 1) {
      const rect = el.getBoundingClientRect();
      const dx = e.clientX - dragOrigin.current.px;
      const dy = e.clientY - dragOrigin.current.py;
      setPan({
        x: clampPanOffset(dragOrigin.current.ox + dx, zoom, rect.width),
        y: clampPanOffset(dragOrigin.current.oy + dy, zoom, rect.height),
      });
      return;
    }

    if (mode === 'hero' && zoom === 1 && !prefersReducedMotion) {
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      setTilt({
        ry: nx * 6,
        rx: -ny * 5,
      });
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1) return;
    const target = e.target as HTMLElement;
    if (target.closest('button')) return;
    setDragging(true);
    dragOrigin.current = {
      px: e.clientX,
      py: e.clientY,
      ox: pan.x,
      oy: pan.y,
    };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragging) {
      setDragging(false);
      dragOrigin.current = null;
      e.currentTarget.releasePointerCapture?.(e.pointerId);
    }
  };

  const handlePointerLeave = () => {
    if (!dragging) {
      setTilt({ rx: 0, ry: 0 });
    }
  };

  const transformStyle =
    zoom > 1
      ? `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`
      : prefersReducedMotion || mode !== 'hero'
      ? 'none'
      : `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`;

  return (
    <div
      className={`relative bg-white border border-[#101814]/12 select-none ${
        mode === 'hero' ? 'shadow-[0_32px_80px_-28px_rgba(6,78,59,0.28)]' : ''
      } ${className}`}
    >
      {/* Top interactive toolbar */}
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-[#101814]/10 bg-[#F7F8F5]/90 text-xs">
        <div className="flex items-center gap-2 text-[#435048] min-w-0">
          <Move className="w-3.5 h-3.5 text-[#064E3B] shrink-0" />
          <span className="truncate">
            {mode === 'inspect'
              ? zoom > 1
                ? isAr
                  ? 'اسحب الصورة للتنقل بين التفاصيل'
                  : 'Drag to pan · Select numbered pins'
                : isAr
                ? 'اختر أي نقطة لعرض رمز القطعة والمقاسات'
                : 'Select a numbered pin to inspect specifications'
              : zoom > 1
              ? isAr
                ? 'اسحب للاستكشاف عن قرب'
                : 'Drag to pan zoomed view'
              : isAr
              ? 'مرّر المؤشر أو كبّر لاستكشاف التفاصيل'
              : 'Hover to tilt · Zoom to inspect hardware'}
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0" dir="ltr">
          <button
            type="button"
            onClick={handleZoomOut}
            disabled={zoomIndex === 0}
            aria-label={isAr ? 'تصغير' : 'Zoom out'}
            className="w-8 h-8 flex items-center justify-center border border-[#101814]/15 bg-white text-[#101814] hover:border-[#064E3B] disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="min-w-[42px] text-center font-mono text-[11px] font-semibold text-[#101814] font-tabular">
            {zoom.toFixed(zoom === 1 ? 0 : 1)}×
          </span>
          <button
            type="button"
            onClick={handleZoomIn}
            disabled={zoomIndex === ZOOM_STEPS.length - 1}
            aria-label={isAr ? 'تكبير' : 'Zoom in'}
            className="w-8 h-8 flex items-center justify-center border border-[#101814]/15 bg-white text-[#101814] hover:border-[#064E3B] disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            disabled={zoomIndex === 0 && pan.x === 0 && pan.y === 0}
            aria-label={isAr ? 'إعادة الضبط' : 'Reset view'}
            className="w-8 h-8 flex items-center justify-center border border-[#101814]/15 bg-white text-[#101814] hover:border-[#064E3B] disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Image Viewport */}
      <div
        ref={viewportRef}
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        className={`relative overflow-hidden bg-white ${
          mode === 'hero' ? 'px-5 py-3 sm:px-6 sm:py-4' : 'p-4 sm:p-6'
        } flex items-center justify-center ${
          zoom > 1 ? (dragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-default'
        }`}
      >
        <div
          className={`relative inline-block w-full ${
            mode === 'hero' ? 'max-w-[375px]' : 'max-w-[540px]'
          } will-change-transform`}
          style={{
            transform: transformStyle,
            transition: dragging ? 'none' : 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : undefined}
            draggable={false}
            referrerPolicy="no-referrer"
            className="block w-full h-auto select-none pointer-events-none"
          />

          {mode === 'inspect' && hotspots.length > 0 && (
            <div className="absolute inset-0 pointer-events-none">
              {hotspots.map((spot) => {
                const isActive = spot.id === activeHotspotId;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    aria-pressed={isActive}
                    aria-label={`${spot.number}. ${isAr ? spot.label.ar : spot.label.en} (${spot.skuCode})`}
                    onClick={() => onSelectHotspot?.(spot)}
                    style={{
                      left: `${spot.x}%`,
                      top: `${spot.y}%`,
                    }}
                    className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-xs font-bold font-mono transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981] ${
                      isActive
                        ? 'bg-[#064E3B] text-white ring-4 ring-[#10B981]/50 scale-115 z-20 shadow-lg'
                        : 'bg-[#101814]/90 text-white border-2 border-white hover:bg-[#064E3B] hover:scale-110 z-10 shadow-md'
                    }`}
                  >
                    {spot.number}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
