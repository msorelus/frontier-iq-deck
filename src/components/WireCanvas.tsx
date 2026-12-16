import { useEffect, useRef, useState, useCallback, type RefObject } from 'react';
import { PILLAR_META, PILLAR_ORDER, type PillarKey } from '../data/deckData';
import type { QueryHop } from '../data/queryTrace';
import { STAGE_W, STAGE_H, measureStageBox } from '../engine/useStageScale';

interface BezierWire {
  iq: PillarKey;
  c1: string;
  c2: string;
  x0: number;
  y0: number;
  cx1: number;
  cy1: number;
  cx2: number;
  cy2: number;
  x1: number;
  y1: number;
  d: string;
}

interface SideLink {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  c1: string;
  c2: string;
}

function evalCubic(w: BezierWire, t: number): [number, number] {
  const mt = 1 - t;
  const mt2 = mt * mt;
  const t2 = t * t;
  const x =
    mt2 * mt * w.x0 +
    3 * mt2 * t * w.cx1 +
    3 * mt * t2 * w.cx2 +
    t2 * t * w.x1;
  const y =
    mt2 * mt * w.y0 +
    3 * mt2 * t * w.cy1 +
    3 * mt * t2 * w.cy2 +
    t2 * t * w.y1;
  return [x, y];
}

interface WireCanvasProps {
  stageRef: RefObject<HTMLDivElement | null>;
  spotlight: PillarKey | null;
  hovered: PillarKey | null;
  traceHop: QueryHop | null;
  paused: boolean;
  active: boolean;
}

/**
 * Dynamic Anchor-to-Anchor Bezier Wiring + GPU Canvas Particle Stream.
 * Replaces 32+ SMIL <animateMotion> nodes and SVG feGaussianBlur filters with
 * crisp vector strokes + a single requestAnimationFrame Canvas particle pass.
 */
