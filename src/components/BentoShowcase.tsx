import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Search, Sparkles, Lock, Image, Layers } from 'lucide-react';

export const BentoShowcase: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const cardMotion = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section id="features" className="chapter-dark bento-section">
      <div className="container">
        <motion.div className="chapter-header-center" {...cardMotion(0)}>
          <p className="eyebrow eyebrow-dark">Crafted Architecture</p>
          <h2 className="display-chapter">Designed for Flow, Not Noise.</h2>
          <p className="lead-copy subcopy-dark">
            Every surface in LAVRAY serves a clear purpose — combining fast search, native
            intelligence, and quiet personal space.
          </p>
        </motion.div>

        <div className="bento-grid">
          {/* Card 1: Wide Feature */}
          <motion.article className="bento-card bento-wide glass-panel" {...cardMotion(0.05)}>
            <div className="bento-card-content">
              <span className="bento-tag">
                <Search size={14} aria-hidden="true" />
                Intelligent Search
              </span>
              <h3 className="display-sub">Search that respects your intent.</h3>
              <p>
                A unified command and search bar built to take you straight to answers, open tabs,
                or deep web exploration without visual clutter.
              </p>
            </div>
            <div className="bento-visual bento-visual-search" aria-hidden="true">
              <div className="mini-omnibox">
                <Search size={14} />
                <span>lavray://search — quantum optics overview</span>
                <span className="mini-omnibox-key">Return</span>
              </div>
            </div>
          </motion.article>

          {/* Card 2: Tall Vertical Feature */}
          <motion.article className="bento-card bento-tall glass-panel" {...cardMotion(0.1)}>
            <div className="bento-card-content">
              <span className="bento-tag">
                <Sparkles size={14} aria-hidden="true" />
                HAYA AI
              </span>
              <h3 className="display-sub">Contextual help beside every page.</h3>
              <p>
                Ask questions grounded in what you are viewing. HAYA stays side-by-side so you
                never lose your place.
              </p>
            </div>
            <div className="bento-visual bento-visual-haya" aria-hidden="true">
              <div className="mini-haya-stack">
                <div className="mini-haya-chip">Summarize section</div>
                <div className="mini-haya-chip is-accent">Compare open tabs</div>
                <div className="mini-haya-chip">Extract key figures</div>
              </div>
            </div>
          </motion.article>

          {/* Card 3: Supporting Card */}
          <motion.article className="bento-card glass-panel" {...cardMotion(0.14)}>
            <div className="bento-card-content">
              <span className="bento-tag">
                <Layers size={14} aria-hidden="true" />
                Liquid Glass
              </span>
              <h3 className="display-sub">Depth with restraint.</h3>
              <p>
                Translucent toolbars and soft specular borders create clear hierarchy without
                distracting from web content.
              </p>
            </div>
          </motion.article>

          {/* Card 4: Supporting Card */}
          <motion.article className="bento-card glass-panel" {...cardMotion(0.18)}>
            <div className="bento-card-content">
              <span className="bento-tag">
                <Image size={14} aria-hidden="true" />
                Personal Space
              </span>
              <h3 className="display-sub">Your backdrop, your pace.</h3>
              <p>
                Upload custom New Tab imagery and tune readability so every session starts in an
                environment you chose.
              </p>
            </div>
          </motion.article>

          {/* Card 5: Wide Horizontal Feature */}
          <motion.article className="bento-card bento-wide glass-panel" {...cardMotion(0.22)}>
            <div className="bento-card-content">
              <span className="bento-tag">
                <Lock size={14} aria-hidden="true" />
                Privacy-First
              </span>
              <h3 className="display-sub">Built to keep your browsing yours.</h3>
              <p>
                Thoughtful defaults for tracker blocking, encrypted connections, and transparent
                controls — without selling your attention.
              </p>
            </div>
            <div className="bento-visual bento-visual-privacy" aria-hidden="true">
              <div className="mini-privacy-pills">
                <span>Tracker Blocking</span>
                <span>HTTPS-First</span>
                <span>Clear Site Data</span>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
};
