import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  DETAIL_SLIDES,
  PILLAR_ORDER,
  SLIDE_LABELS,
  SLIDE_ORDER,
  type DetailKey,
  type PillarKey,
  type SlideKey,
} from './data/deckData';
import { useStageScale } from './engine/useStageScale';
import { useSpatialCamera } from './engine/useSpatialCamera';
import { SpriteDefs } from './components/SpriteDefs';
import { AmbientCanvas } from './components/AmbientCanvas';
import { OverviewSlide } from './components/OverviewSlide';
import { DetailSlide } from './components/DetailSlide';
import { DeckChrome } from './components/DeckChrome';
import { CommandPalette } from './components/CommandPalette';
import { TourOverlay } from './components/TourOverlay';
import { AboutModal } from './components/AboutModal';

const DETAIL_KEYS = SLIDE_ORDER.filter((k): k is DetailKey => k !== 'overview');

function parseInitialParams() {
  const params = new URLSearchParams(window.location.search);
  const hash = window.location.hash.slice(1) as SlideKey;
  const initialSlide: SlideKey = (SLIDE_ORDER as string[]).includes(hash) ? hash : 'overview';
  const focusParam = params.get('focus') as PillarKey | null;
  const initialSpotlight: PillarKey | null =
    focusParam && (PILLAR_ORDER as string[]).includes(focusParam) ? focusParam : null;
  const staticMode = params.has('static');
  const forceTour = params.has('tour');
  const reducedMotion =
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  return { initialSlide, initialSpotlight, staticMode, forceTour, reducedMotion };
}

