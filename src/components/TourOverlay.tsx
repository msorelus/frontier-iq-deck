import { useEffect, useState, useCallback, useRef } from 'react';
import { TOUR_STEPS, type SlideKey } from '../data/deckData';

interface HoleRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface TourOverlayProps {
  open: boolean;
  currentSlide: SlideKey;
  onClose: () => void;
  onNavigate: (slide: SlideKey) => Promise<void>;
}

const PAD = 10;

export function TourOverlay({
  open,
  currentSlide,
  onClose,
  onNavigate,
}: TourOverlayProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const [moving, setMoving] = useState(false);
  const [holes, setHoles] = useState<HoleRect[]>([]);
  const [popPos, setPopPos] = useState<{ left: number; top: number }>({ left: 0, top: 0 });
  const popRef = useRef<HTMLDivElement | null>(null);

  const step = TOUR_STEPS[stepIdx] ?? TOUR_STEPS[0];

  const computeLayout = useCallback(() => {
    if (!open) return;
    const rects: HoleRect[] = [];
    for (const sel of step.targets) {
      const el = document.querySelector<HTMLElement>(sel);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      rects.push({
        x: Math.max(4, r.left - PAD),
        y: Math.max(4, r.top - PAD),
        w: r.width + PAD * 2,
        h: r.height + PAD * 2,
      });
    }
    setHoles(rects);

    const pw = popRef.current?.offsetWidth ?? 400;
    const ph = popRef.current?.offsetHeight ?? 260;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    if (rects.length === 0) {
      setPopPos({
        left: Math.max(16, (vw - pw) / 2),
        top: Math.max(16, (vh - ph) / 2),
      });
      return;
    }

    const first = rects[0];
    // Try below, then above, then left, then right, then centered
    const candidates = [
      { left: first.x + (first.w - pw) / 2, top: first.y + first.h + 18 },
      { left: first.x + (first.w - pw) / 2, top: first.y - ph - 18 },
      { left: first.x - pw - 18, top: first.y + (first.h - ph) / 2 },
      { left: first.x + first.w + 18, top: first.y + (first.h - ph) / 2 },
      { left: (vw - pw) / 2, top: (vh - ph) / 2 },
    ];

    const pick =
      candidates.find(
        (c) =>
          c.left >= 16 &&
          c.top >= 16 &&
          c.left + pw <= vw - 16 &&
          c.top + ph <= vh - 16,
      ) ?? candidates[0];

    setPopPos({
      left: Math.min(vw - pw - 16, Math.max(16, pick.left)),
      top: Math.min(vh - ph - 16, Math.max(16, pick.top)),
    });
  }, [open, step]);

  // Reset to step 0 when opened
  useEffect(() => {
    if (open) {
      setStepIdx(0);
    }
  }, [open]);

  // Navigate slide if needed when step changes
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    const run = async () => {
      if (step.slide !== currentSlide) {
        setMoving(true);
        await onNavigate(step.slide);
        if (cancelled) return;
        setMoving(false);
      }
      requestAnimationFrame(() => {
        if (!cancelled) computeLayout();
      });
    };
    run();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, stepIdx]);

  useEffect(() => {
    if (!open) return;
    computeLayout();
    window.addEventListener('resize', computeLayout, { passive: true });
    return () => window.removeEventListener('resize', computeLayout);
  }, [open, computeLayout]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
        e.preventDefault();
        if (stepIdx < TOUR_STEPS.length - 1) setStepIdx((i) => i + 1);
        else onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (stepIdx > 0) setStepIdx((i) => i - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, stepIdx, onClose]);

  if (!open) return null;

  const isFirst = stepIdx === 0;
  const isLast = stepIdx === TOUR_STEPS.length - 1;

  return (
    <div id="tour" className={`tour is-open${moving ? ' is-moving' : ''}`}>
      <svg className="tour-dim" aria-hidden="true">
        <defs>
          <mask id="tour-mask" maskUnits="userSpaceOnUse">
            <rect width="100%" height="100%" fill="#fff" />
            <g className="tour-holes">
              {holes.map((h, i) => (
                <rect key={i} x={h.x} y={h.y} width={h.w} height={h.h} rx="18" fill="#000" />
              ))}
            </g>
          </mask>
        </defs>
        <rect width="100%" height="100%" fill="rgba(4,5,12,.74)" mask="url(#tour-mask)" />
      </svg>

      <div className="tour-rings">
        {holes.map((h, i) => (
          <div
            key={i}
            className="tour-ring"
            style={{ left: h.x, top: h.y, width: h.w, height: h.h }}
          />
        ))}
      </div>

      <div
        ref={popRef}
        className={`tour-pop${step.welcome ? ' is-welcome' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="tour-title"
        style={{ left: popPos.left, top: popPos.top }}
      >
        <div className="tour-top">
          <span className="tour-count">
            {isFirst ? 'Getting started' : `Step ${stepIdx} of ${TOUR_STEPS.length - 1}`}
          </span>
          <button
            type="button"
            className="tour-x"
            aria-label="Close the guide"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <svg className="tour-logo" viewBox="0 0 184 200" aria-hidden="true">
          <use href="#i-msiq" />
        </svg>

        <h3 id="tour-title">{step.title}</h3>
        <div
          className="tour-body"
          dangerouslySetInnerHTML={{ __html: step.body }}
        />

        <div className="tour-nav">
          <span className="tour-dots" aria-hidden="true">
            {TOUR_STEPS.map((_, i) => (
              <i key={i} className={i === stepIdx ? 'on' : undefined} />
            ))}
          </span>
          {isFirst && (
            <button type="button" className="tour-btn link" onClick={onClose}>
              Not now
            </button>
          )}
          {!isFirst && (
            <button
              type="button"
              className="tour-btn ghost"
              onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
            >
              Back
            </button>
          )}
          <button
            type="button"
            className="tour-btn primary"
            onClick={() => {
              if (isLast) onClose();
              else setStepIdx((i) => i + 1);
            }}
          >
            {isFirst ? 'Start the tour' : isLast ? 'Done' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
}
