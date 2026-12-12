import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Lock,
  EyeOff,
  GlobeLock,
  ShieldAlert,
  Filter,
  KeyRound,
  type LucideIcon,
} from 'lucide-react';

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
    title: 'Network Ad & Tracker Filtering',
    description:
      'EasyList-style filter parsing, cosmetic filtering, scriptlet injection, and per-site allowlists.',
    icon: Filter,
    defaultEnabled: true,
  },
  {
    id: 'agent-gate',
    title: 'Agent Permission Gates & Kill Switch',
    description:
      'Prompt-injection warnings, sensitive-action confirmation, and immediate CDP debugger detachment.',
    icon: ShieldAlert,
    defaultEnabled: true,
  },
  {
    id: 'https',
    title: 'Sandboxed Renderer & Process Isolation',
    description:
      'Electron context isolation, disabled renderer Node integration, web security, and Zod-validated IPC.',
    icon: GlobeLock,
    defaultEnabled: true,
  },
  {
    id: 'ephemeral',
    title: 'Ephemeral Private Sessions',
    description:
      'Private browsing sessions excluded from local history and optional cloud synchronization.',
    icon: EyeOff,
    defaultEnabled: true,
  },
];

const SECURITY_LAYERS = [
  {
    layer: 'Renderer & IPC Boundary',
    items: 'Context isolation · Sandboxed renderer · Disabled Node integration · Zod IPC validation',
  },
  {
    layer: 'AI Agent Guardrails',
    items: 'Prompt-injection detection · Sensitive-action gates · Emergency CDP kill switch · API key redaction',
  },
  {
    layer: 'Content & Site Trust',
    items: 'Site trust analyzer · Security audit logging · Blocked request counters · Streaming controls',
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

      <div className="container">
        <div className="privacy-grid">
          <motion.div
            className="privacy-copy"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow eyebrow-dark">Privacy, Security &amp; Trust</p>
            <h2 className="display-chapter">
              Your browser.
              <br />
              Your boundaries.
            </h2>
            <p className="lead-copy subcopy-dark">
              LAVRAY is designed with a security-conscious architecture, explicit permissions,
              privacy controls, and transparency around browser automation.
            </p>

            <div className="security-layers">
              {SECURITY_LAYERS.map((item) => (
                <div key={item.layer} className="security-layer-row">
                  <span className="security-layer-title">
                    <KeyRound size={13} aria-hidden="true" />
                    {item.layer}
                  </span>
                  <span className="security-layer-items">{item.items}</span>
                </div>
              ))}
            </div>

            <p className="privacy-note">
              Filter rules and private-session isolation reduce tracking exposure, though no browser
              can guarantee uninterrupted playback on every streaming service or block every tracker
              or malicious script.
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
              <span className="privacy-panel-title">
                <Lock size={15} aria-hidden="true" /> LAVRAY Boundary Controls
              </span>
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
      </div>
    </section>
  );
};
