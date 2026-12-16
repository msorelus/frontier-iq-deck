import { useRef, useState, useCallback, useEffect, type RefObject } from 'react';
import { type DetailKey, type SlideKey, type PillarKey, PILLAR_ORDER } from '../data/deckData';
import { STAGE_W, STAGE_H, measureStageBox, type StageBox } from './useStageScale';

export type CameraSpeed = 'fast' | 'cinematic';

interface CameraTimings {
  lead: number;
  zoomIn: number;
  zoomOut: number;
  hopGap: number;
  hopIn: number;
}

const TIMINGS: Record<CameraSpeed, CameraTimings> = {
  // Snappy, zero-drag default (~3.5x faster than original 2.22s / 3.16s!)
  fast: {
    lead: 110,
    zoomIn: 520,
    zoomOut: 400,
    hopGap: 70,
    hopIn: 480,
  },
  // Deliberate keynote cadence for dramatic live storytelling
  cinematic: {
    lead: 320,
    zoomIn: 1150,
    zoomOut: 820,
    hopGap: 140,
    hopIn: 1050,
  },
};

const EASE_IN = 'cubic-bezier(0.22, 1, 0.36, 1)';
const EASE_OUT = 'cubic-bezier(0.4, 0, 0.2, 1)';
const ZMAX = 3.2;

function zoomScale(r: StageBox): number {
  return Math.min(ZMAX, Math.max(STAGE_W / Math.max(r.w, 1), STAGE_H / Math.max(r.h, 1)));
}

function cameraTransform(r: StageBox): string {
  const s = zoomScale(r);
  const tx = STAGE_W / 2 - r.cx * s;
  const ty = STAGE_H / 2 - r.cy * s;
  return `translate3d(${tx}px, ${ty}px, 0) scale(${s})`;
}

function thumbTransform(r: StageBox): string {
  const s = zoomScale(r);
  const tx = r.cx - STAGE_W / (2 * s);
  const ty = r.cy - STAGE_H / (2 * s);
  return `translate3d(${tx}px, ${ty}px, 0) scale(${1 / s})`;
}

function findAnchorElement(stage: HTMLElement, key: DetailKey): HTMLElement | null {
  if ((PILLAR_ORDER as string[]).includes(key)) {
    return stage.querySelector<HTMLElement>(`.card[data-iq="${key}"]`);
  }
  return stage.querySelector<HTMLElement>(`.overview [data-go="${key}"]`);
}

export interface SpatialCameraState {
  current: SlideKey;
  animating: SlideKey[];
  spotlight: PillarKey | null;
  isZooming: boolean;
  speed: CameraSpeed;
  setSpeed: (s: CameraSpeed) => void;
  setSpotlight: (k: PillarKey | null) => void;
  toggleSpotlight: (k: PillarKey) => void;
  go: (target: SlideKey, instant?: boolean) => Promise<void>;
}

/**
 * Interruptible FLIP Inverse-Transform Semantic Zoom Camera.
 *
 * Uses declarative React visibility (`current` + `animating`) paired with a
 * monotonic generation token so mid-flight interruptions can never leave ghost slides.
 */
