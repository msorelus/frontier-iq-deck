import { useState, type MouseEvent, type KeyboardEvent, type RefObject } from 'react';
import {
  OVERVIEW_CARD_HTML,
  PILLAR_META,
  PILLAR_ORDER,
  type PillarKey,
  type SlideKey,
} from '../data/deckData';
import { QUERY_HOPS, SAMPLE_QUERY, type QueryHop } from '../data/queryTrace';
import { WireCanvas } from './WireCanvas';

interface OverviewSlideProps {
  stageRef: RefObject<HTMLDivElement | null>;
  active: boolean;
  animating: boolean;
  spotlight: PillarKey | null;
  traceHop: QueryHop | null;
  traceIndex: number | null;
  tracePlaying: boolean;
  paused: boolean;
  onToggleSpotlight: (k: PillarKey) => void;
  onClearSpotlight: () => void;
  onStartTrace: () => void;
  onStopTrace: () => void;
  onToggleTracePlay: () => void;
  onNextTrace: () => void;
  onSelectTrace: (idx: number) => void;
  onNavigate: (target: SlideKey) => void;
}

function handleCardMouseMove(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const px = (e.clientX - r.left) / Math.max(r.width, 1);
  const py = (e.clientY - r.top) / Math.max(r.height, 1);
  el.style.setProperty('--mx', `${px * 100}%`);
  el.style.setProperty('--my', `${py * 100}%`);
  // Gentle 3D tilt only while hovered — rest state stays at 0deg so Bezier anchors remain pixel-locked
  el.style.setProperty('--rx', `${((0.5 - py) * 5.2).toFixed(2)}deg`);
  el.style.setProperty('--ry', `${((px - 0.5) * 6.4).toFixed(2)}deg`);
}

function resetCardTilt(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  el.style.setProperty('--rx', '0deg');
  el.style.setProperty('--ry', '0deg');
}

function onActivateKey(fn: () => void) {
  return (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.stopPropagation();
      fn();
    }
  };
}

