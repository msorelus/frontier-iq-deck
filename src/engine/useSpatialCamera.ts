import { useRef, useState, useCallback, useEffect, type RefObject } from 'react';
import {
  type DetailKey,
  type SlideKey,
  type PillarKey,
  PILLAR_ORDER,
  SLIDE_ORDER,
} from '../data/deckData';
import { STAGE_W, STAGE_H, measureStageBox, type StageBox } from './useStageScale';

export type CameraSpeed = 'smooth' | 'cinematic';

interface CameraPace {
  leadMs: number;
  zoomInMs: number;
  zoomOutMs: number;
  hopOutMs: number;
  hopPauseMs: number;
  hopInMs: number;
}

const PACE: Record<CameraSpeed, CameraPace> = {
  // Calm, deliberate, zero-jank default pacing (~1.5s for detail -> overview breath -> detail)
  smooth: {
    leadMs: 120,
    zoomInMs: 680,
    zoomOutMs: 580,
    hopOutMs: 560,
    hopPauseMs: 260,
    hopInMs: 680,
  },
  // Ultra-deliberate keynote glide (~2.2s for detail -> detail)
  cinematic: {
    leadMs: 220,
    zoomInMs: 1020,
    zoomOutMs: 860,
    hopOutMs: 820,
    hopPauseMs: 380,
    hopInMs: 980,
  },
};

const EASE_IN = 'cubic-bezier(0.22, 1, 0.36, 1)';
const EASE_OUT = 'cubic-bezier(0.32, 0.72, 0, 1)';
const ZMAX = 3.2;
const DETAIL_KEYS = SLIDE_ORDER.filter((k): k is DetailKey => k !== 'overview');

function zoomScale(r: StageBox): number {
  return Math.min(ZMAX, Math.max(STAGE_W / Math.max(r.w, 1), STAGE_H / Math.max(r.h, 1)));
}

function cameraTransform(r: StageBox): string {
  const s = zoomScale(r);
  const tx = STAGE_W / 2 - r.cx * s;
  const ty = STAGE_H / 2 - r.cy * s;
  return `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${s.toFixed(4)})`;
}

function thumbTransform(r: StageBox): string {
  const s = zoomScale(r);
  const tx = r.cx - STAGE_W / (2 * s);
  const ty = r.cy - STAGE_H / (2 * s);
  return `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${(1 / s).toFixed(4)})`;
}

const IDENTITY_TRANSFORM = 'translate3d(0px, 0px, 0) scale(1)';

function findAnchorElement(stage: HTMLElement, key: DetailKey): HTMLElement | null {
  if ((PILLAR_ORDER as string[]).includes(key)) {
    return stage.querySelector<HTMLElement>(`.card[data-iq="${key}"]`);
  }
  return stage.querySelector<HTMLElement>(`.overview [data-go="${key}"]`);
}

function snapshotLiveStyle(el: HTMLElement): { transform: string; opacity: number } {
  const cs = window.getComputedStyle(el);
  const t = cs.transform && cs.transform !== 'none' ? cs.transform : IDENTITY_TRANSFORM;
  const op = Number.parseFloat(cs.opacity);
  return { transform: t, opacity: Number.isFinite(op) ? op : 1 };
}

export interface SpatialCameraState {
  current: SlideKey;
  navTarget: SlideKey;
  animating: SlideKey[];
  spotlight: PillarKey | null;
  isZooming: boolean;
  isHopping: boolean;
  speed: CameraSpeed;
  setSpeed: (s: CameraSpeed) => void;
  setSpotlight: (k: PillarKey | null) => void;
  toggleSpotlight: (k: PillarKey) => void;
  go: (target: SlideKey, instant?: boolean) => Promise<void>;
}

