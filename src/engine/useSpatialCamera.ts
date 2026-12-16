import { useRef, useState, useCallback, useEffect, type RefObject } from 'react';
import { type DetailKey, type SlideKey, type PillarKey, PILLAR_ORDER } from '../data/deckData';
import { STAGE_W, STAGE_H, measureStageBox, type StageBox } from './useStageScale';

export type CameraSpeed = 'fast' | 'cinematic';

interface SpringConfig {
  stiffness: number;
  damping: number;
  mass: number;
  leadMs: number;
  hopGapMs: number;
}

const SPRINGS: Record<CameraSpeed, SpringConfig> = {
  // Critically damped high-responsiveness spring (~460ms settle, zero overshoot)
  fast: {
    stiffness: 275,
    damping: 31,
    mass: 1,
    leadMs: 85,
    hopGapMs: 40,
  },
  // Deliberate keynote glide (~950ms settle, silky long tail)
  cinematic: {
    stiffness: 112,
    damping: 20.5,
    mass: 1.12,
    leadMs: 220,
    hopGapMs: 90,
  },
};

const ZMAX = 3.2;

interface Pose4 {
  tx: number;
  ty: number;
  s: number;
  op: number;
}

interface SpringPose4 extends Pose4 {
  vtx: number;
  vty: number;
  vs: number;
  vop: number;
}

function zoomScale(r: StageBox): number {
  return Math.min(ZMAX, Math.max(STAGE_W / Math.max(r.w, 1), STAGE_H / Math.max(r.h, 1)));
}

function cameraPose(r: StageBox): Pose4 {
  const s = zoomScale(r);
  return {
    tx: STAGE_W / 2 - r.cx * s,
    ty: STAGE_H / 2 - r.cy * s,
    s,
    op: 0,
  };
}

function thumbPose(r: StageBox): Pose4 {
  const s = zoomScale(r);
  return {
    tx: r.cx - STAGE_W / (2 * s),
    ty: r.cy - STAGE_H / (2 * s),
    s: 1 / s,
    op: 0,
  };
}

const IDENTITY_POSE: Pose4 = { tx: 0, ty: 0, s: 1, op: 1 };

function makeSpringPose(p: Pose4): SpringPose4 {
  return { ...p, vtx: 0, vty: 0, vs: 0, vop: 0 };
}

function stepAxis(
  x: number,
  v: number,
  target: number,
  stiffness: number,
  damping: number,
  mass: number,
  h: number,
): [number, number] {
  const accel = (-stiffness * (x - target) - damping * v) / mass;
  const nv = v + accel * h;
  const nx = x + nv * h;
  return [nx, nv];
}

function stepPose(pose: SpringPose4, target: Pose4, cfg: SpringConfig, dt: number): boolean {
  const clamped = Math.min(dt, 0.05);
  const substeps = Math.max(1, Math.ceil(clamped / (1 / 120)));
  const h = clamped / substeps;

  for (let i = 0; i < substeps; i++) {
    [pose.tx, pose.vtx] = stepAxis(pose.tx, pose.vtx, target.tx, cfg.stiffness, cfg.damping, cfg.mass, h);
    [pose.ty, pose.vty] = stepAxis(pose.ty, pose.vty, target.ty, cfg.stiffness, cfg.damping, cfg.mass, h);
    [pose.s, pose.vs] = stepAxis(pose.s, pose.vs, target.s, cfg.stiffness, cfg.damping, cfg.mass, h);
    // Opacity springs slightly snappier so cross-fades never muddy mid-flight
    [pose.op, pose.vop] = stepAxis(
      pose.op,
      pose.vop,
      target.op,
      cfg.stiffness * 1.35,
      cfg.damping * 1.18,
      cfg.mass,
      h,
    );
  }

  return (
    Math.abs(pose.tx - target.tx) < 0.45 &&
    Math.abs(pose.ty - target.ty) < 0.45 &&
    Math.abs(pose.s - target.s) < 0.002 &&
    Math.abs(pose.op - target.op) < 0.008 &&
    Math.abs(pose.vtx) < 6 &&
    Math.abs(pose.vty) < 6 &&
    Math.abs(pose.vs) < 0.02
  );
}

