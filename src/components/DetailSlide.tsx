import { useEffect, useRef, useState } from 'react';
import type { DetailKey, DetailSlideData } from '../data/deckData';

const INTERACTIVE_HINTS: Partial<Record<DetailKey, string>> = {
  work: 'Interactive: click any architecture layer (Inference, Memory, Data) to focus',
  fabric: 'Interactive: click ontology entities or data layers to highlight',
  foundry: 'Interactive: click Minimal / Low / Medium on the Reasoning effort dial to inspect pipeline depth',
  web: 'Interactive: click domain rules or vertical chips to inspect web scoping',
  third: 'Interactive: click any integration lane to highlight its path into Microsoft IQ',
  copilot: 'Interactive: click any IQ grounding row to spotlight how it powers Copilot',
  agent365: 'Interactive: click governance pillars or orbiting agents to inspect controls',
  plugins: 'Interactive: click Enterprise / Function / Role rings to inspect plugin scoping',
  ci: 'Interactive: click any flywheel stage (1–4) to synchronize loop & steps',
};

interface DetailSlideProps {
  data: DetailSlideData;
  active: boolean;
  animating: boolean;
  gaOnly: boolean;
  onToggleGaOnly: () => void;
  highlightedIgniteTitle: string | null;
}

function isGaItem(statusClass: string, status: string): boolean {
  const sc = statusClass.toLowerCase();
  const s = status.toLowerCase();
  return sc === 'ga' || s === 'ga' || s.startsWith('ga ') || s.includes('generally available');
}

