import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Network, Key, ShieldCheck, Activity, Clock } from 'lucide-react';

const ADAPTERS = [
  {
    id: 'cli',
    label: 'WireGuard CLI Adapter',
    detail:
      'Import and validate standard .conf profiles with OS-backed private key encryption, favorites, auto-reconnect, sleep/wake recovery, and latency checks (requires compatible local WireGuard tooling).',
  },
  {
    id: 'macos',
    label: 'macOS System VPN Adapter',
    detail:
      'Connect through an existing supported macOS System VPN profile with trusted/untrusted network policies, split tunneling, and optional macOS PF firewall integration.',
  },
];

const LEAK_SHIELDS = [
  'IPv6 leak inspection & protection',
  'DNS protection & leak audit diagnostics',
  'WebRTC IP handling policy',
  'Browser-layer kill switch',
  'Device registration & revocation APIs',
  'Self-hosted WireGuard blueprint',
];

export const VpnChapter: React.FC = () => {
  const [adapterId, setAdapterId] = useState<'cli' | 'macos'>('cli');
  const shouldReduceMotion = useReducedMotion();
  const activeAdapter = ADAPTERS.find((a) => a.id === adapterId) ?? ADAPTERS[0];

  return (
    <section id="vpn" className="chapter-dark vpn-section">
      <div className="vpn-ambient" aria-hidden="true" />

      <div className="container">
        <div className="vpn-grid">
          <motion.div
            className="vpn-copy"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow eyebrow-dark">
              Built-in WireGuard VPN Client &amp; Leak Shield
            </p>
            <h2 className="display-chapter">A VPN client built into your browser.</h2>
            <p className="lead-copy subcopy-dark">
              <strong>Bring Your Own Configuration. Self-Hosted Ready.</strong> LAVRAY includes
              WireGuard VPN client functionality, secure profile management, and browser-layer leak
              protection for users who want direct control over their own VPN connections.
            </p>

            <div className="vpn-status-banner glass-panel">
              <Clock size={16} aria-hidden="true" />
              <span>Hosted LAVRAY VPN Infrastructure &mdash; Coming Soon</span>
            </div>

            <p className="vpn-disclosure">
              LAVRAY currently has no hosted public VPN exit servers. Connect using your own
              WireGuard <code>.conf</code>, a self-hosted WireGuard server, a compatible external
              provider configuration, or a supported macOS System VPN profile. Note that the
              browser-layer kill switch is not equivalent to a system-wide VPN kill switch, and
              OS-level tunnel execution, handshake validation, and leak tests depend on your local
              setup.
            </p>
          </motion.div>

          <motion.div
            className="vpn-panel glass-panel"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="vpn-panel-header">
              <span className="vpn-panel-title">
                <Network size={16} aria-hidden="true" />
                WireGuard Client &amp; Leak Shield
              </span>
              <span className="vpn-byoc-pill">BYOC / Self-Hosted</span>
            </div>

            <div className="vpn-adapter-tabs" role="tablist" aria-label="VPN adapters">
              {ADAPTERS.map((ad) => (
                <button
                  key={ad.id}
                  type="button"
                  role="tab"
                  aria-selected={ad.id === adapterId}
                  className={`vpn-adapter-btn ${ad.id === adapterId ? 'is-active' : ''}`}
                  onClick={() => setAdapterId(ad.id as 'cli' | 'macos')}
                >
                  {ad.label}
                </button>
              ))}
            </div>

            <p className="vpn-adapter-detail">{activeAdapter.detail}</p>

            <div className="vpn-shield-grid">
              {LEAK_SHIELDS.map((item) => (
                <div key={item} className="vpn-shield-item">
                  <ShieldCheck size={14} aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="vpn-footer-meta">
              <span>
                <Key size={13} aria-hidden="true" /> OS-backed key storage
              </span>
              <span>
                <Activity size={13} aria-hidden="true" /> Profile import, export &amp; latency check
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
