import { useEffect, useState, useCallback, type RefObject } from 'react';

export const STAGE_W = 1920;
export const STAGE_H = 1080;

export interface StageBox {
  x: number;
  y: number;
  w: number;
  h: number;
  cx: number;
  cy: number;
  r: number;
  b: number;
}

/**
 * Measures an element's layout box in 1920x1080 stage coordinates using offsetParent
 * traversal so active CSS transforms / camera zooms never skew anchor measurements.
 */
export function measureStageBox(el: HTMLElement, stage: HTMLElement): StageBox {
  let x = 0;
  let y = 0;
  let cur: HTMLElement | null = el;
  while (cur && cur !== stage) {
    x += cur.offsetLeft;
    y += cur.offsetTop;
    cur = cur.offsetParent as HTMLElement | null;
  }
  const w = el.offsetWidth;
  const h = el.offsetHeight;
  return { x, y, w, h, cx: x + w / 2, cy: y + h / 2, r: x + w, b: y + h };
}

/**
 * Maintains uniform letterbox scaling of the 1920x1080 logical stage to fit any viewport.
 */
export function useStageScale(stageRef: RefObject<HTMLDivElement | null>): number {
  const compute = useCallback(
    () => Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H),
    [],
  );

  const [scale, setScale] = useState<number>(compute);

  useEffect(() => {
    const update = () => {
      const next = compute();
      setScale(next);
      if (stageRef.current) {
        stageRef.current.style.setProperty('--s', String(next));
      }
    };
    update();
    window.addEventListener('resize', update, { passive: true });
    return () => window.removeEventListener('resize', update);
  }, [compute, stageRef]);

  return scale;
}
