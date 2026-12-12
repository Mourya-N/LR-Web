import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { LavrayBrowserWindow } from './mockups/LavrayBrowserWindow';
import { ProductScreenshot } from './ProductScreenshot';

const EASE_APPLE = [0.22, 1, 0.36, 1] as const;

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const browserScale = useTransform(scrollYProgress, [0, 0.85], [1, 0.965]);
  const browserY = useTransform(scrollYProgress, [0, 0.85], [0, 24]);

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
            <BrandMark size="xl" showWordmark />
          </div>

          <p className="eyebrow hero-descriptor">An AI-Native, Privacy-First Browser</p>

          <h1 className="display-hero hero-headline">
            Search Beyond.
            <br />
            <span className="hero-headline-accent">The browser that thinks with you.</span>
          </h1>

          <p className="lead-copy hero-subcopy">
            An AI-native, privacy-first browser designed for a smarter way to explore the web.
          </p>

          <div className="hero-cta-group">
            <a href="#browser" className="btn-primary">
              <span>Explore LAVRAY</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href="#haya" className="btn-glass">
              <Sparkles size={15} aria-hidden="true" />
              <span>Meet HAYA</span>
            </a>
            <a href="#story-search" className="btn-glass btn-subtle">
              <span>Discover the Experience</span>
            </a>
          </div>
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
          initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.14, ease: EASE_APPLE }}
        >
          <div className="hero-stage-reflection" aria-hidden="true" />
          <div className="browser-liquid-bezel">
            <ProductScreenshot
              slotId="browser.workspace"
              priority
              fallback={<LavrayBrowserWindow activeMode="search" showHaya />}
            />
          </div>
          <p className="preview-disclaimer">
            Illustrative UI Preview &middot; Replaceable with official LAVRAY application capture
          </p>
        </motion.div>
      </div>
    </section>
  );
};
