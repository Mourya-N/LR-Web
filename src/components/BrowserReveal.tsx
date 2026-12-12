import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { Compass, Search, Sparkles, ShieldCheck } from 'lucide-react';
import { LavrayBrowserWindow } from './mockups/LavrayBrowserWindow';

interface RevealStage {
  id: 'workspace' | 'search' | 'haya' | 'boundaries';
  step: string;
  label: string;
  title: string;
  description: string;
  mode: 'search' | 'tabs' | 'glass';
  showHaya: boolean;
  emphasizeSearch: boolean;
  privacyHighlight: boolean;
  icon: typeof Compass;
}

const STAGES: RevealStage[] = [
  {
    id: 'workspace',
    step: '01',
    label: 'Complete Workspace',
    title: 'A quiet canvas built for immediate clarity.',
    description:
      'Every new tab opens to an uncluttered browser workspace — pairing native speed with restrained Liquid Glass chrome.',
    mode: 'tabs',
    showHaya: false,
    emphasizeSearch: false,
    privacyHighlight: false,
    icon: Compass,
  },
  {
    id: 'search',
    step: '02',
    label: 'Search Beyond',
    title: 'The search bar becomes your command surface.',
    description:
      'Combine saved personal knowledge, web discovery, and grounded synthesis from one focused bar.',
    mode: 'search',
    showHaya: false,
    emphasizeSearch: true,
    privacyHighlight: false,
    icon: Search,
  },
  {
    id: 'haya',
    step: '03',
    label: 'HAYA Inside',
    title: 'Intelligence appears right inside the browser.',
    description:
      'HAYA opens beside your active tab to clarify, compare, and assist without pulling you into a separate app.',
    mode: 'glass',
    showHaya: true,
    emphasizeSearch: false,
    privacyHighlight: false,
    icon: Sparkles,
  },
  {
    id: 'boundaries',
    step: '04',
    label: 'Calm Control',
    title: 'Returns to a clean, boundary-aware presentation.',
    description:
      'Built-in privacy controls, sandboxed rendering, and explicit permissions stay quietly active in the background.',
    mode: 'search',
    showHaya: false,
    emphasizeSearch: false,
    privacyHighlight: true,
    icon: ShieldCheck,
  },
];

export const BrowserReveal: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [manualLock, setManualLock] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 960px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const enableScrollDrive = isDesktop && !shouldReduceMotion;

  const frameScale = useTransform(scrollYProgress, [0, 0.25, 0.85, 1], [0.93, 1, 1, 0.98]);
  const frameRotateX = useTransform(scrollYProgress, [0, 0.28, 1], [5, 0, 0]);
  const frameY = useTransform(scrollYProgress, [0, 0.25, 1], [18, 0, 0]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (!enableScrollDrive || manualLock) return;
    if (latest < 0.26) setActiveIdx(0);
    else if (latest < 0.54) setActiveIdx(1);
    else if (latest < 0.8) setActiveIdx(2);
    else setActiveIdx(3);
  });

  const handleManualSelect = (idx: number) => {
    setManualLock(true);
    setActiveIdx(idx);
    window.setTimeout(() => setManualLock(false), 1800);
  };

  const active = STAGES[activeIdx] ?? STAGES[0];

  return (
    <section id="browser" className="chapter-light browser-reveal-section">
      <div className="container">
        <div className="chapter-header-center">
          <p className="eyebrow eyebrow-light">Scene 02 &middot; Product Reveal</p>
          <h2 className="display-chapter headline-light">A New Perspective on Browsing.</h2>
          <p className="lead-copy subcopy-light">
            Scroll to watch LAVRAY evolve from a clean desktop canvas into search, integrated HAYA
            intelligence, and calm boundary-aware control.
          </p>
        </div>
      </div>

      <div
        ref={trackRef}
        className={`browser-reveal-track ${enableScrollDrive ? 'is-scroll-driven' : ''}`}
      >
        <div className="browser-reveal-sticky">
          <div className="container">
            <div className="perspective-switcher" role="tablist" aria-label="Browser reveal stages">
              {STAGES.map((stage, idx) => {
                const Icon = stage.icon;
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`perspective-tab ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => handleManualSelect(idx)}
                  >
                    <Icon size={15} aria-hidden="true" />
                    <span>
                      {stage.step} &middot; {stage.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="perspective-caption" aria-live="polite">
              <h3 className="display-sub">{active.title}</h3>
              <p>{active.description}</p>
            </div>

            <motion.div
              className="browser-reveal-stage"
              style={
                enableScrollDrive
                  ? {
                      scale: frameScale,
                      rotateX: frameRotateX,
                      y: frameY,
                      transformPerspective: 1400,
                    }
                  : undefined
              }
            >
              <LavrayBrowserWindow
                activeMode={active.mode}
                showHaya={active.showHaya}
                emphasizeSearch={active.emphasizeSearch}
                privacyHighlight={active.privacyHighlight}
              />
            </motion.div>

            <p className="reveal-disclaimer">
              Illustrative UI Preview &middot; Replaceable with official LAVRAY application capture
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
