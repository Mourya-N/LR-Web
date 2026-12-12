import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Lock, EyeOff, GlobeLock, Trash2, type LucideIcon } from 'lucide-react';

interface PrivacyControl {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  defaultEnabled: boolean;
}

const PRIVACY_CONTROLS: PrivacyControl[] = [
  {
    id: 'trackers',
    title: 'Tracker & Ad Request Filtering',
    description: 'Reduces cross-site tracking scripts before they load on visited pages.',
    icon: EyeOff,
    defaultEnabled: true,
  },
  {
    id: 'https',
    title: 'HTTPS-First Connections',
    description: 'Automatically upgrades supported requests to encrypted transport.',
    icon: GlobeLock,
    defaultEnabled: true,
  },
  {
    id: 'local',
    title: 'Local Session & History Control',
    description: 'Keep browsing history and site preferences under your direct control.',
    icon: Lock,
    defaultEnabled: true,
  },
  {
    id: 'sweep',
    title: 'One-Click Site Data Reset',
    description: 'Clear cookies, cached storage, and site permissions cleanly when needed.',
    icon: Trash2,
    defaultEnabled: false,
  },
];

export const PrivacyChapter: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [states, setStates] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(PRIVACY_CONTROLS.map((c) => [c.id, c.defaultEnabled]))
  );

  const toggle = (id: string) => {
    setStates((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="privacy" className="chapter-dark privacy-section">
      <div className="privacy-ambient" aria-hidden="true" />

      <div className="container privacy-grid">
        <motion.div
          className="privacy-copy"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow eyebrow-dark">Privacy Architecture</p>
          <h2 className="display-chapter">
            Your Browser.
            <br />
            Your Privacy.
          </h2>
          <p className="lead-copy subcopy-dark">
            Privacy in LAVRAY is designed as a quiet foundation, not an afterthought. Clear
            controls give you visibility into how pages connect and what stays on your device.
          </p>
          <p className="privacy-note">
            Built with transparent defaults and straightforward controls — no exaggerated promises,
            just respectful engineering.
          </p>
        </motion.div>

        <motion.div
          className="privacy-panel glass-panel"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="privacy-panel-header">
            <span className="privacy-panel-title">LAVRAY Privacy Controls</span>
            <span className="privacy-panel-badge">
              {Object.values(states).filter(Boolean).length} Active
            </span>
          </div>

          <div className="privacy-control-list">
            {PRIVACY_CONTROLS.map((ctrl) => {
              const Icon = ctrl.icon;
              const enabled = states[ctrl.id];
              return (
                <div key={ctrl.id} className="privacy-control-row">
                  <div className="privacy-control-icon">
                    <Icon size={17} aria-hidden />
                  </div>
                  <div className="privacy-control-text">
                    <span className="privacy-control-name">{ctrl.title}</span>
                    <span className="privacy-control-desc">{ctrl.description}</span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={enabled}
                    aria-label={`Toggle ${ctrl.title}`}
                    className={`privacy-switch ${enabled ? 'is-on' : ''}`}
                    onClick={() => toggle(ctrl.id)}
                  >
                    <span className="privacy-switch-thumb" />
                  </button>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