export function OverviewSlide({
  stageRef,
  active,
  animating,
  spotlight,
  traceHop,
  traceIndex,
  tracePlaying,
  paused,
  onToggleSpotlight,
  onClearSpotlight,
  onStartTrace,
  onStopTrace,
  onToggleTracePlay,
  onNextTrace,
  onSelectTrace,
  onNavigate,
}: OverviewSlideProps) {
  const [hovered, setHovered] = useState<PillarKey | null>(null);
  const isTracing = traceHop !== null;

  return (
    <div
      className={`slide overview${active ? ' is-active' : ''}${animating ? ' is-anim' : ''}${isTracing ? ' is-tracing' : ''}`}
      data-slide="overview"
      onClick={(e) => {
        if (spotlight && e.target === e.currentTarget) {
          onClearSpotlight();
        }
      }}
    >
      <header className="title">
        <div className="brand">
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <use href="#i-msiq" />
          </svg>
          <h1 tabIndex={-1}>Microsoft IQ</h1>
        </div>
        <div className="title-sub-row">
          <p className="subtitle">Unified intelligence for enterprise AI</p>
          {!isTracing && (
            <button
              type="button"
              className="trace-trigger"
              onClick={onStartTrace}
              title="Watch a live enterprise prompt flow across Copilot, Work IQ, Fabric IQ, Foundry IQ & Agent 365 (Q)"
            >
              <span className="trace-dot" />
              Simulate live query
              <kbd>Q</kbd>
            </button>
          )}
        </div>
      </header>

      <aside
        className={`side left${traceHop?.side === 'left' ? ' trace-on' : isTracing ? ' trace-dim' : ''}`}
        data-go="copilot"
        tabIndex={0}
        role="button"
        aria-label="Copilot: open the detail slide"
        onClick={() => onNavigate('copilot')}
        onKeyDown={onActivateKey(() => onNavigate('copilot'))}
      >
        <span className="big">
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <use href="#i-copilot" />
          </svg>
        </span>
        <div className="side-name">Copilot</div>
        <div className="side-sub">Where people work</div>
        <ul>
          <li>
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <use href="#i-copilot" />
            </svg>
            Microsoft 365 Copilot
          </li>
          <li>
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <use href="#p-studio" />
            </svg>
            Copilot Studio
          </li>
          <li>
            <svg viewBox="0 0 32 32" aria-hidden="true">
              <use href="#s-code" />
            </svg>
            GitHub Copilot
          </li>
        </ul>
      </aside>

      <aside
        className={`side right${traceHop?.side === 'right' ? ' trace-on' : isTracing ? ' trace-dim' : ''}`}
        data-go="agent365"
        tabIndex={0}
        role="button"
        aria-label="Agent 365: open the detail slide"
        onClick={() => onNavigate('agent365')}
        onKeyDown={onActivateKey(() => onNavigate('agent365'))}
      >
        <span className="big">
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <use href="#i-a365" />
          </svg>
        </span>
        <div className="side-name">Agent 365</div>
        <div className="side-sub">Where agents are governed</div>
        <ul>
          <li>
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <use href="#p-foundryagent" />
            </svg>
            Foundry agents
          </li>
          <li>
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <use href="#p-dataagent" />
            </svg>
            Fabric data agents
          </li>
          <li className="nl">Partner agents · MCP &amp; A2A</li>
        </ul>
      </aside>

      <section id="hub">
        <svg className="loop" viewBox="0 0 980 252" aria-hidden="true">
          <rect className="loop-base" x="1" y="1" width="978" height="250" rx="28" />
          <rect
            className="loop-comet"
            x="1"
            y="1"
            width="978"
            height="250"
            rx="28"
            pathLength={1000}
          />
          <path
            className="chev"
            d="M241 -5l6 6-6 6M731 -5l6 6-6 6M973 120l6 6 6-6M-5 132l6-6 6 6"
          />
        </svg>

        <div
          className="ci-pill"
          data-go="ci"
          tabIndex={0}
          role="button"
          aria-label="Continuous improvement: open the detail slide"
          onClick={() => onNavigate('ci')}
          onKeyDown={onActivateKey(() => onNavigate('ci'))}
        >
          Continuous improvement
        </div>

        <div className="your-iq">Your IQ</div>

        <div className="plugins">
          <span
            className="plugins-label"
            data-go="plugins"
            tabIndex={0}
            role="button"
            aria-label="Business plugins: open the detail slide"
            onClick={() => onNavigate('plugins')}
            onKeyDown={onActivateKey(() => onNavigate('plugins'))}
          >
            Business plugins<em>Frontier</em>
          </span>

          {PILLAR_ORDER.map((iq) => {
            const meta = PILLAR_META[iq];
            const isTraceOn = traceHop?.pillar === iq;
            const isOn = isTraceOn || spotlight === iq;
            const isTraceDim = isTracing && !isTraceOn;
            return (
              <div
                key={iq}
                className={`tile${isOn ? ' on' : ''}${isTraceOn ? ' trace-on' : ''}${isTraceDim ? ' trace-dim' : ''}`}
                data-iq={iq}
                style={{ '--c1': meta.c1 } as React.CSSProperties}
                tabIndex={0}
                role="button"
                aria-label={`Spotlight ${meta.name}`}
                aria-pressed={isOn}
                onMouseEnter={() => setHovered(iq)}
                onMouseLeave={() => setHovered((h) => (h === iq ? null : h))}
                onClick={(e) => {
                  e.stopPropagation();
                  if (isTracing) onStopTrace();
                  onToggleSpotlight(iq);
                }}
                onDoubleClick={(e) => {
                  e.stopPropagation();
                  onNavigate(iq);
                }}
                onKeyDown={onActivateKey(() => onToggleSpotlight(iq))}
              >
                <span
                  className="cat"
                  dangerouslySetInnerHTML={{ __html: meta.cat }}
                />
                <span className="ico">
                  <svg viewBox="0 0 48 48" aria-hidden="true">
                    <use href={`#${meta.icon}`} />
                  </svg>
                </span>
                <span
                  className="name"
                  dangerouslySetInnerHTML={{ __html: meta.nameHtml }}
                />
              </div>
            );
          })}
        </div>
      </section>

      {traceHop && active && (
        <div
          className="trace-bar"
          role="region"
          aria-label="Live enterprise query trace"
          style={{ '--hop-c': traceHop.accent } as React.CSSProperties}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="trace-top">
            <span className="trace-pill-label">LIVE TRACE</span>
            <span className="trace-query">{SAMPLE_QUERY}</span>
            <div className="trace-steps">
              {QUERY_HOPS.map((hop, idx) => (
                <button
                  key={hop.id}
                  type="button"
                  className={`trace-step${traceIndex === idx ? ' is-cur' : traceIndex !== null && idx < traceIndex ? ' is-done' : ''}`}
                  style={{ '--hc': hop.accent } as React.CSSProperties}
                  onClick={() => onSelectTrace(idx)}
                >
                  <em>{hop.step}</em>
                  {hop.label}
                </button>
              ))}
            </div>
          </div>
          <div className="trace-bottom">
            <div className="trace-copy">
              <strong>
                {traceHop.step}. {traceHop.label}:
              </strong>{' '}
              {traceHop.action}
              <span className="trace-ev">{traceHop.evidence}</span>
            </div>
            <div className="trace-actions">
              <button type="button" className="tr-btn" onClick={onToggleTracePlay}>
                {tracePlaying ? 'Pause' : 'Play'}
              </button>
              <button type="button" className="tr-btn" onClick={onNextTrace}>
                Next →
              </button>
              <button
                type="button"
                className="tr-btn tr-primary"
                onClick={() => onNavigate(traceHop.targetSlide)}
              >
                Inspect {traceHop.label} ↵
              </button>
              <button
                type="button"
                className="tr-btn tr-close"
                aria-label="Close live query trace"
                onClick={onStopTrace}
              >
                ×
              </button>
            </div>
          </div>
        </div>
      )}

      {!traceHop && spotlight && active && (
        <div
          className="spotlight-banner"
          style={{ '--spot-c': PILLAR_META[spotlight].c1 } as React.CSSProperties}
        >
          <span>
            Spotlight: <strong>{PILLAR_META[spotlight].name}</strong>
          </span>
          <button type="button" onClick={() => onNavigate(spotlight)}>
            Open deep dive ↵
          </button>
          <button
            type="button"
            className="spot-clear"
            onClick={onClearSpotlight}
          >
            Clear
          </button>
        </div>
      )}

      <WireCanvas
        stageRef={stageRef}
        spotlight={spotlight}
        hovered={hovered}
        traceHop={traceHop}
        paused={paused}
        active={active}
      />

      <section id="cards">
        {PILLAR_ORDER.map((iq) => {
          const meta = PILLAR_META[iq];
          const isTraceOn = traceHop?.pillar === iq;
          const isOn = isTraceOn || spotlight === iq;
          const isTraceDim = isTracing && !isTraceOn;
          return (
            <article
              key={iq}
              className={`card${isOn ? ' on' : ''}${isTraceOn ? ' trace-on' : ''}${isTraceDim ? ' trace-dim' : ''}`}
              data-iq={iq}
              style={
                {
                  '--c1': meta.c1,
                  '--c2': meta.c2,
                } as React.CSSProperties
              }
              tabIndex={0}
              role="button"
              aria-label={`${meta.name}: open the detail slide`}
              onMouseMove={handleCardMouseMove}
              onMouseEnter={() => setHovered(iq)}
              onMouseLeave={(e) => {
                resetCardTilt(e);
                setHovered((h) => (h === iq ? null : h));
              }}
              onClick={() => onNavigate(iq)}
              onKeyDown={onActivateKey(() => onNavigate(iq))}
              dangerouslySetInnerHTML={{ __html: OVERVIEW_CARD_HTML[iq] }}
            />
          );
        })}
      </section>

      <footer className="principles">
        <span>Open</span>
        <i></i>
        <span>Model diverse</span>
        <i></i>
        <span>Heterogeneous</span>
      </footer>
    </div>
  );
}
