import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Compass, Layers, Sparkles } from 'lucide-react';
import { LavrayBrowserWindow } from './mockups/LavrayBrowserWindow';

const PERSPECTIVES = [
  {
    id: 'search',
    label: 'Search & New Tab',
    icon: Compass,
    title: 'A quiet canvas built for immediate clarity.',
    description:
      'Every new tab opens to an uncluttered search surface — balancing instant navigation with refined glass depth.',
    mode: 'search' as const,
    showHaya: false,
  },
  {
    id: 'tabs',
    label: 'Focused Tabs',
    icon: Layers,
    title: 'Effortless spatial organization across every task.',
    description:
      'Clean tab geometry and restrained chrome keep your attention on the work in front of you, not on interface clutter.',
    mode: 'tabs' as const,
    showHaya: false,
  },
  {
    id: 'glass',
    label: 'Integrated Intelligence',
    icon: Sparkles,
    title: 'HAYA lives inside the browser, never in your way.',
    description:
      'Summon contextual assistance alongside any page with a single click, then tuck it away just as cleanly.',
    mode: 'search' as const,
    showHaya: true,
  },
];

export const BrowserReveal: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('search');
  const shouldReduceMotion = useReducedMotion();
  const active = PERSPECTIVES.find((p) => p.id === activeId) ?? PERSPECTIVES[0];

  return (
    <section id="browser" className="chapter-light browser-reveal-section">
      <div className="container">
        <motion.div
          className="chapter-header-center"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow eyebrow-light">The Browser</p>
          <h2 className="display-chapter headline-light">A New Perspective on Browsing.</h2>
          <p className="lead-copy subcopy-light">
            LAVRAY reimagines the desktop browser from the inside out — pairing calm editorial
            typography with translucent surfaces and native intelligence.
          </p>
        </motion.div>

        <div className="perspective-switcher" role="tablist" aria-label="Browser perspectives">
          {PERSPECTIVES.map((item) => {
            const Icon = item.icon;
            const isSelected = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`perspective-tab ${isSelected ? 'is-selected' : ''}`}
                onClick={() => setActiveId(item.id)}
              >
                <Icon size={16} aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="perspective-caption">
          <h3 className="display-sub">{active.title}</h3>
          <p>{active.description}</p>
        </div>

        <motion.div
          className="browser-reveal-stage"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <LavrayBrowserWindow activeMode={active.mode} showHaya={active.showHaya} />
        </motion.div>
      </div>
    </section>
  );
};