export function App() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const init = useMemo(parseInitialParams, []);

  const [paused, setPaused] = useState(init.staticMode || init.reducedMotion);
  const [intro, setIntro] = useState(
    !init.staticMode && !init.reducedMotion && init.initialSlide === 'overview',
  );
  const [tourOpen, setTourOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [highlightedIgnite, setHighlightedIgnite] = useState<string | null>(null);

  useStageScale(stageRef);

  const onSlideCommit = useCallback((slide: SlideKey) => {
    const nextHash = slide === 'overview' ? '' : `#${slide}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(
        null,
        '',
        nextHash || window.location.pathname + window.location.search,
      );
    }
    document.title =
      slide === 'overview'
        ? 'Microsoft IQ — Interactive Spatial Architecture Deck'
        : `${SLIDE_LABELS[slide]} — Microsoft IQ`;
  }, []);

  const camera = useSpatialCamera(stageRef, {
    initialSlide: init.initialSlide,
    initialSpotlight: init.initialSpotlight,
    reducedMotion: init.reducedMotion || init.staticMode,
    onSlideCommit,
  });

  // Finish one-time intro reveal cleanly (fast 1.2s cadence, or cancelled immediately on first interaction)
  useEffect(() => {
    if (!intro) return;
    const cancel = () => setIntro(false);
    const id = window.setTimeout(cancel, 1250);
    window.addEventListener('pointerdown', cancel, { once: true, passive: true });
    window.addEventListener('keydown', cancel, { once: true });
    return () => {
      window.clearTimeout(id);
      window.removeEventListener('pointerdown', cancel);
      window.removeEventListener('keydown', cancel);
    };
  }, [intro]);

  // Open tour only when explicitly requested via ?tour (never hijacks immediate exploration!)
  useEffect(() => {
    if (init.forceTour && !init.staticMode) {
      setTourOpen(true);
    }
  }, [init.forceTour, init.staticMode]);

  // Sync browser hash navigation (back/forward or pasted deep-link)
  useEffect(() => {
    const onHash = () => {
      const h = (window.location.hash.slice(1) || 'overview') as SlideKey;
      if ((SLIDE_ORDER as string[]).includes(h)) {
        void camera.go(h);
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [camera]);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {});
    } else {
      void document.documentElement.requestFullscreen?.().catch(() => {});
    }
  }, []);

  // Presenter keyboard & clicker shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (paletteOpen || tourOpen || aboutOpen) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      // ⌘K / Ctrl+K / K / / -> Command Palette
      if (
        ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') ||
        (!e.metaKey && !e.ctrlKey && !e.altKey && (e.key.toLowerCase() === 'k' || e.key === '/'))
      ) {
        e.preventDefault();
        setPaletteOpen(true);
        return;
      }

      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === '?' || e.key.toLowerCase() === 'h') {
        e.preventDefault();
        setTourOpen(true);
        return;
      }

      if (e.key.toLowerCase() === 'm') {
        e.preventDefault();
        setPaused((p) => !p);
        return;
      }

      if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        toggleFullscreen();
        return;
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        if (camera.current !== 'overview') {
          setHighlightedIgnite(null);
          void camera.go('overview');
        } else if (camera.spotlight) {
          camera.setSpotlight(null);
        }
        return;
      }

      if (e.key === '0' || e.key === 'Home') {
        e.preventDefault();
        setHighlightedIgnite(null);
        void camera.go('overview');
        return;
      }

      if (e.key >= '1' && e.key <= '9') {
        const idx = Number(e.key);
        const dest = SLIDE_ORDER[idx];
        if (dest) {
          e.preventDefault();
          setHighlightedIgnite(null);
          void camera.go(dest);
        }
        return;
      }

      // Enter while spotlighting on overview dives straight into that pillar!
      if (e.key === 'Enter' && camera.current === 'overview' && camera.spotlight) {
        e.preventDefault();
        void camera.go(camera.spotlight);
        return;
      }

      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        setHighlightedIgnite(null);
        const idx = SLIDE_ORDER.indexOf(camera.current);
        const next = SLIDE_ORDER[(idx + 1) % SLIDE_ORDER.length];
        void camera.go(next);
        return;
      }

      if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        setHighlightedIgnite(null);
        const idx = SLIDE_ORDER.indexOf(camera.current);
        const prev = SLIDE_ORDER[(idx - 1 + SLIDE_ORDER.length) % SLIDE_ORDER.length];
        void camera.go(prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [aboutOpen, camera, paletteOpen, toggleFullscreen, tourOpen]);

  const handleNavigate = useCallback(
    (target: SlideKey, highlightTitle?: string | null) => {
      setHighlightedIgnite(highlightTitle ?? null);
      void camera.go(target);
    },
    [camera],
  );

  const stageClasses = [
    intro ? 'intro' : '',
    camera.spotlight ? 'focusing' : '',
    camera.isZooming ? 'zooming' : '',
    paused ? 'paused' : '',
    init.staticMode ? 'is-static' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <SpriteDefs />

      <div id="stage" ref={stageRef} className={stageClasses} data-slide={camera.current}>
        <div className="bg">
          <div className="glow g1" />
          <div className="glow g2" />
          <div className="glow g3" />
          <div className="glow g4" />
          <AmbientCanvas paused={paused || camera.isZooming} />
          <div className="dots" />
        </div>

        <OverviewSlide
          stageRef={stageRef}
          active={camera.current === 'overview'}
          animating={camera.animating.includes('overview')}
          spotlight={camera.spotlight}
          paused={paused || camera.isZooming}
          onToggleSpotlight={camera.toggleSpotlight}
          onClearSpotlight={() => camera.setSpotlight(null)}
          onNavigate={(dest) => handleNavigate(dest, null)}
        />

        {DETAIL_KEYS.map((key) => (
          <DetailSlide
            key={key}
            data={DETAIL_SLIDES[key]}
            active={camera.current === key}
            animating={camera.animating.includes(key)}
            highlightedIgniteTitle={camera.current === key ? highlightedIgnite : null}
          />
        ))}

        <DeckChrome
          current={camera.current}
          paused={paused}
          speed={camera.speed}
          staticMode={init.staticMode}
          onNavigate={(dest) => handleNavigate(dest, null)}
          onOpenTour={() => setTourOpen(true)}
          onOpenPalette={() => setPaletteOpen(true)}
          onTogglePause={() => setPaused((p) => !p)}
          onToggleSpeed={() =>
            camera.setSpeed(camera.speed === 'fast' ? 'cinematic' : 'fast')
          }
          onToggleFullscreen={toggleFullscreen}
          onOpenAbout={() => setAboutOpen(true)}
        />
      </div>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectSlide={(slide, igniteTitle) => handleNavigate(slide, igniteTitle)}
      />

      <TourOverlay
        open={tourOpen}
        currentSlide={camera.current}
        onClose={() => setTourOpen(false)}
        onNavigate={(slide) => camera.go(slide)}
      />

      <AboutModal open={aboutOpen} onClose={() => setAboutOpen(false)} />
    </>
  );
}

export default App;
