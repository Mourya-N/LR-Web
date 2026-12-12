import React, { useEffect, useState } from 'react';
import {
  Search,
  Sparkles,
  ShieldCheck,
  Plus,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Globe,
  Compass,
  Bookmark,
  SlidersHorizontal,
} from 'lucide-react';

interface LavrayBrowserWindowProps {
  activeMode?: 'search' | 'tabs' | 'glass';
  showHaya?: boolean;
  emphasizeSearch?: boolean;
  privacyHighlight?: boolean;
  backdropGradient?: string;
}

const QUICK_TILES = [
  { label: 'Research', host: 'arxiv.org', icon: Compass },
  { label: 'Design', host: 'figma.com', icon: Globe },
  { label: 'Saved', host: 'lavray.com/notes', icon: Bookmark },
  { label: 'Settings', host: 'lavray://settings', icon: SlidersHorizontal },
];

export const LavrayBrowserWindow: React.FC<LavrayBrowserWindowProps> = ({
  activeMode = 'search',
  showHaya = true,
  emphasizeSearch = false,
  privacyHighlight = false,
  backdropGradient,
}) => {
  const [hayaOpen, setHayaOpen] = useState(showHaya);
  const [queryText, setQueryText] = useState('Sustainable architecture in Nordic cities');

  useEffect(() => {
    setHayaOpen(showHaya);
  }, [showHaya]);

  return (
    <div
      className={`browser-frame ${emphasizeSearch ? 'is-search-focused' : ''} ${
        privacyHighlight ? 'is-privacy-focused' : ''
      }`.trim()}
      data-screenshot-slot="lavray-browser-ui"
      aria-label="LAVRAY Browser Interface Preview"
    >
      {/* Top Window Chrome & Tab Strip */}
      <div className="browser-chrome">
        <div className="browser-traffic" aria-hidden="true">
          <span className="dot dot-red" />
          <span className="dot dot-yellow" />
          <span className="dot dot-green" />
        </div>

        <div className="browser-tabs" role="tablist" aria-label="Browser tabs">
          <div className="browser-tab browser-tab-active" role="tab" aria-selected="true">
            <span className="tab-orb">
              <img src="/assets/lavray-logo.jpg" alt="" />
            </span>
            <span className="tab-title">New Tab — LAVRAY</span>
          </div>
          <div className="browser-tab" role="tab" aria-selected="false">
            <Globe size={12} className="tab-icon-muted" aria-hidden="true" />
            <span className="tab-title">Nordic Timber Pavilions</span>
          </div>
          {activeMode === 'tabs' && (
            <div className="browser-tab" role="tab" aria-selected="false">
              <Sparkles size={12} className="tab-icon-accent" aria-hidden="true" />
              <span className="tab-title">HAYA Synthesis</span>
            </div>
          )}
          <span className="browser-tab-add" aria-hidden="true">
            <Plus size={13} />
          </span>
        </div>

        <button
          type="button"
          className={`browser-haya-pill ${hayaOpen ? 'is-active' : ''}`}
          onClick={() => setHayaOpen((prev) => !prev)}
          aria-pressed={hayaOpen}
        >
          <Sparkles size={13} aria-hidden="true" />
          <span>HAYA</span>
        </button>
      </div>

      {/* Address & Navigation Bar */}
      <div className="browser-toolbar">
        <div className="browser-nav-controls" aria-hidden="true">
          <ChevronLeft size={15} />
          <ChevronRight size={15} className="is-dim" />
          <RotateCw size={13} />
        </div>

        <div className="browser-omnibox">
          <ShieldCheck size={14} className="omnibox-shield" aria-hidden="true" />
          <span className="omnibox-url">
            {emphasizeSearch ? 'lavray://search?q=nordic+timber' : 'lavray://newtab'}
          </span>
          <span className="omnibox-badge">
            {privacyHighlight ? 'Boundaries Active' : 'Private'}
          </span>
        </div>
      </div>

      {/* Main Viewport Canvas */}
      <div
        className="browser-viewport"
        style={backdropGradient ? { background: backdropGradient } : undefined}
      >
        <div className="browser-canvas-main">
          <div className="canvas-brand-lockup">
            <span className="lavray-orb-frame canvas-orb">
              <img src="/assets/lavray-logo.jpg" alt="" />
            </span>
            <img
              src="/assets/lavray-wordmark.png"
              alt="LAVRAY"
              className="canvas-wordmark"
            />
          </div>

          <div className={`canvas-search-bar ${emphasizeSearch ? 'is-emphasized' : ''}`}>
            <Search size={17} className="canvas-search-icon" aria-hidden="true" />
            <input
              type="text"
              value={queryText}
              onChange={(e) => setQueryText(e.target.value)}
              aria-label="Preview LAVRAY search bar"
              className="canvas-search-input"
            />
            <span className="canvas-search-hint">Search Beyond</span>
          </div>

          <div className="canvas-tiles">
            {QUICK_TILES.map((tile) => {
              const Icon = tile.icon;
              return (
                <div key={tile.label} className="canvas-tile">
                  <div className="canvas-tile-icon">
                    <Icon size={16} aria-hidden="true" />
                  </div>
                  <div className="canvas-tile-meta">
                    <span className="canvas-tile-label">{tile.label}</span>
                    <span className="canvas-tile-host">{tile.host}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Integrated HAYA AI Side Panel */}
        {hayaOpen && (
          <aside className="browser-haya-sidebar" aria-label="HAYA AI panel preview">
            <div className="haya-sidebar-header">
              <span className="haya-badge">
                <Sparkles size={12} aria-hidden="true" />
                HAYA Intelligence
              </span>
              <span className="haya-status">Contextual</span>
            </div>

            <div className="haya-thread">
              <div className="haya-user-bubble">
                Summarize the structural approach in my open Nordic timber tabs.
              </div>
              <div className="haya-assistant-card">
                <p>
                  Across your active tab, cross-laminated timber (CLT) frames reduce embodied
                  carbon while enabling modular spans up to 18 meters.
                </p>
                <div className="haya-source-row">
                  <span className="haya-source-chip">Active Tab · Nordic Timber</span>
                </div>
              </div>
            </div>

            <div className="haya-input-bar">
              <span>Ask HAYA about this page…</span>
              <Sparkles size={13} className="haya-input-spark" aria-hidden="true" />
            </div>
          </aside>
        )}
      </div>
    </div>
  );
};
