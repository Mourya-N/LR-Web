import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Search, Database, Globe, Sparkles, Calculator, Mic, type LucideIcon } from 'lucide-react';

interface SearchDemo {
  id: string;
  label: string;
  query: string;
  sourceType: string;
  title: string;
  snippet: string;
  citations: string[];
  icon: LucideIcon;
}

const SEARCH_DEMOS: SearchDemo[] = [
  {
    id: 'saved',
    label: 'Saved Knowledge',
    query: 'Find notes on WireGuard split tunneling from my saved pages',
    sourceType: 'Personal SQLite FTS5 Index',
    title: 'Saved Note: WireGuard AllowedIPs & Split Routing',
    snippet:
      'Matched 2 local entries in your SQLite FTS5 index: "AllowedIPs = 10.0.0.0/24 routes internal subnets while keeping general traffic direct."',
    citations: ['Local Bookmark · wireguard-notes.md', 'Saved Snapshot · 2 days ago'],
    icon: Database,
  },
  {
    id: 'compare',
    label: 'Compare Tech',
    query: 'Compare SQLite FTS5 vs PostgreSQL full-text search',
    sourceType: 'Web Discovery + AI Synthesis',
    title: 'Hybrid Comparison: Embedded vs. Server Search',
    snippet:
      'SQLite FTS5 excels for single-user, in-process desktop indexing with zero daemon overhead; PostgreSQL tsvector scales to multi-user concurrent cloud workloads.',
    citations: ['sqlite.org/fts5.html', 'postgresql.org/docs/textsearch'],
    icon: Sparkles,
  },
  {
    id: 'concept',
    label: 'Explain Concept',
    query: 'Explain Chromium WebContentsView isolation in Electron',
    sourceType: 'AI-Grounded Overview',
    title: 'WebContentsView Architecture Summary',
    snippet:
      'WebContentsView embeds native Chromium rendering surfaces inside an Electron window while keeping renderer processes isolated from Node.js APIs.',
    citations: ['electronjs.org/docs/api/web-contents-view'],
    icon: Search,
  },
  {
    id: 'research',
    label: 'Research Sources',
    query: 'Find primary sources on passive timber cooling in Nordic architecture',
    sourceType: 'Controlled Web Crawler + Discovery',
    title: '3 Indexed Research Sources',
    snippet:
      'Surfaced peer-reviewed building envelope studies and municipal timber guidelines via controlled crawl and web discovery.',
    citations: ['nordic-timber-review.org', 'build-physics-archive.edu'],
    icon: Globe,
  },
  {
    id: 'utility',
    label: 'Instant Utility',
    query: '1440px to rem at 16px base',
    sourceType: 'Built-in Local Utility',
    title: '90 rem',
    snippet: '1440 px ÷ 16 px = 90 rem · Computed locally without external network requests.',
    citations: ['LAVRAY Instant Converter'],
    icon: Calculator,
  },
];

export const SearchChapter: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('saved');
  const shouldReduceMotion = useReducedMotion();
  const active = SEARCH_DEMOS.find((d) => d.id === selectedId) ?? SEARCH_DEMOS[0];
  const ActiveIcon = active.icon;

  return (
    <section id="search" className="chapter-light search-section">
      <div className="container">
        <motion.div
          className="chapter-header-center"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow eyebrow-light">LAVRAY Intelligent Search</p>
          <h2 className="display-chapter headline-light">Search beyond the web.</h2>
          <p className="lead-copy subcopy-light">
            LAVRAY combines personal knowledge, web discovery, indexed information, and AI-assisted
            understanding in one search experience — including Search View, dedicated Search
            surfaces, and native voice search.
          </p>
        </motion.div>

        <div className="search-demo-shell glass-panel-light">
          <div className="search-demo-pills" role="tablist" aria-label="Example search queries">
            {SEARCH_DEMOS.map((demo) => {
              const Icon = demo.icon;
              const isSelected = demo.id === selectedId;
              return (
                <button
                  key={demo.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`perspective-tab ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => setSelectedId(demo.id)}
                >
                  <Icon size={15} aria-hidden="true" />
                  <span>{demo.label}</span>
                </button>
              );
            })}
          </div>

          <div className="search-demo-bar">
            <Search size={18} className="search-demo-icon" aria-hidden="true" />
            <span className="search-demo-query">{active.query}</span>
            <span className="search-demo-voice" title="Native voice search supported">
              <Mic size={16} aria-hidden="true" />
            </span>
          </div>

          <div className="search-demo-result">
            <div className="search-result-meta">
              <span className="search-source-badge">
                <ActiveIcon size={13} aria-hidden="true" />
                <span>{active.sourceType}</span>
              </span>
            </div>
            <h3 className="display-sub search-result-title">{active.title}</h3>
            <p className="search-result-snippet">{active.snippet}</p>
            <div className="search-citations">
              {active.citations.map((cite) => (
                <span key={cite} className="search-citation-chip">
                  {cite}
                </span>
              ))}
            </div>
          </div>

          <p className="search-honest-note">
            LAVRAY distinguishes your local SQLite FTS5 personal index, controlled web crawler, and
            external web discovery — it does not claim a Google-scale global web index.
          </p>
        </div>
      </div>
    </section>
  );
};
