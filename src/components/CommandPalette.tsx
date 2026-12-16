import { useEffect, useMemo, useRef, useState } from 'react';
import {
  DETAIL_SLIDES,
  SLIDE_LABELS,
  SLIDE_ORDER,
  type DetailKey,
  type SlideKey,
} from '../data/deckData';

interface SearchEntry {
  id: string;
  kind: 'slide' | 'ignite';
  slide: SlideKey;
  title: string;
  subtitle: string;
  keywords: string;
  color: string;
  status?: string;
  statusClass?: string;
  igniteTitle?: string;
}

function stripTags(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectSlide: (slide: SlideKey, highlightIgniteTitle?: string | null) => void;
}

export function CommandPalette({ open, onClose, onSelectSlide }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const entries = useMemo<SearchEntry[]>(() => {
    const slides: SearchEntry[] = SLIDE_ORDER.map((key, idx) => {
      if (key === 'overview') {
        return {
          id: 'slide-overview',
          kind: 'slide',
          slide: 'overview',
          title: 'Microsoft IQ — Architecture Overview',
          subtitle: 'Level 0 spatial map · Key 0 / Esc',
          keywords: 'overview map hub your iq pillars architecture',
          color: '#8E7CF2',
        };
      }
      const d = DETAIL_SLIDES[key as DetailKey];
      return {
        id: `slide-${key}`,
        kind: 'slide',
        slide: key,
        title: d.title,
        subtitle: `${d.subtitle} · Key ${idx}`,
        keywords: `${stripTags(d.ledeHtml)} ${stripTags(d.mainHtml)}`.toLowerCase(),
        color: d.c1,
      };
    });

    const ignite: SearchEntry[] = [];
    for (const key of SLIDE_ORDER) {
      if (key === 'overview') continue;
      const d = DETAIL_SLIDES[key as DetailKey];
      for (const item of d.igniteItems) {
        ignite.push({
          id: `ig-${key}-${item.title}`,
          kind: 'ignite',
          slide: key,
          title: item.title,
          subtitle: `${SLIDE_LABELS[key]} · ${item.desc}`,
          keywords: `${d.title} ${item.title} ${item.desc} ${item.status}`.toLowerCase(),
          color: d.c1,
          status: item.status,
          statusClass: item.statusClass,
          igniteTitle: item.title,
        });
      }
    }
    return [...slides, ...ignite];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 10); // Show all 10 slides cleanly by default
    return entries
      .filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.subtitle.toLowerCase().includes(q) ||
          e.keywords.includes(q) ||
          (e.status?.toLowerCase().includes(q) ?? false),
      )
      .sort((a, b) => {
        const aTitle = a.title.toLowerCase().includes(q) ? 0 : 1;
        const bTitle = b.title.toLowerCase().includes(q) ? 0 : 1;
        return aTitle - bTitle;
      })
      .slice(0, 24);
  }, [entries, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIdx(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  if (!open) return null;

  const commit = (entry: SearchEntry | undefined) => {
    if (!entry) return;
    onClose();
    onSelectSlide(entry.slide, entry.igniteTitle ?? null);
  };

  return (
    <div
      className="cmdk-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Quick jump and Ignite 2026 search"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="cmdk-panel">
        <div className="cmdk-head">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9AA3BE" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
          </svg>
          <input
            ref={inputRef}
            className="cmdk-input"
            type="text"
            value={query}
            placeholder="Jump to any slide or search all 82 Ignite 2026 updates (e.g. MCP, Ontology, GA)..."
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                e.preventDefault();
                onClose();
              } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                setSelectedIdx((i) => Math.min(filtered.length - 1, i + 1));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setSelectedIdx((i) => Math.max(0, i - 1));
              } else if (e.key === 'Enter') {
                e.preventDefault();
                commit(filtered[selectedIdx]);
              }
            }}
          />
          <button type="button" className="tour-x" aria-label="Close search" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="cmdk-list">
          <div className="cmdk-group-label">
            {query.trim()
              ? `${filtered.length} matching result${filtered.length === 1 ? '' : 's'}`
              : 'All 10 spatial slides (type to search 82 Ignite 2026 updates)'}
          </div>
          {filtered.length === 0 ? (
            <div style={{ padding: '20px 12px', color: '#8F98B5', fontSize: 14 }}>
              No matching slides or Ignite 2026 items for “{query}”.
            </div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`cmdk-item${idx === selectedIdx ? ' is-selected' : ''}`}
                onMouseEnter={() => setSelectedIdx(idx)}
                onClick={() => commit(item)}
              >
                <span className="cmdk-item-dot" style={{ background: item.color, boxShadow: `0 0 10px ${item.color}` }} />
                <span className="cmdk-item-body">
                  <span className="cmdk-item-title">{item.title}</span>
                  <span className="cmdk-item-sub">{item.subtitle}</span>
                </span>
                {item.status && (
                  <span className={`st ${item.statusClass}`}>{item.status}</span>
                )}
              </button>
            ))
          )}
        </div>

        <div className="cmdk-foot">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> navigate · <kbd>Enter</kbd> zoom &amp; spotlight
          </span>
          <span>
            <kbd>Esc</kbd> close
          </span>
        </div>
      </div>
    </div>
  );
}