export function WireCanvas({
  stageRef,
  spotlight,
  hovered,
  traceHop,
  paused,
  active,
}: WireCanvasProps) {
  const [wires, setWires] = useState<BezierWire[]>([]);
  const [sideLinks, setSideLinks] = useState<SideLink[]>([]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wiresRef = useRef<BezierWire[]>([]);
  const sideRef = useRef<SideLink[]>([]);
  const focusRef = useRef<{
    spotlight: PillarKey | null;
    hovered: PillarKey | null;
    traceHop: QueryHop | null;
  }>({
    spotlight,
    hovered,
    traceHop,
  });

  focusRef.current = { spotlight, hovered, traceHop };

  const recompute = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const pluginsEl = stage.querySelector<HTMLElement>('.plugins');
    const hubEl = stage.querySelector<HTMLElement>('#hub');
    const leftEl = stage.querySelector<HTMLElement>('.side.left');
    const rightEl = stage.querySelector<HTMLElement>('.side.right');
    if (!pluginsEl || !hubEl) return;

    const plugins = measureStageBox(pluginsEl, stage);
    const nextWires: BezierWire[] = [];

    for (const iq of PILLAR_ORDER) {
      const tileEl = stage.querySelector<HTMLElement>(`.tile[data-iq="${iq}"]`);
      const cardEl = stage.querySelector<HTMLElement>(`.card[data-iq="${iq}"]`);
      if (!tileEl || !cardEl) continue;

      const t = measureStageBox(tileEl, stage);
      const c = measureStageBox(cardEl, stage);
      const x1 = t.cx;
      const y1 = plugins.b;
      const x0 = c.cx;
      const y0 = c.y;
      const dy = y0 - y1;
      const cx1 = x0;
      const cy1 = y0 - dy * 0.62;
      const cx2 = x1;
      const cy2 = y1 + dy * 0.5;
      const d = `M${x0} ${y0} C${cx1} ${cy1} ${cx2} ${cy2} ${x1} ${y1}`;

      nextWires.push({
        iq,
        c1: PILLAR_META[iq].c1,
        c2: PILLAR_META[iq].c2,
        x0,
        y0,
        cx1,
        cy1,
        cx2,
        cy2,
        x1,
        y1,
        d,
      });
    }

    const nextSides: SideLink[] = [];
    const hub = measureStageBox(hubEl, stage);
    if (leftEl) {
      const lb = measureStageBox(leftEl, stage);
      nextSides.push({
        x0: lb.r + 14,
        y0: hub.cy,
        x1: hub.x - 14,
        y1: hub.cy,
        c1: '#8FB4FF',
        c2: '#C48CFF',
      });
    }
    if (rightEl) {
      const rb = measureStageBox(rightEl, stage);
      nextSides.push({
        x0: hub.r + 14,
        y0: hub.cy,
        x1: rb.x - 14,
        y1: hub.cy,
        c1: '#6FA8FF',
        c2: '#3EE0B5',
      });
    }

    wiresRef.current = nextWires;
    sideRef.current = nextSides;
    setWires(nextWires);
    setSideLinks(nextSides);
  }, [stageRef]);

  useEffect(() => {
    recompute();
    window.addEventListener('resize', recompute, { passive: true });
    document.fonts?.ready.then(recompute).catch(() => {});
    const raf = requestAnimationFrame(recompute);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', recompute);
    };
  }, [recompute]);

  // Canvas 60fps particle animation (zero SMIL!)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = STAGE_W;
    canvas.height = STAGE_H;

    if (paused || !active) {
      ctx.clearRect(0, 0, STAGE_W, STAGE_H);
      return;
    }

    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      if (!document.hidden) {
        const elapsed = (now - start) / 1000;
        ctx.clearRect(0, 0, STAGE_W, STAGE_H);
        const { spotlight: sp, hovered: hv, traceHop: hop } = focusRef.current;

        // 5 vertical IQ Bezier cables (card -> Your IQ)
        for (let wi = 0; wi < wiresRef.current.length; wi++) {
          const w = wiresRef.current[wi];
          const isTraceWire = hop?.pillar === w.iq;
          const isFocused = isTraceWire || sp === w.iq || hv === w.iq;
          const isDim =
            (hop !== null && !isTraceWire) || (hop === null && sp !== null && sp !== w.iq);
          const speed = isTraceWire ? 0.64 : isFocused ? 0.42 : 0.27;
          const count = isTraceWire ? 6 : isFocused ? 4 : 2;
          const baseAlpha = isDim ? 0.14 : isFocused ? 1 : 0.78;

          for (let pi = 0; pi < count; pi++) {
            const t = (elapsed * speed + pi / count + wi * 0.17) % 1;
            const fade = Math.sin(t * Math.PI);
            const [px, py] = evalCubic(w, t);
            const radius = isTraceWire ? 5.2 : isFocused ? 4.4 : 3.2;

            const grad = ctx.createRadialGradient(px, py, 0, px, py, radius * 3.8);
            grad.addColorStop(0, '#FFFFFF');
            grad.addColorStop(0.35, w.c1);
            grad.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.globalAlpha = fade * baseAlpha;
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(px, py, radius * 3.8, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath();
            ctx.arc(px, py, radius * 0.72, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Bidirectional side links (Copilot <-> Hub <-> Agent 365)
        for (let si = 0; si < sideRef.current.length; si++) {
          const s = sideRef.current[si];
          const isTraceSide =
            (si === 0 && hop?.side === 'left') || (si === 1 && hop?.side === 'right');
          const dim = isTraceSide ? 1 : hop !== null || sp !== null ? 0.2 : 0.82;
          const bursts = isTraceSide ? 3 : 1;
          const spd = isTraceSide ? 0.75 : 0.45;
          for (const dir of [1, -1] as const) {
            for (let b = 0; b < bursts; b++) {
              const raw =
                (elapsed * spd + b / bursts + si * 0.35 + (dir === -1 ? 0.5 : 0)) % 1;
              const t = dir === 1 ? raw : 1 - raw;
              const px = s.x0 + (s.x1 - s.x0) * t;
              const py = s.y0 + (dir === 1 ? -7 : 7);
              const fade = Math.sin(raw * Math.PI);
              const rad = isTraceSide ? 13 : 9;

              const grad = ctx.createRadialGradient(px, py, 0, px, py, rad);
              grad.addColorStop(0, '#FFFFFF');
              grad.addColorStop(0.45, dir === 1 ? s.c1 : s.c2);
              grad.addColorStop(1, 'rgba(0,0,0,0)');
              ctx.globalAlpha = fade * dim;
              ctx.fillStyle = grad;
              ctx.beginPath();
              ctx.arc(px, py, rad, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
        ctx.globalAlpha = 1;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paused, active]);

  return (
    <>
      <svg id="wires" viewBox={`0 0 ${STAGE_W} ${STAGE_H}`} aria-hidden="true">
        <defs id="wire-defs">
          {wires.map((w) => (
            <linearGradient
              key={w.iq}
              id={`wg-${w.iq}`}
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1={w.y0}
              x2="0"
              y2={w.y1}
            >
              <stop offset="0%" stopColor={w.c1} />
              <stop offset="100%" stopColor={w.c2} />
            </linearGradient>
          ))}
        </defs>
        <g id="wire-layer">
          {wires.map((w) => {
            const isTraceOn = traceHop?.pillar === w.iq;
            const isOn = isTraceOn || spotlight === w.iq || hovered === w.iq;
            const isDim =
              (traceHop !== null && !isTraceOn) ||
              (traceHop === null && spotlight !== null && spotlight !== w.iq);
            return (
              <g
                key={w.iq}
                className={`wire${isOn ? ' on' : ''}`}
                data-iq={w.iq}
                style={{ opacity: isDim ? 0.16 : isOn ? 1 : 0.85 }}
              >
                <path
                  className="wire-glow"
                  d={w.d}
                  stroke={`url(#wg-${w.iq})`}
                  strokeWidth={isTraceOn ? 16 : isOn ? 13 : 9}
                  strokeOpacity={isTraceOn ? 0.34 : isOn ? 0.24 : 0.13}
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  className="wire-main"
                  d={w.d}
                  stroke={`url(#wg-${w.iq})`}
                  strokeWidth={isTraceOn ? 3.8 : isOn ? 3.2 : 2.2}
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  className="wire-flow"
                  d={w.d}
                  stroke="#FFFFFF"
                  strokeOpacity={isTraceOn ? 0.9 : isOn ? 0.72 : 0.36}
                  strokeWidth={isTraceOn ? 2.5 : isOn ? 2.2 : 1.5}
                  fill="none"
                />
                <circle cx={w.x0} cy={w.y0} r={isOn ? 5.2 : 4} fill={w.c1} />
                <circle cx={w.x1} cy={w.y1} r={isOn ? 4.8 : 3.5} fill={w.c2} />
              </g>
            );
          })}
        </g>
        <g id="side-layer">
          {sideLinks.map((s, idx) => {
            const isTraceSide =
              (idx === 0 && traceHop?.side === 'left') ||
              (idx === 1 && traceHop?.side === 'right');
            const op = isTraceSide ? 1 : traceHop || spotlight ? 0.24 : 0.85;
            return (
              <g key={idx} opacity={op}>
                <line
                  x1={s.x0}
                  y1={s.y0 - 7}
                  x2={s.x1}
                  y2={s.y1 - 7}
                  stroke={s.c1}
                  strokeWidth={isTraceSide ? 2.6 : 1.6}
                  strokeOpacity={isTraceSide ? 0.95 : 0.5}
                />
                <path
                  d={`M${s.x1 - 7} ${s.y1 - 12} L${s.x1} ${s.y1 - 7} L${s.x1 - 7} ${s.y1 - 2}`}
                  fill="none"
                  stroke={s.c1}
                  strokeWidth={isTraceSide ? 2.4 : 1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <line
                  x1={s.x0}
                  y1={s.y0 + 7}
                  x2={s.x1}
                  y2={s.y1 + 7}
                  stroke={s.c2}
                  strokeWidth={isTraceSide ? 2.6 : 1.6}
                  strokeOpacity={isTraceSide ? 0.95 : 0.5}
                />
                <path
                  d={`M${s.x0 + 7} ${s.y0 + 2} L${s.x0} ${s.y0 + 7} L${s.x0 + 7} ${s.y0 + 12}`}
                  fill="none"
                  stroke={s.c2}
                  strokeWidth={isTraceSide ? 2.4 : 1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            );
          })}
        </g>
      </svg>
      <canvas ref={canvasRef} className="wire-particles-canvas" aria-hidden="true" />
    </>
  );
}