export function DetailSlide({
  data,
  active,
  animating,
  gaOnly,
  onToggleGaOnly,
  highlightedIgniteTitle,
}: DetailSlideProps) {
  const mainRef = useRef<HTMLDivElement | null>(null);
  const [activeNote, setActiveNote] = useState<string | null>(null);
  const gaCount = data.igniteItems.filter((it) => isGaItem(it.statusClass, it.status)).length;
  const previewCount = data.igniteItems.length - gaCount;

  // Reset interactive diagram highlights whenever leaving a slide
  useEffect(() => {
    if (!active) {
      setActiveNote(null);
      const root = mainRef.current;
      if (root) {
        root.querySelectorAll('.ix-on, .ix-dim').forEach((el) => {
          el.classList.remove('ix-on', 'ix-dim');
        });
      }
    }
  }, [active]);

  // Wire progressive-disclosure micro-interactions onto the rendered diagram nodes
  useEffect(() => {
    const root = mainRef.current;
    if (!root) return;

    const cleanups: Array<() => void> = [];
    const key = data.key;

    const wireGroup = (
      selector: string,
      onSelect?: (idx: number, el: Element, all: Element[]) => void,
    ) => {
      const els = Array.from(root.querySelectorAll(selector));
      if (!els.length) return;
      els.forEach((el, idx) => {
        el.setAttribute('data-interactive', 'true');
        const handler = (e: Event) => {
          e.stopPropagation();
          const already = el.classList.contains('ix-on');
          els.forEach((other) => other.classList.remove('ix-on', 'ix-dim'));
          if (already) {
            setActiveNote(null);
            onSelect?.(-1, el, els);
            return;
          }
          els.forEach((other, j) => {
            other.classList.add(j === idx ? 'ix-on' : 'ix-dim');
          });
          onSelect?.(idx, el, els);
        };
        el.addEventListener('click', handler);
        cleanups.push(() => el.removeEventListener('click', handler));
      });
    };

    if (key === 'foundry') {
      const dialSpans = Array.from(root.querySelectorAll('.fd-dial span'));
      const steps = Array.from(root.querySelectorAll('.fd-step'));
      const NOTES = [
        'Minimal effort: direct single-pass vector/hybrid search — lowest latency, skips LLM query planning.',
        'Low effort (default): 1-round agentic query planning + parallel multi-source retrieval + semantic rerank.',
        'Medium effort: iterative multi-hop sub-query decomposition + deep cross-source synthesis + strict citation verification.',
      ];
      const STEP_COUNT = [2, 3, 4];

      dialSpans.forEach((span, idx) => {
        span.setAttribute('data-interactive', 'true');
        const handler = (e: Event) => {
          e.stopPropagation();
          dialSpans.forEach((s, j) => s.classList.toggle('on', j === idx));
          const activeSteps = STEP_COUNT[idx] ?? 4;
          steps.forEach((st, j) => {
            st.classList.toggle('ix-on', j < activeSteps);
            st.classList.toggle('ix-dim', j >= activeSteps);
          });
          setActiveNote(NOTES[idx] ?? null);
        };
        span.addEventListener('click', handler);
        cleanups.push(() => span.removeEventListener('click', handler));
      });
    } else if (key === 'ci') {
      const nodes = Array.from(root.querySelectorAll('.cx-node'));
      const steps = Array.from(root.querySelectorAll('.cx-step'));
      const syncSelect = (idx: number) => {
        const already = idx >= 0 && nodes[idx]?.classList.contains('ix-on');
        [...nodes, ...steps].forEach((el) => el.classList.remove('ix-on', 'ix-dim'));
        if (already || idx < 0) {
          setActiveNote(null);
          return;
        }
        nodes.forEach((n, j) => n.classList.add(j === idx ? 'ix-on' : 'ix-dim'));
        steps.forEach((s, j) => s.classList.add(j === idx ? 'ix-on' : 'ix-dim'));
        const h6 = steps[idx]?.querySelector('h6');
        const stageName = h6?.childNodes[0]?.textContent?.trim() || h6?.textContent?.trim();
        setActiveNote(stageName ? `Active flywheel stage: ${stageName}` : null);
      };
      nodes.forEach((el, idx) => {
        el.setAttribute('data-interactive', 'true');
        const h = (e: Event) => {
          e.stopPropagation();
          syncSelect(idx);
        };
        el.addEventListener('click', h);
        cleanups.push(() => el.removeEventListener('click', h));
      });
      steps.forEach((el, idx) => {
        el.setAttribute('data-interactive', 'true');
        const h = (e: Event) => {
          e.stopPropagation();
          syncSelect(idx);
        };
        el.addEventListener('click', h);
        cleanups.push(() => el.removeEventListener('click', h));
      });
    } else if (key === 'work') {
      wireGroup('.wk-stack .lyr', (idx, el) => {
        setActiveNote(
          idx < 0 ? null : `Focused Work IQ layer: ${el.querySelector('.lyr-name')?.textContent?.trim()}`,
        );
      });
    } else if (key === 'fabric') {
      wireGroup('.on-node', (idx, el) => {
        setActiveNote(idx < 0 ? null : `Selected ontology entity: ${el.textContent?.trim()}`);
      });
      wireGroup('.fb-col .lyr');
    } else if (key === 'web') {
      wireGroup('.wb-rules > div', (idx, el) => {
        setActiveNote(
          idx < 0
            ? null
            : `Domain policy rule: ${el.textContent?.replace(/\s+/g, ' ').trim()}`,
        );
      });
      wireGroup('.vchip');
    } else if (key === 'third') {
      wireGroup('.tp-lanes .lane', (idx, el) => {
        setActiveNote(
          idx < 0 ? null : `Integration lane: ${el.querySelector('b')?.textContent?.trim()}`,
        );
      });
    } else if (key === 'copilot') {
      wireGroup('.cp-map', (idx, el) => {
        setActiveNote(
          idx < 0 ? null : `Grounding path: ${el.querySelector('.nm')?.textContent?.trim()} → Copilot`,
        );
      });
    } else if (key === 'agent365') {
      wireGroup('.ag-pil .lyr', (idx, el) => {
        setActiveNote(
          idx < 0 ? null : `Agent 365 pillar: ${el.querySelector('.lyr-name')?.textContent?.trim()}`,
        );
      });
      wireGroup('.achip');
    } else if (key === 'plugins') {
      wireGroup('.bp-lv', (idx, el) => {
        setActiveNote(
          idx < 0 ? null : `Plugin scope ring: ${el.querySelector('.bp-lh b')?.textContent?.trim()}`,
        );
      });
    }

    return () => {
      for (const fn of cleanups) fn();
    };
  }, [data.key]);

  return (
    <section
      className={`slide detail${active ? ' is-active' : ''}${animating ? ' is-anim' : ''}`}
      data-slide={data.key}
      style={{ '--c1': data.c1, '--c2': data.c2 } as React.CSSProperties}
    >
      <div className="d-aura" />

      <div className="d-title">
        {data.iconKind === 'glyph' ? (
          <span className="d-glyph" aria-hidden="true">
            <svg viewBox={data.iconId === 'm-trend' ? '0 0 24 24' : '0 0 48 48'}>
              <use href={`#${data.iconId}`} />
            </svg>
          </span>
        ) : (
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <use href={`#${data.iconId}`} />
          </svg>
        )}
        <div>
          {data.titleBadge ? (
            <div className="d-hrow">
              <h2 tabIndex={-1} dangerouslySetInnerHTML={{ __html: data.titleHtml }} />
              <span className={`st ${data.titleBadge.className}`}>{data.titleBadge.label}</span>
            </div>
          ) : (
            <h2 tabIndex={-1} dangerouslySetInnerHTML={{ __html: data.titleHtml }} />
          )}
          <p>{data.subtitle}</p>
        </div>
      </div>

      <p className="d-lede" dangerouslySetInnerHTML={{ __html: data.ledeHtml }} />

      {(activeNote || INTERACTIVE_HINTS[data.key]) && (
        <div className="detail-interactive-hint" aria-live="polite">
          <i />
          <span>{activeNote ?? INTERACTIVE_HINTS[data.key]}</span>
        </div>
      )}

      <div
        ref={mainRef}
        className="d-main"
        dangerouslySetInnerHTML={{ __html: data.mainHtml }}
      />

      <aside className={`ignite${gaOnly ? ' is-ga-lens' : ''}`}>
        <div className="ig-head">
          <span className="ig-badge">
            <i />
            Ignite 2026
          </span>
          <button
            type="button"
            className={`ig-lens-pill${gaOnly ? ' on' : ''}`}
            onClick={onToggleGaOnly}
            title="Highlight production GA items & dim Preview announcements (G)"
          >
            {gaOnly ? `GA lens: ${gaCount} GA` : `${gaCount} GA · ${previewCount} Preview`}
          </button>
          <span className="ig-date">{data.igniteDate}</span>
        </div>
        <h4 dangerouslySetInnerHTML={{ __html: data.igniteHeadingHtml }} />
        <ul className="ig-list">
          {data.igniteItems.map((item) => {
            const isHit =
              highlightedIgniteTitle !== null &&
              item.title.toLowerCase() === highlightedIgniteTitle.toLowerCase();
            const isGa = isGaItem(item.statusClass, item.status);
            let host = 'microsoft.com';
            try {
              host = new URL(item.href).hostname.replace(/^www\./, '');
            } catch {
              // ignore invalid URL
            }
            const itemClasses = [
              isHit ? 'is-search-hit' : '',
              gaOnly ? (isGa ? 'is-lens-ga' : 'is-lens-dim') : '',
            ]
              .filter(Boolean)
              .join(' ');
            return (
              <li key={item.title} className={itemClasses || undefined}>
                <b>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`Open source (${host})`}
                    >
                      {item.title}
                    </a>
                  ) : (
                    item.title
                  )}
                  <svg className="ig-ext" viewBox="0 0 48 48" aria-hidden="true">
                    <use href="#m-arrow" />
                  </svg>
                </b>
                <span className={`st ${item.statusClass}`}>{item.status}</span>
                <p>{item.desc}</p>
              </li>
            );
          })}
        </ul>
        <p className="ig-src">{data.igniteSource}</p>
      </aside>

      <div
        className="d-foot"
        dangerouslySetInnerHTML={{ __html: data.footHtml }}
      />
    </section>
  );
}
