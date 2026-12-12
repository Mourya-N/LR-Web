import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownToLine, ArrowRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { LavrayBrowserWindow } from './mockups/LavrayBrowserWindow';

const EASE_APPLE = [0.22, 1, 0.36, 1] as const;

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const browserScale = useTransform(scrollYProgress, [0, 0.8], [1, 0.96]);
  const browserY = useTransform(scrollYProgress, [0, 0.8], [0, 28]);

  return (
    <section id="hero" ref={heroRef} className="hero-section">
      {/* Subtle atmospheric lighting anchored to LAVRAY orb palette */}
      <div className="hero-atmosphere" aria-hidden="true">
        <div className="hero-glow hero-glow-violet" />
        <div className="hero-glow hero-glow-blue" />
        <div className="hero-glow hero-glow-orchid" />
      </div>

      <div className="container hero-inner">
        <motion.div
          className="hero-copy"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: EASE_APPLE }}
        >
          <div className="hero-brand-row">
            <BrandMark size="lg" showWordmark />
          </div>

          <p className="eyebrow hero-descriptor">An AI-Native, Privacy-First Browser</p>

          <h1 className="display-hero hero-headline">
            Search Beyond.
            <br />
            <span className="hero-headline-accent">Browse Smarter.</span>
          </h1>

          <p className="lead-copy hero-subcopy">
            A new way to search, explore, and experience the web — powered by intelligent browsing
            and designed around you.
          </p>

          <div className="hero-cta-group">
            <a href="#download" className="btn-primary">
              <ArrowDownToLine size={17} aria-hidden="true" />
              <span>Download LAVRAY</span>
            </a>
            <a href="#browser" className="btn-glass">
              <span>Discover the Experience</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>

          <p className="hero-availability">
            macOS &amp; Windows &middot; Early Preview Availability
          </p>
        </motion.div>

        <motion.div
          className="hero-stage"
          style={
            shouldReduceMotion
              ? undefined
              : {
                  scale: browserScale,
                  y: browserY,
                }
          }
          initial={shouldReduceMotion ? false : { opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE_APPLE }}
        >
          <div className="hero-stage-reflection" aria-hidden="true" />
          <LavrayBrowserWindow activeMode="search" showHaya />
        </motion.div>
      </div>
    </section>
  );
};