function applyPose(el: HTMLElement, p: Pose4) {
  const op = Math.max(0, Math.min(1, p.op));
  el.style.transform = `translate3d(${p.tx.toFixed(2)}px, ${p.ty.toFixed(2)}px, 0) scale(${p.s.toFixed(4)})`;
  el.style.opacity = op.toFixed(3);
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
 * Velocity-Preserving 2nd-Order Spring Semantic Zoom Camera.
 *
 * Integrates coupled 4D springs (tx, ty, scale, opacity) via requestAnimationFrame.
 * Mid-flight interruptions inherit the live overview pose & velocity so the camera
 * arcs naturally into the new target with zero jumps and zero ghost slides.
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
  const activeRafRef = useRef<number>(0);
  const activeTimersRef = useRef<number[]>([]);
  const speedRef = useRef<CameraSpeed>(speed);
  const reducedRef = useRef<boolean>(options.reducedMotion);
  // Persistent live overview pose carries momentum across mid-flight interrupts
  const ovPoseRef = useRef<SpringPose4>(makeSpringPose(IDENTITY_POSE));
  const inFlightRef = useRef<boolean>(false);

  speedRef.current = speed;
  reducedRef.current = options.reducedMotion;

  const cancelInFlight = useCallback(
    (preserveMomentum: boolean) => {
      if (activeRafRef.current) {
        cancelAnimationFrame(activeRafRef.current);
        activeRafRef.current = 0;
      }
      for (const id of activeTimersRef.current) window.clearTimeout(id);
      activeTimersRef.current = [];

      const stage = stageRef.current;
      if (!stage) return;

      if (!preserveMomentum) {
        ovPoseRef.current = makeSpringPose(IDENTITY_POSE);
        inFlightRef.current = false;
      }

      setAnimating([]);
      stage.querySelectorAll<HTMLElement>('.slide').forEach((s) => {
        const key = s.dataset.slide as SlideKey;
        s.classList.remove('is-anim', 'enter');
        s.classList.toggle('is-active', key === currentRef.current);
        if (!preserveMomentum || key !== 'overview') {
          s.style.transform = '';
          s.style.opacity = '';
        }
      });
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

  const runSpringPair = useCallback(
    (
      ovEl: HTMLElement,
      ovPose: SpringPose4,
      ovTarget: Pose4,
      detEl: HTMLElement,
      detPose: SpringPose4,
      detTarget: Pose4,
      cfg: SpringConfig,
      token: number,
      earlyExit?: (ov: SpringPose4, det: SpringPose4) => boolean,
    ): Promise<boolean> => {
      return new Promise((resolve) => {
        let last = performance.now();
        const start = last;

        const tick = (now: number) => {
          if (genRef.current !== token) {
            resolve(false);
            return;
          }
          const dt = Math.max(0.001, (now - last) / 1000);
          last = now;

          const ovDone = stepPose(ovPose, ovTarget, cfg, dt);
          const detDone = stepPose(detPose, detTarget, cfg, dt);
          applyPose(ovEl, ovPose);
          applyPose(detEl, detPose);

          const timedOut = now - start > 1800;
          if ((ovDone && detDone) || timedOut || (earlyExit && earlyExit(ovPose, detPose))) {
            activeRafRef.current = 0;
            resolve(true);
            return;
          }
          activeRafRef.current = requestAnimationFrame(tick);
        };

        applyPose(ovEl, ovPose);
        applyPose(detEl, detPose);
        activeRafRef.current = requestAnimationFrame(tick);
      });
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
      if (target === currentRef.current && !inFlightRef.current) return;

      const wasInFlight = inFlightRef.current;
      const token = ++genRef.current;
      cancelInFlight(wasInFlight && !instant && !reducedRef.current);

      const from = currentRef.current;
      const ov = stage.querySelector<HTMLElement>('.slide[data-slide="overview"]');
      if (!ov) return;

      const cfg = SPRINGS[speedRef.current];

      // Instant or reduced-motion jump
      if (instant || reducedRef.current) {
        ovPoseRef.current = makeSpringPose(IDENTITY_POSE);
        inFlightRef.current = false;
        currentRef.current = target;
        setCurrent(target);
        setAnimating([]);
        setIsZooming(false);
        setSpotlightState(null);
        setSlideActiveDom(target, !instant && !reducedRef.current, 0);
        options.onSlideCommit?.(target);
        return;
      }

      inFlightRef.current = true;
      setIsZooming(true);

      const zoomInTo = async (key: DetailKey, inheritOverview: boolean): Promise<boolean> => {
        const detail = stage.querySelector<HTMLElement>(`.slide[data-slide="${key}"]`);
        const anchor = findAnchorElement(stage, key);
        if (!detail || !anchor) {
          setSlideActiveDom(key, true, 0);
          return true;
        }
        const rect = measureStageBox(anchor, stage);
        const ovTarget = cameraPose(rect);
        const detStart = makeSpringPose(thumbPose(rect));
        const ovPose = inheritOverview ? ovPoseRef.current : makeSpringPose(IDENTITY_POSE);
        ovPoseRef.current = ovPose;

        setAnimating(['overview', key]);
        ov.classList.add('is-anim', 'is-active');
        detail.classList.add('is-anim', 'is-active');
        detail.classList.remove('enter');
        detail.style.setProperty('--zd', `${speedRef.current === 'fast' ? 0.14 : 0.34}s`);
        void detail.offsetWidth;
        detail.classList.add('enter');
        stage.dataset.slide = key;

        const ok = await runSpringPair(
          ov,
          ovPose,
          ovTarget,
          detail,
          detStart,
          IDENTITY_POSE,
          cfg,
          token,
        );
        if (!ok) return false;

        ov.classList.remove('is-anim', 'is-active');
        ov.style.transform = '';
        ov.style.opacity = '';
        detail.classList.remove('is-anim');
        detail.style.transform = '';
        detail.style.opacity = '';
        return true;
      };

      const zoomOutFrom = async (key: DetailKey, handoffToNext: boolean): Promise<boolean> => {
        const detail = stage.querySelector<HTMLElement>(`.slide[data-slide="${key}"]`);
        const anchor = findAnchorElement(stage, key);
        if (!detail || !anchor) {
          setSlideActiveDom('overview', false, 0);
          return true;
        }
        const rect = measureStageBox(anchor, stage);
        const ovPose = makeSpringPose(cameraPose(rect));
        ovPoseRef.current = ovPose;
        const detStart = makeSpringPose(IDENTITY_POSE);
        const detTarget = thumbPose(rect);

        setAnimating(['overview', key]);
        ov.classList.add('is-anim', 'is-active');
        detail.classList.add('is-anim', 'is-active');
        stage.dataset.slide = 'overview';

        // On detail->detail arcs, hand off while overview still carries pullback momentum!
        const ok = await runSpringPair(
          ov,
          ovPose,
          IDENTITY_POSE,
          detail,
          detStart,
          detTarget,
          { ...cfg, stiffness: cfg.stiffness * (handoffToNext ? 1.2 : 1.05) },
          token,
          handoffToNext ? (curOv, curDet) => curOv.s < 1.18 && curDet.op < 0.08 : undefined,
        );
        if (!ok) return false;

        detail.classList.remove('is-anim', 'is-active', 'enter');
        detail.style.transform = '';
        detail.style.opacity = '';
        if (!handoffToNext) {
          ov.classList.remove('is-anim');
          ov.style.transform = '';
          ov.style.opacity = '';
        }
        return true;
      };

      // Case 1: Overview -> Detail (inherits momentum if interrupting mid-flight!)
      if (from === 'overview' && target !== 'overview') {
        if (!wasInFlight && (PILLAR_ORDER as string[]).includes(target)) {
          setSpotlightState(target as PillarKey);
          const cont = await sleep(cfg.leadMs, token);
          if (!cont) return;
        }
        const ok = await zoomInTo(target, wasInFlight);
        if (!ok) return;
        setSpotlightState(null);
      }
      // Case 2: Detail -> Overview
      else if (from !== 'overview' && target === 'overview') {
        const ok = await zoomOutFrom(from, false);
        if (!ok) return;
        setSpotlightState(null);
      }
      // Case 3: Detail A -> Detail B (momentum-carrying arc through Overview!)
      else if (from !== 'overview' && target !== 'overview') {
        const okOut = await zoomOutFrom(from, true);
        if (!okOut) return;
        currentRef.current = 'overview';
        setCurrent('overview');
        if ((PILLAR_ORDER as string[]).includes(target)) {
          setSpotlightState(target as PillarKey);
        }
        const cont = await sleep(cfg.hopGapMs, token);
        if (!cont) return;
        const okIn = await zoomInTo(target, true);
        if (!okIn) return;
        setSpotlightState(null);
      }

      if (genRef.current !== token) return;
      ovPoseRef.current = makeSpringPose(IDENTITY_POSE);
      inFlightRef.current = false;
      currentRef.current = target;
      setAnimating([]);
      setCurrent(target);
      setIsZooming(false);

      // Enforce strict single-active-slide DOM invariant after every settled spring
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
    [cancelInFlight, options, runSpringPair, setSlideActiveDom, sleep, stageRef],
  );

  // Ensure initial DOM active state is synced on mount
  useEffect(() => {
    setSlideActiveDom(options.initialSlide, false, 0);
    return () => cancelInFlight(false);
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
