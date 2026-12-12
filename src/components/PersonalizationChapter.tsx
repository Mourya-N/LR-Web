import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Search, Sliders, ImagePlus, ChevronDown } from 'lucide-react';

const BACKDROPS = [
  {
    id: 'midnight',
    name: 'Midnight Horizon',
    gradient:
      'radial-gradient(circle at 20% 20%, rgba(79, 124, 255, 0.45), transparent 55%), radial-gradient(circle at 80% 75%, rgba(238, 108, 184, 0.32), transparent 52%), linear-gradient(145deg, #0b1022 0%, #11162b 100%)',
    swatch: 'linear-gradient(135deg, #3b63d9, #b252a2)',
  },
  {
    id: 'lavender',
    name: 'Lavender Dusk',
    gradient:
      'radial-gradient(circle at 30% 25%, rgba(157, 124, 255, 0.48), transparent 58%), radial-gradient(circle at 75% 80%, rgba(79, 124, 255, 0.28), transparent 52%), linear-gradient(145deg, #161129 0%, #0d101f 100%)',
    swatch: 'linear-gradient(135deg, #9d7cff, #4f7cff)',
  },
  {
    id: 'nordic',
    name: 'Nordic Slate',
    gradient:
      'radial-gradient(circle at 50% 15%, rgba(148, 163, 184, 0.32), transparent 55%), linear-gradient(160deg, #161b26 0%, #0b0e14 100%)',
    swatch: 'linear-gradient(135deg, #64748b, #1e293b)',
  },
  {
    id: 'orchid',
    name: 'Orchid Glow',
    gradient:
      'radial-gradient(circle at 75% 22%, rgba(238, 108, 184, 0.42), transparent 56%), radial-gradient(circle at 20% 80%, rgba(132, 94, 247, 0.35), transparent 55%), linear-gradient(145deg, #1b1024 0%, #0c0d16 100%)',
    swatch: 'linear-gradient(135deg, #ee6cb8, #845ef7)',
  },
];

const WORKSPACE_UTILITIES = [
  'Tab groups with custom colors',
  'Pinned tabs & tab search',
  'Command palette',
  'Closed-tab & session restoration',
  'Profile switching & sidebar navigation',
  'Reader mode with custom typography',
  'Nested bookmark folders & reading list',
  'Browsing history & download manager',
  'Page snapshots & find-in-page',
  'QR code sharing & HTML5 / macOS fullscreen',
  'Media support & offline mini-game',
];

export const PersonalizationChapter: React.FC = () => {
  const [selectedBg, setSelectedBg] = useState(BACKDROPS[0]);
  const [dimming, setDimming] = useState(25);
  const [moreOpen, setMoreOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="personalization" className="chapter-light personalization-section">
      <div className="container">
        <motion.div
          className="chapter-header-center"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow eyebrow-light">Productivity &amp; Personalization</p>
          <h2 className="display-chapter headline-light">
            A workspace that works the way you do.
          </h2>
          <p className="lead-copy subcopy-light">
            Customize your Search and New Tab canvas, organize tabs into color-coded groups, read
            distraction-free, and switch profiles effortlessly.
          </p>
        </motion.div>

        <div className="personalization-stage glass-panel-light">
          <div className="personalization-controls">
            <div className="backdrop-picker" role="radiogroup" aria-label="Choose New Tab theme">
              <span className="control-label">
                <ImagePlus size={15} aria-hidden="true" />
                <span>Theme Canvas</span>
              </span>
              <div className="swatch-row">
                {BACKDROPS.map((bg) => {
                  const active = bg.id === selectedBg.id;
                  return (
                    <button
                      key={bg.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      aria-label={bg.name}
                      className={`swatch-btn ${active ? 'is-selected' : ''}`}
                      onClick={() => setSelectedBg(bg)}
                    >
                      <span className="swatch-circle" style={{ background: bg.swatch }} />
                      <span className="swatch-name">{bg.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="dimming-control">
              <span className="control-label">
                <Sliders size={15} aria-hidden="true" />
                <span>Readability Tint ({dimming}%)</span>
              </span>
              <input
                type="range"
                min={0}
                max={65}
                value={dimming}
                onChange={(e) => setDimming(Number(e.target.value))}
                className="dimming-slider"
              />
            </label>
          </div>

          <div className="personalization-preview" style={{ background: selectedBg.gradient }}>
            <div
              className="personalization-scrim"
              style={{ backgroundColor: `rgba(6, 7, 11, ${dimming / 100})` }}
              aria-hidden="true"
            />
            <div className="personalization-preview-inner">
              <div className="preview-brand-lockup">
                <span className="lavray-orb-frame preview-orb">
                  <img src="/assets/lavray-logo.jpg" alt="" />
                </span>
                <img
                  src="/assets/lavray-wordmark.png"
                  alt="LAVRAY"
                  className="preview-wordmark"
                />
              </div>

              <div className="preview-search-pill">
                <Search size={16} aria-hidden="true" />
                <span>Search Beyond. The browser that thinks with you.</span>
              </div>

              <p className="preview-caption">
                Active Backdrop: <strong>{selectedBg.name}</strong>
              </p>
            </div>
          </div>

          <div className="workspace-more-wrap">
            <button
              type="button"
              className="workspace-more-btn"
              aria-expanded={moreOpen}
              onClick={() => setMoreOpen((prev) => !prev)}
            >
              <span>{moreOpen ? 'Hide workspace utilities' : 'Explore more workspace utilities'}</span>
              <ChevronDown
                size={16}
                className={`expand-chevron ${moreOpen ? 'is-open' : ''}`}
                aria-hidden="true"
              />
            </button>

            {moreOpen && (
              <ul className="workspace-utility-list">
                {WORKSPACE_UTILITIES.map((util) => (
                  <li key={util}>{util}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
