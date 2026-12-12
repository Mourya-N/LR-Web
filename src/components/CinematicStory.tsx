import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Search, Sparkles, Lock } from 'lucide-react';
import { BrandMark } from './BrandMark';

const EASE_APPLE = [0.22, 1, 0.36, 1] as const;

const BROWSE_PILLARS = [
  {
    verb: 'Browsing',
    line: 'Fluid multi-tab focus with native Chromium speed and restrained glass chrome.',
  },
  {
    verb: 'Searching',
    line: 'Personal knowledge and web discovery unified in a single quiet canvas.',
  },
  {
    verb: 'Understanding',
    line: 'Contextual intelligence inside LAVRAY that clarifies what you are reading.',
  },
  {
    verb: 'Working',
    line: 'Built-in developer tools, reader mode, and workspaces without app-switching.',
  },
  {
    verb: 'Discovering',
    line: 'Designed around your curiosity — never competing for your attention.',
  },
];

export const CinematicStory: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const reveal = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.25 },
          transition: { duration: 0.75, delay, ease: EASE_APPLE },
        };

  return (
    <>
      {/* Scene 3 — Search Beyond */}
      <section id="story-search" className="chapter-dark story-scene">
        <div className="story-glow story-glow-blue" aria-hidden="true" />
        <div className="container story-split">
          <motion.div className="story-copy" {...reveal(0)}>
            <p className="eyebrow eyebrow-dark">Scene 03 &middot; Search Beyond</p>
            <h2 className="display-chapter">
              Not just search.
              <br />
              <span className="hero-headline-accent">Understand.</span>
            </h2>
            <p className="lead-copy subcopy-dark">
              Find answers. Explore ideas. Discover what matters — without sifting through endless
              clutter.
            </p>
            <a href="#search" className="story-inline-link">
              <span>Explore Intelligent Search</span>
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </motion.div>

          <motion.div className="story-visual glass-frame-dark" {...reveal(0.1)}>
            <div className="story-search-preview">
              <div className="story-query-pill">
                <Search size={16} aria-hidden="true" />
                <span>How does passive timber cooling work in Nordic architecture?</span>
              </div>
              <div className="story-answer-card">
                <span className="story-answer-label">Grounded Synthesis</span>
                <p>
                  Thermal mass in cross-laminated timber combined with night-flush ventilation
                  stabilizes indoor temperatures while lowering embodied carbon.
                </p>
                <div className="story-source-dots">
                  <span>Saved Notes</span>
                  <span>Web Discovery</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Scene 4 — Meet HAYA */}
      <section id="story-haya" className="chapter-light story-scene">
        <div className="container story-split story-split-reverse">
          <motion.div className="story-copy" {...reveal(0)}>
            <p className="eyebrow eyebrow-light">Scene 04 &middot; HAYA Inside LAVRAY</p>
            <h2 className="display-chapter headline-light">
              Meet the intelligence inside LAVRAY.
            </h2>
            <p className="lead-copy subcopy-light">
              An assistant that understands your browsing context and helps you move beyond the
              ordinary — calm, integrated, and always under your oversight.
            </p>
            <a href="#haya" className="story-inline-link story-inline-link-dark">
              <span>See HAYA&rsquo;s four operating modes</span>
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </motion.div>

          <motion.div className="story-visual glass-frame-light" {...reveal(0.1)}>
            <div className="story-haya-compose">
              <div className="story-haya-tab">
                <span className="story-tab-dot" />
                <span>LAVRAY Browser Tab</span>
              </div>
              <div className="story-haya-card">
                <div className="story-haya-head">
                  <Sparkles size={15} aria-hidden="true" />
                  <span>HAYA &middot; Integrated Workspace</span>
                </div>
                <p>
                  Reads alongside your active page, synthesizes open tabs, and waits for your
                  confirmation before taking sensitive actions.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Scene 5 — A New Way to Browse */}
      <section id="story-browse" className="chapter-dark story-scene">
        <div className="container">
          <motion.div className="chapter-header-center" {...reveal(0)}>
            <p className="eyebrow eyebrow-dark">Scene 05 &middot; A New Way to Browse</p>
            <h2 className="display-chapter">One coherent browsing environment.</h2>
          </motion.div>

          <div className="story-pillars">
            {BROWSE_PILLARS.map((item, idx) => (
              <motion.div
                key={item.verb}
                className="story-pillar-row"
                {...reveal(idx * 0.05)}
              >
                <span className="story-pillar-verb">{item.verb}</span>
                <p className="story-pillar-line">{item.line}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Scene 6 — Privacy & Control */}
      <section id="story-privacy" className="chapter-light story-scene">
        <div className="container story-split">
          <motion.div className="story-copy" {...reveal(0)}>
            <p className="eyebrow eyebrow-light">Scene 06 &middot; Privacy &amp; Control</p>
            <h2 className="display-chapter headline-light">
              Your browser.
              <br />
              Your control.
            </h2>
            <p className="lead-copy subcopy-light">
              Privacy and security designed into the browsing experience — with clear permission
              boundaries, local-first options, and transparent controls.
            </p>
            <a href="#privacy" className="story-inline-link story-inline-link-dark">
              <span>Inspect Privacy &amp; VPN Architecture</span>
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </motion.div>

          <motion.div className="story-visual glass-frame-light" {...reveal(0.1)}>
            <div className="story-privacy-card">
              <div className="story-privacy-icon">
                <Lock size={20} aria-hidden="true" />
              </div>
              <h3>Built around explicit boundaries</h3>
              <p>
                Sandboxed rendering, filter-based ad &amp; tracker controls, ephemeral private
                sessions, and a bring-your-own-config WireGuard client.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export const ClosingCtaScene: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="story-closing" className="chapter-dark closing-cta-section">
      <div className="closing-ambient" aria-hidden="true" />
      <div className="container closing-inner">
        <motion.div
          className="closing-copy"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: EASE_APPLE }}
        >
          <div className="closing-brand-wrap">
            <BrandMark size="xl" showWordmark />
          </div>
          <h2 className="display-hero">
            Your next way to browse.
            <br />
            <span className="hero-headline-accent">Search Beyond.</span>
          </h2>
          <div className="hero-cta-group">
            <a href="#download" className="btn-primary">
              <span>Explore LAVRAY</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href="#haya" className="btn-glass">
              <Sparkles size={15} aria-hidden="true" />
              <span>Meet HAYA</span>
            </a>
          </div>
          <p className="hero-availability">
            Pre-Release Preview &middot; macOS, Windows &amp; Linux Targets
          </p>
        </motion.div>
      </div>
    </section>
  );
};
