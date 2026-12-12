import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownToLine, ArrowRight, Sparkles } from 'lucide-react';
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

          <p className="eyebrow hero-descriptor">
            LAVRAY Browser &middot; An AI-Native, Privacy-First Browser
          </p>

          <h1 className="display-hero hero-headline">
            Search Beyond.
            <br />
            <span className="hero-headline-accent">The browser that thinks with you.</span>
          </h1>

          <p className="lead-copy hero-subcopy">
            An AI-native browser that brings intelligent search, autonomous browsing, privacy
            controls, powerful productivity tools, and a developer workbench into one experience.
          </p>

          <div className="hero-cta-group">
            <a href="#browser" className="btn-primary">
              <span>Explore LAVRAY</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href="#download" className="btn-glass">
              <ArrowDownToLine size={16} aria-hidden="true" />
              <span>Download LAVRAY</span>
            </a>
            <a href="#haya" className="btn-glass btn-subtle">
              <Sparkles size={15} aria-hidden="true" />
              <span>Meet HAYA</span>
            </a>
          </div>

          <p className="hero-availability">
            macOS, Windows &amp; Linux Targets &middot; Pre-Release Preview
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
