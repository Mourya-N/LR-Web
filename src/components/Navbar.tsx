import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowDownToLine } from 'lucide-react';
import { BrandMark } from './BrandMark';

const NAV_LINKS = [
  { label: 'Overview', href: '#hero' },
  { label: 'Browser', href: '#browser' },
  { label: 'HAYA AI', href: '#haya' },
  { label: 'Search', href: '#search' },
  { label: 'Privacy', href: '#privacy' },
  { label: 'VPN', href: '#vpn' },
  { label: 'Dev Tools', href: '#dev' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState('#hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const sections = NAV_LINKS.map((l) => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveHash(`#${sections[i]}`);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header className={`nav-wrapper ${scrolled ? 'nav-scrolled' : ''}`}>
      <nav className="nav-pill nav-liquid-glass" aria-label="Primary navigation">
        <a href="#hero" className="nav-brand" aria-label="LAVRAY Browser Home">
          <BrandMark size="nav" showWordmark />
        </a>

        <ul className="nav-links" role="list">
          {NAV_LINKS.map((link) => {
            const isActive = activeHash === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`nav-link ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="nav-actions">
          <a href="#download" className="nav-cta">
            <ArrowDownToLine size={15} aria-hidden="true" />
            <span>Download</span>
          </a>

          <button
            type="button"
            className="nav-mobile-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="mobile-drawer glass-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <ul className="mobile-drawer-links" role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="mobile-drawer-link"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#download"
            className="btn-primary mobile-drawer-cta"
            onClick={() => setMobileOpen(false)}
          >
            <ArrowDownToLine size={16} aria-hidden="true" />
            <span>Download LAVRAY</span>
          </a>
        </div>
      )}
    </header>
  );
};
