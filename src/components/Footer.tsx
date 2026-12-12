import React from 'react';
import { BrandMark } from './BrandMark';

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <BrandMark size="sm" showWordmark />
          <p className="footer-tagline">Search Beyond. Browse Smarter.</p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="#hero">Overview</a>
          <a href="#browser">Browser</a>
          <a href="#haya">HAYA AI</a>
          <a href="#features">Features</a>
          <a href="#privacy">Privacy</a>
          <a href="#personalization">Personalize</a>
          <a href="#download">Download</a>
        </nav>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} LAVRAY. All rights reserved.</p>
          <p className="footer-status">An AI-Native, Privacy-First Browser</p>
        </div>
      </div>
    </footer>
  );
};
