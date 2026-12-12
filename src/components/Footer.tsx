import React from 'react';
import { BrandMark } from './BrandMark';

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <div className="footer-brand-left">
            <BrandMark size="sm" showWordmark />
            <span className="footer-enterprise">A Mourya Enterprise</span>
          </div>
          <p className="footer-tagline">Search Beyond. The browser that thinks with you.</p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="#hero">Overview</a>
          <a href="#browser">Browser</a>
          <a href="#haya">HAYA AI</a>
          <a href="#search">Search</a>
          <a href="#privacy">Privacy</a>
          <a href="#vpn">VPN</a>
          <a href="#dev">Dev Tools</a>
          <a href="#sync">Sync</a>
          <a href="#architecture">Architecture</a>
          <a href="#download">Download</a>
        </nav>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} LAVRAY Browser &middot; A Mourya Enterprise.</p>
          <p className="footer-status">
            An AI-Native, Privacy-First Browser &middot; Pre-release documentation
          </p>
        </div>
      </div>
    </footer>
  );
};
