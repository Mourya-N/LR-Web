import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Bell, Clock, Terminal } from 'lucide-react';
import { BrandMark } from './BrandMark';

const AppleIcon: React.FC = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
  </svg>
);

const WindowsIcon: React.FC = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M3 5.45L10.94 4.35V11.4H3V5.45ZM11.88 4.22L21 2.9V11.4H11.88V4.22ZM3 12.35H10.94V19.65L3 18.55V12.35ZM11.88 12.35H21V21.1L11.88 19.78V12.35Z" />
  </svg>
);

type Platform = 'macos' | 'windows' | 'linux';

export const DownloadSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [previewed, setPreviewed] = useState<Record<Platform, boolean>>({
    macos: false,
    windows: false,
    linux: false,
  });

  const handlePreviewToggle = (platform: Platform) => {
    setPreviewed((prev) => ({ ...prev, [platform]: !prev[platform] }));
  };

  return (
    <section id="download" className="chapter-dark download-section">
      <div className="download-ambient" aria-hidden="true" />

      <div className="container download-inner">
        <motion.div
          className="download-header"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="download-brand-orb">
            <BrandMark size="lg" showWordmark={false} />
          </div>
          <p className="eyebrow eyebrow-dark">Pre-Release Availability</p>
          <h2 className="display-chapter">Meet your next browser.</h2>
          <p className="lead-copy subcopy-dark">
            Explore LAVRAY, an AI-native browser designed to bring search, intelligence,
            privacy-conscious controls, and powerful productivity tools together.
          </p>
        </motion.div>

        <div className="download-cards download-cards-3">
          {/* macOS Card */}
          <motion.div
            className="download-card glass-panel"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="download-card-top">
              <div className="platform-icon-wrap">
                <AppleIcon />
              </div>
              <span className="availability-pill">
                <Clock size={13} aria-hidden="true" />
                Coming Soon
              </span>
            </div>

            <h3 className="display-sub">macOS</h3>
            <p className="download-card-desc">
              Apple Silicon (ARM64) &amp; Intel (x64) targets with Hardened Runtime build
              configuration.
            </p>

            <dl className="download-meta">
              <div>
                <dt>Installer Target</dt>
                <dd>DMG</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>Pre-release</dd>
              </div>
            </dl>

            <button
              type="button"
              className={`download-action-btn ${previewed.macos ? 'is-notified' : ''}`}
              onClick={() => handlePreviewToggle('macos')}
              aria-live="polite"
            >
              {previewed.macos ? (
                <>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>macOS Preview Selected (Local Demo)</span>
                </>
              ) : (
                <>
                  <Bell size={16} aria-hidden="true" />
                  <span>Preview Release Status &middot; macOS</span>
                </>
              )}
            </button>
          </motion.div>

          {/* Windows Card */}
          <motion.div
            className="download-card glass-panel"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="download-card-top">
              <div className="platform-icon-wrap">
                <WindowsIcon />
              </div>
              <span className="availability-pill">
                <Clock size={13} aria-hidden="true" />
                Coming Soon
              </span>
            </div>

            <h3 className="display-sub">Windows</h3>
            <p className="download-card-desc">
              Windows desktop build target configured for native Chromium rendering and glass UI.
            </p>

            <dl className="download-meta">
              <div>
                <dt>Installer Target</dt>
                <dd>NSIS</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>Pre-release</dd>
              </div>
            </dl>

            <button
              type="button"
              className={`download-action-btn ${previewed.windows ? 'is-notified' : ''}`}
              onClick={() => handlePreviewToggle('windows')}
              aria-live="polite"
            >
              {previewed.windows ? (
                <>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>Windows Preview Selected (Local Demo)</span>
                </>
              ) : (
                <>
                  <Bell size={16} aria-hidden="true" />
                  <span>Preview Release Status &middot; Windows</span>
                </>
              )}
            </button>
          </motion.div>

          {/* Linux Card */}
          <motion.div
            className="download-card glass-panel"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="download-card-top">
              <div className="platform-icon-wrap">
                <Terminal size={21} aria-hidden="true" />
              </div>
              <span className="availability-pill">
                <Clock size={13} aria-hidden="true" />
                Coming Soon
              </span>
            </div>

            <h3 className="display-sub">Linux</h3>
            <p className="download-card-desc">
              Linux desktop target packaged as a portable AppImage distribution.
            </p>

            <dl className="download-meta">
              <div>
                <dt>Installer Target</dt>
                <dd>AppImage</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>Pre-release</dd>
              </div>
            </dl>

            <button
              type="button"
              className={`download-action-btn ${previewed.linux ? 'is-notified' : ''}`}
              onClick={() => handlePreviewToggle('linux')}
              aria-live="polite"
            >
              {previewed.linux ? (
                <>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>Linux Preview Selected (Local Demo)</span>
                </>
              ) : (
                <>
                  <Bell size={16} aria-hidden="true" />
                  <span>Preview Release Status &middot; Linux</span>
                </>
              )}
            </button>
          </motion.div>
        </div>

        <p className="download-honest-note">
          Public installers for macOS, Windows, and Linux are not yet hosted. Verified release
          versions, checksums, notarization status, and direct download URLs will be published here
          once binaries ship. The buttons above are local preview interactions only and do not
          register an external mailing list.
        </p>
      </div>
    </section>
  );
};