export function useSpatialCamera(
  stageRef: RefObject<HTMLDivElement | null>,
  options: {
    initialSlide: SlideKey;
    initialSpotlight: PillarKey | null;
    reducedMotion: boolean;
    onSlideCommit?: (slide: SlideKey) => void;
  },
): SpatialCameraState {
  const [current, setCurrent] = useState<SlideKey>(options.initialSlide);
  const [animating, setAnimating] = useState<SlideKey[]>([]);
  const [spotlight, setSpotlightState] = useState<PillarKey | null>(options.initialSpotlight);
  const [isZooming, setIsZooming] = useState(false);
  const [speed, setSpeed] = useState<CameraSpeed>('fast');

  const currentRef = useRef<SlideKey>(options.initialSlide);
  const genRef = useRef(0);
  const activeAnimsRef = useRef<Animation[]>([]);
  const activeTimersRef = useRef<number[]>([]);
  const speedRef = useRef<CameraSpeed>(speed);
  const reducedRef = useRef<boolean>(options.reducedMotion);

  speedRef.current = speed;
  reducedRef.current = options.reducedMotion;

  const cancelInFlight = useCallback(() => {
    for (const id of activeTimersRef.current) window.clearTimeout(id);
    activeTimersRef.current = [];
    for (const anim of activeAnimsRef.current) {
      try {
        anim.cancel();
      } catch {
        // ignore cancelled animation errors
      }
    }
    activeAnimsRef.current = [];

    const stage = stageRef.current;
    if (!stage) return;
    setAnimating([]);
    stage.querySelectorAll<HTMLElement>('.slide').forEach((s) => {
      const key = s.dataset.slide as SlideKey;
      s.classList.remove('is-anim', 'enter');
      s.classList.toggle('is-active', key === currentRef.current);
      s.style.transform = '';
      s.style.opacity = '';
    });
  }, [stageRef]);

  const sleep = useCallback((ms: number, token: number): Promise<boolean> => {
    if (ms <= 0) return Promise.resolve(genRef.current === token);
    return new Promise((resolve) => {
      const id = window.setTimeout(() => {
        activeTimersRef.current = activeTimersRef.current.filter((t) => t !== id);
        resolve(genRef.current === token);
      }, ms);
      activeTimersRef.current.push(id);
    });
  }, []);

  const runPair = useCallback(
    async (a: Animation, b: Animation, token: number): Promise<boolean> => {
      activeAnimsRef.current.push(a, b);
      try {
        await Promise.all([a.finished, b.finished]);
      } catch {
        // Animation was cancelled by a newer navigation
        return false;
      } finally {
        activeAnimsRef.current = activeAnimsRef.current.filter((x) => x !== a && x !== b);
      }
      return genRef.current === token;
    },
    [],
  );

  const setSpotlight = useCallback((k: PillarKey | null) => {
    setSpotlightState(k);
  }, []);

  const toggleSpotlight = useCallback((k: PillarKey) => {
    setSpotlightState((prev) => (prev === k ? null : k));
  }, []);

  const setSlideActiveDom = useCallback(
    (slide: SlideKey, animateEnter: boolean, revealDelaySec: number) => {
      const stage = stageRef.current;
      if (!stage) return;
      stage.dataset.slide = slide;
      stage.querySelectorAll<HTMLElement>('.slide').forEach((el) => {
        const key = el.dataset.slide as SlideKey;
        const active = key === slide;
        el.classList.toggle('is-active', active);
        el.classList.remove('is-anim');
        el.style.transform = '';
        el.style.opacity = '';
        if (key !== 'overview') {
          el.classList.remove('enter');
          if (active && animateEnter) {
            el.style.setProperty('--zd', `${revealDelaySec}s`);
            // Trigger reflow only on the single entering slide so stagger reveals cleanly
            void el.offsetWidth;
            el.classList.add('enter');
          }
        }
      });
    },
    [stageRef],
  );

  const go = useCallback(
    async (target: SlideKey, instant = false): Promise<void> => {
      const stage = stageRef.current;
      if (!stage) return;
      if (target === currentRef.current && !isZooming) return;

      // Interrupt any active transition cleanly!
      const token = ++genRef.current;
      cancelInFlight();

      const from = currentRef.current;
      const ov = stage.querySelector<HTMLElement>('.slide[data-slide="overview"]');
      if (!ov) return;

      const t = TIMINGS[speedRef.current];

      // Instant or reduced-motion jump
      if (instant || reducedRef.current) {
        currentRef.current = target;
        setCurrent(target);
        setIsZooming(false);
        setSpotlightState(null);
        setSlideActiveDom(target, !instant && !reducedRef.current, 0);
        options.onSlideCommit?.(target);
        return;
      }

      setIsZooming(true);

      const zoomInTo = async (key: DetailKey, dur: number): Promise<boolean> => {
        const detail = stage.querySelector<HTMLElement>(`.slide[data-slide="${key}"]`);
        const anchor = findAnchorElement(stage, key);
        if (!detail || !anchor) {
          setSlideActiveDom(key, true, 0);
          return true;
        }
        const rect = measureStageBox(anchor, stage);
        const cam = cameraTransform(rect);
        const th = thumbTransform(rect);

        setAnimating(['overview', key]);
        ov.classList.add('is-anim', 'is-active');
        detail.classList.add('is-anim', 'is-active');
        detail.classList.remove('enter');
        detail.style.setProperty('--zd', `${(dur * 0.55) / 1000}s`);
        void detail.offsetWidth;
        detail.classList.add('enter');
        stage.dataset.slide = key;

        const aOv = ov.animate(
          [
            { transform: 'translate3d(0,0,0) scale(1)', opacity: 1 },
            { transform: cam, opacity: 0 },
          ],
          { duration: dur, easing: EASE_IN, fill: 'forwards' },
        );
        const aDet = detail.animate(
          [
            { transform: th, opacity: 0, offset: 0 },
            { opacity: 1, offset: 0.35 },
            { transform: 'translate3d(0,0,0) scale(1)', opacity: 1, offset: 1 },
          ],
          { duration: dur, easing: EASE_IN, fill: 'forwards' },
        );

        const ok = await runPair(aOv, aDet, token);
        if (!ok) return false;

        aOv.cancel();
        aDet.cancel();
        ov.classList.remove('is-anim', 'is-active');
        detail.classList.remove('is-anim');
        detail.style.transform = '';
        detail.style.opacity = '';
        return true;
      };

      const zoomOutFrom = async (key: DetailKey, dur: number): Promise<boolean> => {
        const detail = stage.querySelector<HTMLElement>(`.slide[data-slide="${key}"]`);
        const anchor = findAnchorElement(stage, key);
        if (!detail || !anchor) {
          setSlideActiveDom('overview', false, 0);
          return true;
        }
        const rect = measureStageBox(anchor, stage);
        const cam = cameraTransform(rect);
        const th = thumbTransform(rect);

        setAnimating(['overview', key]);
        ov.classList.add('is-anim', 'is-active');
        detail.classList.add('is-anim', 'is-active');
        stage.dataset.slide = 'overview';

        const aOv = ov.animate(
          [
            { transform: cam, opacity: 0 },
            { transform: 'translate3d(0,0,0) scale(1)', opacity: 1 },
          ],
          { duration: dur, easing: EASE_OUT, fill: 'forwards' },
        );
        const aDet = detail.animate(
          [
            { transform: 'translate3d(0,0,0) scale(1)', opacity: 1, offset: 0 },
            { opacity: 0, offset: 0.65 },
            { transform: th, opacity: 0, offset: 1 },
          ],
          { duration: dur, easing: EASE_OUT, fill: 'forwards' },
        );

        const ok = await runPair(aOv, aDet, token);
        if (!ok) return false;

        aOv.cancel();
        aDet.cancel();
        detail.classList.remove('is-anim', 'is-active', 'enter');
        ov.classList.remove('is-anim');
        ov.style.transform = '';
        ov.style.opacity = '';
        return true;
      };

      // Case 1: Overview -> Detail
      if (from === 'overview' && target !== 'overview') {
        if ((PILLAR_ORDER as string[]).includes(target)) {
          setSpotlightState(target as PillarKey);
          const cont = await sleep(t.lead, token);
          if (!cont) return;
        }
        const ok = await zoomInTo(target, t.zoomIn);
        if (!ok) return;
        setSpotlightState(null);
      }
      // Case 2: Detail -> Overview
      else if (from !== 'overview' && target === 'overview') {
        const ok = await zoomOutFrom(from, t.zoomOut);
        if (!ok) return;
        setSpotlightState(null);
      }
      // Case 3: Detail A -> Detail B (brief spatial pullback -> spotlight B -> dive in, ~950ms total & fully interruptible!)
      else if (from !== 'overview' && target !== 'overview') {
        const okOut = await zoomOutFrom(from, Math.round(t.zoomOut * 0.85));
        if (!okOut) return;
        currentRef.current = 'overview';
        setCurrent('overview');
        if ((PILLAR_ORDER as string[]).includes(target)) {
          setSpotlightState(target as PillarKey);
        }
        const cont = await sleep(t.hopGap, token);
        if (!cont) return;
        const okIn = await zoomInTo(target, t.hopIn);
        if (!okIn) return;
        setSpotlightState(null);
      }

      if (genRef.current !== token) return;
      currentRef.current = target;
      setAnimating([]);
      setCurrent(target);
      setIsZooming(false);
      // Enforce strict single-active-slide DOM invariant after every settled transition
      stage.dataset.slide = target;
      stage.querySelectorAll<HTMLElement>('.slide').forEach((el) => {
        const isTarget = el.dataset.slide === target;
        el.classList.toggle('is-active', isTarget);
        el.classList.remove('is-anim');
        el.style.transform = '';
        el.style.opacity = '';
      });
      options.onSlideCommit?.(target);
    },
    [cancelInFlight, isZooming, options, runPair, setSlideActiveDom, sleep, stageRef],
  );

  // Ensure initial DOM active state is synced on mount
  useEffect(() => {
    setSlideActiveDom(options.initialSlide, false, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    current,
    animating,
    spotlight,
    isZooming,
    speed,
    setSpeed,
    setSpotlight,
    toggleSpotlight,
    go,
  };
}
