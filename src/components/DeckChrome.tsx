import type { KeyboardEvent } from 'react';
import {
  PILLAR_META,
  PILLAR_ORDER,
  SLIDE_LABELS,
  SLIDE_ORDER,
  type SlideKey,
} from '../data/deckData';
import type { CameraSpeed } from '../engine/useSpatialCamera';

interface DeckChromeProps {
  current: SlideKey;
  paused: boolean;
  speed: CameraSpeed;
  staticMode: boolean;
  traceActive: boolean;
  gaOnly: boolean;
  onNavigate: (target: SlideKey) => void;
  onOpenTour: () => void;
  onOpenPalette: () => void;
  onToggleTrace: () => void;
  onToggleGaOnly: () => void;
  onTogglePause: () => void;
  onToggleSpeed: () => void;
  onToggleFullscreen: () => void;
  onOpenAbout: () => void;
}

function keyActivate(fn: () => void) {
  return (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.stopPropagation();
      fn();
    }
  };
}

export function DeckChrome({
  current,
  paused,
  speed,
  staticMode,
  traceActive,
  gaOnly,
  onNavigate,
  onOpenTour,
  onOpenPalette,
  onToggleTrace,
  onToggleGaOnly,
  onTogglePause,
  onToggleSpeed,
  onToggleFullscreen,
  onOpenAbout,
}: DeckChromeProps) {
  const slideIdx = SLIDE_ORDER.indexOf(current) + 1;

  return (
    <>
      <p className="legal">
        Independent interactive spatial guide reconstructed &amp; optimized from public Microsoft Ignite 2026 sources (as of Dec 10, 2026) ·{' '}
        <button type="button" className="about-open" onClick={onOpenAbout}>
          About &amp; trademarks
        </button>
      </p>

      <div className="deck-ui">
        <button
          type="button"
          className="crumb"
          data-go="overview"
          onClick={() => onNavigate('overview')}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path
              d="M10 3 5 8l5 5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Microsoft IQ</span>
          <i>/</i>
          <b className="crumb-cur">{SLIDE_LABELS[current]}</b>
        </button>

        <nav className="minimap" aria-label="Spatial minimap">
          <button
            type="button"
            data-go="copilot"
            title="Copilot (6)"
            className={current === 'copilot' ? 'cur' : undefined}
            style={{ '--cc': '#8FB4FF' } as React.CSSProperties}
            onClick={() => onNavigate('copilot')}
          >
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <use href="#i-copilot" />
            </svg>
          </button>

          <i className="mm-link" />

          <div
            className={`mm-hub${current === 'overview' ? ' cur' : ''}`}
            data-go="overview"
            title="Back to Microsoft IQ overview (Esc)"
            onClick={() => onNavigate('overview')}
          >
            {PILLAR_ORDER.map((iq, idx) => (
              <span
                key={iq}
                data-go={iq}
                title={`${PILLAR_META[iq].name} (${idx + 1})`}
                className={current === iq ? 'cur' : undefined}
                style={{ '--cc': PILLAR_META[iq].c1 } as React.CSSProperties}
                tabIndex={0}
                role="button"
                aria-label={PILLAR_META[iq].name}
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate(iq);
                }}
                onKeyDown={keyActivate(() => onNavigate(iq))}
              >
                <svg viewBox="0 0 48 48" aria-hidden="true">
                  <use href={`#${PILLAR_META[iq].icon}`} />
                </svg>
              </span>
            ))}

            <i className="mm-sep" />

            <span
              className={`mm-g${current === 'plugins' ? ' cur' : ''}`}
              data-go="plugins"
              title="Business plugins (8)"
              style={{ '--cc': '#C5B3FF' } as React.CSSProperties}
              tabIndex={0}
              role="button"
              aria-label="Business plugins"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate('plugins');
              }}
              onKeyDown={keyActivate(() => onNavigate('plugins'))}
            >
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <use href="#s-plug" />
              </svg>
            </span>

            <span
              className={`mm-g${current === 'ci' ? ' cur' : ''}`}
              data-go="ci"
              title="Continuous improvement (9)"
              style={{ '--cc': '#4FD1C5' } as React.CSSProperties}
              tabIndex={0}
              role="button"
              aria-label="Continuous improvement"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate('ci');
              }}
              onKeyDown={keyActivate(() => onNavigate('ci'))}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <use href="#m-trend" />
              </svg>
            </span>
          </div>

          <i className="mm-link" />

          <button
            type="button"
            data-go="agent365"
            title="Agent 365 (7)"
            className={current === 'agent365' ? 'cur' : undefined}
            style={{ '--cc': '#6FA8FF' } as React.CSSProperties}
            onClick={() => onNavigate('agent365')}
          >
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <use href="#i-a365" />
            </svg>
          </button>
        </nav>

        <div className="deck-hint">
          <kbd>Esc</kbd> zoom out
          <span />
          <kbd>←</kbd>
          <kbd>→</kbd> step
          <span />
          <kbd>K</kbd> search
        </div>
      </div>

      {!staticMode && (
        <div className="presenter-hud" role="toolbar" aria-label="Presenter controls">
          <button
            type="button"
            className="hud-btn"
            onClick={onOpenTour}
            title="Open getting-started guide (?)"
          >
            <span className="hud-badge">?</span>
            Guide
          </button>
          <i className="hud-sep" />
          <button
            type="button"
            className="hud-btn"
            onClick={onOpenPalette}
            title="Quick jump & search 82 Ignite updates (K or ⌘K)"
          >
            Search
            <kbd>K</kbd>
          </button>
          <button
            type="button"
            className={`hud-btn${traceActive ? ' active' : ''}`}
            onClick={onToggleTrace}
            title="Simulate a live enterprise query across Copilot, Work/Fabric/Foundry IQ & Agent 365 (Q)"
          >
            Trace
            <kbd>Q</kbd>
          </button>
          <button
            type="button"
            className={`hud-btn${gaOnly ? ' active' : ''}`}
            onClick={onToggleGaOnly}
            title="Highlight Production GA Ignite items & dim Preview items (G)"
          >
            GA lens
            <kbd>G</kbd>
          </button>
          <i className="hud-sep" />
          <button
            type="button"
            className={`hud-btn${speed === 'cinematic' ? ' active' : ''}`}
            onClick={onToggleSpeed}
            title="Toggle transition pace between Smooth and Cinematic glide"
          >
            {speed === 'smooth' ? 'Smooth pace' : 'Cinematic'}
          </button>
          <button
            type="button"
            className={`hud-btn${paused ? ' active' : ''}`}
            onClick={onTogglePause}
            title="Pause or resume ambient motion (M)"
          >
            {paused ? 'Motion off' : 'Motion'}
          </button>
          <button
            type="button"
            className="hud-btn"
            onClick={onToggleFullscreen}
            title="Toggle fullscreen (F)"
          >
            <kbd>F</kbd>
          </button>
          <i className="hud-sep" />
          <span className="hud-counter" title="Current slide index">
            {slideIdx}/{SLIDE_ORDER.length}
          </span>
        </div>
      )}
    </>
  );
}