/**
 * GPU-Composited Paced Semantic Zoom Camera.
 *
 * Key invariants that eliminate minimap / detail->detail jank:
 * 1. Pre-caches all 9 unscaled Overview anchor boxes at identity — zero layout reads
 *    while `.overview` is transformed.
 * 2. Runs transforms purely on the GPU compositor thread via Web Animations API
 *    (immune to main-thread React/GC pauses, native 60/120Hz smoothness).
 * 3. For `Detail A -> Detail B`, executes a calm 3-beat flight:
 *    silky pullback -> brief legible Overview breath with Target B highlighted -> silky dive-in,
 *    with zero mid-flight React re-renders and steady minimap chrome.
 * 4. Mid-flight interrupts snapshot the live compositor transform so the camera continues
 *    smoothly from its exact pixel position with zero snaps or ghost slides.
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
  const [navTarget, setNavTarget] = useState<SlideKey>(options.initialSlide);
  const [animating, setAnimating] = useState<SlideKey[]>([]);
  const [spotlight, setSpotlightState] = useState<PillarKey | null>(options.initialSpotlight);
  const [isZooming, setIsZooming] = useState(false);
  const [isHopping, setIsHopping] = useState(false);
  const [speed, setSpeed] = useState<CameraSpeed>('smooth');

  const currentRef = useRef<SlideKey>(options.initialSlide);
  const genRef = useRef(0);
  const activeAnimsRef = useRef<Animation[]>([]);
  const activeTimersRef = useRef<number[]>([]);
  const speedRef = useRef<CameraSpeed>(speed);
  const reducedRef = useRef<boolean>(options.reducedMotion);
  const inFlightRef = useRef<boolean>(false);
  const anchorCacheRef = useRef<Map<DetailKey, StageBox>>(new Map());

  speedRef.current = speed;
  reducedRef.current = options.reducedMotion;

  const rebuildAnchorCache = useCallback(() => {
    const stage = stageRef.current;
    if (!stage || inFlightRef.current) return;
    const ov = stage.querySelector<HTMLElement>('.slide[data-slide="overview"]');
    if (!ov) return;
    // Measure strictly while Overview has no transform
    const prevTransform = ov.style.transform;
    ov.style.transform = '';
    const map = new Map<DetailKey, StageBox>();
    for (const key of DETAIL_KEYS) {
      const anchor = findAnchorElement(stage, key);
      if (anchor) {
        map.set(key, measureStageBox(anchor, stage));
      }
    }
    ov.style.transform = prevTransform;
    anchorCacheRef.current = map;
  }, [stageRef]);

  const getAnchorBox = useCallback(
    (stage: HTMLElement, key: DetailKey): StageBox | null => {
      const cached = anchorCacheRef.current.get(key);
      if (cached) return cached;
      const anchor = findAnchorElement(stage, key);
      if (!anchor) return null;
      const box = measureStageBox(anchor, stage);
      anchorCacheRef.current.set(key, box);
      return box;
    },
    [],
  );

  const cancelInFlight = useCallback(
    (preserveOverviewPose: boolean): { transform: string; opacity: number } | null => {
      for (const id of activeTimersRef.current) window.clearTimeout(id);
      activeTimersRef.current = [];

      const stage = stageRef.current;
      const ov = stage?.querySelector<HTMLElement>('.slide[data-slide="overview"]') ?? null;
      const liveOv = preserveOverviewPose && ov ? snapshotLiveStyle(ov) : null;

      for (const anim of activeAnimsRef.current) {
        try {
          anim.cancel();
        } catch {
          // ignore
        }
      }
      activeAnimsRef.current = [];

      if (stage) {
        stage.querySelectorAll<HTMLElement>('.slide').forEach((s) => {
          const key = s.dataset.slide as SlideKey;
          s.classList.remove('is-anim', 'enter');
          s.classList.toggle('is-active', key === currentRef.current);
          s.style.transform = '';
          s.style.opacity = '';
        });
      }
      if (liveOv && ov) {
        ov.style.transform = liveOv.transform;
        ov.style.opacity = String(liveOv.opacity);
      }
      return liveOv;
    },
    [stageRef],
  );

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
    (slide: SlideKey) => {
      const stage = stageRef.current;
      if (!stage) return;
      stage.dataset.slide = slide;
      stage.querySelectorAll<HTMLElement>('.slide').forEach((el) => {
        const key = el.dataset.slide as SlideKey;
        const active = key === slide;
        el.classList.toggle('is-active', active);
        el.classList.remove('is-anim', 'enter');
        el.style.transform = '';
        el.style.opacity = '';
      });
    },
    [stageRef],
  );

  const go = useCallback(
    async (target: SlideKey, instant = false): Promise<void> => {
      const stage = stageRef.current;
      if (!stage) return;
      if (target === currentRef.current && !inFlightRef.current) return;

      const wasInFlight = inFlightRef.current;
      const token = ++genRef.current;
      const liveOv = cancelInFlight(wasInFlight && !instant && !reducedRef.current);

      const from = currentRef.current;
      const ov = stage.querySelector<HTMLElement>('.slide[data-slide="overview"]');
      if (!ov) return;

      setNavTarget(target);
      const p = PACE[speedRef.current];

      // Instant or reduced-motion jump
      if (instant || reducedRef.current) {
        inFlightRef.current = false;
        currentRef.current = target;
        setCurrent(target);
        setAnimating([]);
        setIsZooming(false);
        setIsHopping(false);
        setSpotlightState(null);
        setSlideActiveDom(target);
        options.onSlideCommit?.(target);
        return;
      }

      const hoppingBetweenDetails = from !== 'overview' && target !== 'overview';
      inFlightRef.current = true;
      setIsZooming(true);
      setIsHopping(hoppingBetweenDetails);

      const zoomInTo = async (
        key: DetailKey,
        dur: number,
        startOv: { transform: string; opacity: number },
      ): Promise<boolean> => {
        const detail = stage.querySelector<HTMLElement>(`.slide[data-slide="${key}"]`);
        const rect = getAnchorBox(stage, key);
        if (!detail || !rect) {
          setSlideActiveDom(key);
          return true;
        }
        const cam = cameraTransform(rect);
        const th = thumbTransform(rect);

        setAnimating(['overview', key]);
        ov.classList.add('is-anim', 'is-active');
        detail.classList.add('is-anim', 'is-active');
        detail.classList.remove('enter');
        ov.style.transform = '';
        ov.style.opacity = '';
        stage.dataset.slide = key;

        const aOv = ov.animate(
          [
            { transform: startOv.transform, opacity: startOv.opacity },
            { opacity: Math.min(startOv.opacity, 0.35), offset: 0.62 },
            { transform: cam, opacity: 0 },
          ],
          { duration: dur, easing: EASE_IN, fill: 'forwards' },
        );
        const aDet = detail.animate(
          [
            { transform: th, opacity: 0, offset: 0 },
            { opacity: 0.15, offset: 0.14 },
            { opacity: 1, offset: 0.56 },
            { transform: IDENTITY_TRANSFORM, opacity: 1, offset: 1 },
          ],
          { duration: dur, easing: EASE_IN, fill: 'forwards' },
        );

        const ok = await runPair(aOv, aDet, token);
        if (!ok) return false;

        aOv.cancel();
        aDet.cancel();
        ov.classList.remove('is-anim', 'is-active');
        ov.style.transform = '';
        ov.style.opacity = '';
        detail.classList.remove('is-anim');
        detail.style.transform = '';
        detail.style.opacity = '';
        return true;
      };

      const zoomOutFrom = async (
        key: DetailKey,
        dur: number,
        keepDeckUiVisible: boolean,
        startOv?: { transform: string; opacity: number } | null,
      ): Promise<boolean> => {
        const detail = stage.querySelector<HTMLElement>(`.slide[data-slide="${key}"]`);
        const rect = getAnchorBox(stage, key);
        if (!detail || !rect) {
          setSlideActiveDom('overview');
          return true;
        }
        const cam = cameraTransform(rect);
        const th = thumbTransform(rect);
        const fromOv = startOv ?? { transform: cam, opacity: 0 };

        setAnimating(['overview', key]);
        ov.classList.add('is-anim', 'is-active');
        detail.classList.add('is-anim', 'is-active');
        ov.style.transform = '';
        ov.style.opacity = '';
        if (!keepDeckUiVisible) {
          stage.dataset.slide = 'overview';
        }

        const aOv = ov.animate(
          [
            { transform: fromOv.transform, opacity: fromOv.opacity },
            { opacity: Math.max(fromOv.opacity, 0.85), offset: 0.58 },
            { transform: IDENTITY_TRANSFORM, opacity: 1 },
          ],
          { duration: dur, easing: EASE_OUT, fill: 'forwards' },
        );
        const aDet = detail.animate(
          [
            { transform: IDENTITY_TRANSFORM, opacity: startOv ? 0.45 : 1, offset: 0 },
            { opacity: 0, offset: 0.55 },
            { transform: th, opacity: 0, offset: 1 },
          ],
          { duration: dur, easing: EASE_OUT, fill: 'forwards' },
        );

        const ok = await runPair(aOv, aDet, token);
        if (!ok) return false;

        aOv.cancel();
        aDet.cancel();
        detail.classList.remove('is-anim', 'is-active', 'enter');
        detail.style.transform = '';
        detail.style.opacity = '';
        ov.classList.remove('is-anim');
        ov.style.transform = '';
        ov.style.opacity = '';
        return true;
      };

      // Case 1: Overview -> Detail
      if (from === 'overview' && target !== 'overview') {
        if (!wasInFlight && (PILLAR_ORDER as string[]).includes(target)) {
          setSpotlightState(target as PillarKey);
          const cont = await sleep(p.leadMs, token);
          if (!cont) return;
        }
        const ok = await zoomInTo(
          target,
          p.zoomInMs,
          liveOv ?? { transform: IDENTITY_TRANSFORM, opacity: 1 },
        );
        if (!ok) return;
        setSpotlightState(null);
      }
      // Case 2: Detail -> Overview
      else if (from !== 'overview' && target === 'overview') {
        const ok = await zoomOutFrom(from, p.zoomOutMs, false, liveOv);
        if (!ok) return;
        setSpotlightState(null);
      }
      // Case 3: Detail A -> Detail B (deliberate, calm 3-beat flight: pullback -> Overview breath -> dive-in)
      else if (from !== 'overview' && target !== 'overview') {
        const okOut = await zoomOutFrom(from, p.hopOutMs, true, liveOv);
        if (!okOut) return;

        // Advance ref (without triggering a settled slide switch) and keep Overview active through Beat 2 breath
        currentRef.current = 'overview';
        setAnimating(['overview']);

        // Beat 2: Calmly rest at Overview (1.0x) while highlighting Target B so the eye tracks smoothly
        if ((PILLAR_ORDER as string[]).includes(target)) {
          setSpotlightState(target as PillarKey);
        } else {
          setSpotlightState(null);
        }
        const cont = await sleep(p.hopPauseMs, token);
        if (!cont) return;

        // Beat 3: Smoothly dive into Target B from exact identity Overview
        const okIn = await zoomInTo(target, p.hopInMs, {
          transform: IDENTITY_TRANSFORM,
          opacity: 1,
        });
        if (!okIn) return;
        setSpotlightState(null);
      }

      if (genRef.current !== token) return;
      inFlightRef.current = false;
      currentRef.current = target;
      setAnimating([]);
      setCurrent(target);
      setNavTarget(target);
      setIsZooming(false);
      setIsHopping(false);

      // Enforce strict single-active-slide DOM invariant after every settled transition
      stage.dataset.slide = target;
      stage.querySelectorAll<HTMLElement>('.slide').forEach((el) => {
        const isTarget = el.dataset.slide === target;
        el.classList.toggle('is-active', isTarget);
        el.classList.remove('is-anim', 'enter');
        el.style.transform = '';
        el.style.opacity = '';
      });
      options.onSlideCommit?.(target);
    },
    [cancelInFlight, getAnchorBox, options, runPair, setSlideActiveDom, sleep, stageRef],
  );

  // Sync initial active slide & pre-cache unscaled Overview anchor boxes
  useEffect(() => {
    setSlideActiveDom(options.initialSlide);
    const raf = requestAnimationFrame(rebuildAnchorCache);
    document.fonts?.ready.then(rebuildAnchorCache).catch(() => {});
    window.addEventListener('resize', rebuildAnchorCache, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', rebuildAnchorCache);
      cancelInFlight(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    current,
    navTarget,
    animating,
    spotlight,
    isZooming,
    isHopping,
    speed,
    setSpeed,
    setSpotlight,
    toggleSpotlight,
    go,
  };
}
