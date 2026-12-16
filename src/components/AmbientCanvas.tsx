import { useEffect, useRef } from 'react';
import { STAGE_W, STAGE_H } from '../engine/useStageScale';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  color: string;
}

const PALETTE = ['#B07CFF', '#2FD6A0', '#7C8CFF', '#3CC4F5', '#F27BB5', '#FFFFFF'];

export function AmbientCanvas({ paused }: { paused: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = STAGE_W;
    canvas.height = STAGE_H;

    // Deterministic seeded particles so screenshots & initial frames feel curated
    let seed = 4219;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const particles: Particle[] = Array.from({ length: 42 }, () => ({
      x: rand() * STAGE_W,
      y: rand() * STAGE_H,
      vx: (rand() - 0.5) * 0.22,
      vy: (rand() - 0.5) * 0.18 - 0.04,
      r: 0.9 + rand() * 1.9,
      alpha: 0.12 + rand() * 0.34,
      color: PALETTE[Math.floor(rand() * PALETTE.length)],
    }));

    const drawStatic = () => {
      ctx.clearRect(0, 0, STAGE_W, STAGE_H);
      for (const p of particles) {
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    if (paused) {
      drawStatic();
      return;
    }

    let raf = 0;
    const tick = () => {
      if (!document.hidden) {
        ctx.clearRect(0, 0, STAGE_W, STAGE_H);
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -10) p.x = STAGE_W + 10;
          if (p.x > STAGE_W + 10) p.x = -10;
          if (p.y < -10) p.y = STAGE_H + 10;
          if (p.y > STAGE_H + 10) p.y = -10;

          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paused]);

  return <canvas ref={canvasRef} className="ambient-canvas" aria-hidden="true" />;
}
