import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Cloud, KeyRound, Laptop, RefreshCw } from 'lucide-react';

const AUTH_PROVIDERS = ['Email & Password', 'Google OAuth', 'Microsoft OAuth', 'GitHub OAuth'];

const SYNC_FEATURES = [
  {
    icon: RefreshCw,
    title: 'Versioned Sync & Conflict Resolution',
    description:
      'Synchronize bookmarks, history, and browser settings across devices with deterministic version tracking.',
  },
  {
    icon: KeyRound,
    title: 'End-to-End Encrypted Sync Architecture',
    description:
      'Designed so synced payloads are encrypted before leaving your device; private browsing sessions remain excluded.',
  },
  {
    icon: Laptop,
    title: 'Device Management & Revocation',
    description:
      'Inspect linked devices and revoke active device sessions when rotating credentials or retiring hardware.',
  },
];

export const SyncChapter: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="sync" className="chapter-light sync-section">
      <div className="container">
        <motion.div
          className="chapter-header-center"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow eyebrow-light">LAVRAY Account &amp; Sync</p>
          <h2 className="display-chapter headline-light">Your browser experience, connected.</h2>
          <p className="lead-copy subcopy-light">
            Optional account and encrypted synchronization architecture designed to keep bookmarks,
            history, and settings aligned across your devices.
          </p>
        </motion.div>

        <div className="sync-grid">
          {SYNC_FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div key={feat.title} className="sync-card glass-panel-light">
                <div className="sync-card-icon">
                  <Icon size={18} aria-hidden="true" />
                </div>
                <h3 className="display-sub">{feat.title}</h3>
                <p>{feat.description}</p>
              </div>
            );
          })}
        </div>

        <div className="sync-footer-box glass-panel-light">
          <div className="sync-auth-row">
            <span className="sync-auth-label">
              <Cloud size={15} aria-hidden="true" />
              Supported Auth Flows:
            </span>
            <div className="sync-auth-chips">
              {AUTH_PROVIDERS.map((p) => (
                <span key={p} className="sync-auth-chip">
                  {p}
                </span>
              ))}
            </div>
          </div>
          <p className="sync-disclosure">
            Cloud sync is optional, disabled by default, and requires configured backend
            infrastructure (PostgreSQL &amp; Redis). OAuth providers and hosted account services
            depend on deployment configuration, and cryptographic implementation has not been
            presented as independently audited.
          </p>
        </div>
      </div>
    </section>
  );
};
