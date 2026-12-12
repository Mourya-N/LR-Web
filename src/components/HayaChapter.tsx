import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles, FileText, GitCompare, ListChecks, ArrowUpRight } from 'lucide-react';

const HAYA_SCENARIOS = [
  {
    id: 'summarize',
    label: 'Summarize Page',
    icon: FileText,
    prompt: 'Distill the key architectural takeaways from this article.',
    responseTitle: 'Key Takeaways — Active Tab',
    points: [
      'Cross-laminated timber reduces structural mass by ~22% compared to poured concrete.',
      'Modular prefabrication shortened on-site assembly to 14 weeks.',
      'Triple-glazed facade louvers cut peak summer cooling demand.',
    ],
    contextTag: 'Reading: nordic-timber-review.org',
  },
  {
    id: 'compare',
    label: 'Compare Sources',
    icon: GitCompare,
    prompt: 'How do the two open spec sheets differ on battery efficiency?',
    responseTitle: 'Side-by-Side Comparison',
    points: [
      'Model A rates 18 hrs continuous playback with adaptive refresh.',
      'Model B prioritizes sustained peak brightness over idle draw.',
      'Both support USB-C PD fast charging to 50% in 28 minutes.',
    ],
    contextTag: 'Comparing 2 Open Tabs',
  },
  {
    id: 'organize',
    label: 'Structure Notes',
    icon: ListChecks,
    prompt: 'Turn my open research tabs into a clean reading brief.',
    responseTitle: 'Structured Reading Brief',
    points: [
      '1. Primary Material Studies — 2 open references grouped.',
      '2. Thermal Envelope Benchmarks — 1 specification PDF.',
      '3. Next Step: Export citations directly to your workspace.',
    ],
    contextTag: 'Workspace Synthesis',
  },
];

export const HayaChapter: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('summarize');
  const shouldReduceMotion = useReducedMotion();
  const scenario = HAYA_SCENARIOS.find((s) => s.id === selectedId) ?? HAYA_SCENARIOS[0];

  return (
    <section id="haya" className="chapter-dark haya-section">
      <div className="haya-ambient" aria-hidden="true" />

      <div className="container haya-grid">
        <motion.div
          className="haya-editorial"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow eyebrow-dark">HAYA Intelligence</p>
          <h2 className="display-chapter">
            Meet HAYA.
            <br />
            <span className="haya-subtitle-gradient">Your Browser, With Intelligence.</span>
          </h2>
          <p className="lead-copy subcopy-dark">
            HAYA is woven directly into LAVRAY — a calm, translucent workspace that understands the
            page you are reading and helps you synthesize, compare, and navigate without breaking
            your flow.
          </p>

          <div className="haya-scenario-list" role="tablist" aria-label="HAYA capabilities">
            {HAYA_SCENARIOS.map((item) => {
              const Icon = item.icon;
              const active = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`haya-scenario-btn ${active ? 'is-active' : ''}`}
                  onClick={() => setSelectedId(item.id)}
                >
                  <Icon size={16} aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          className="haya-workspace-stage"
          data-screenshot-slot="haya-ai-ui"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="haya-stage-shell glass-panel">
            {/* Background Browser Context */}
            <div className="haya-context-page">
              <div className="haya-context-bar">
                <span className="haya-context-dot" />
                <span className="haya-context-url">{scenario.contextTag}</span>
              </div>
              <div className="haya-context-lines" aria-hidden="true">
                <div className="skeleton-title" />
                <div className="skeleton-line w-90" />
                <div className="skeleton-line w-75" />
                <div className="skeleton-block" />
                <div className="skeleton-line w-85" />
                <div className="skeleton-line w-60" />
              </div>
            </div>

            {/* Floating HAYA Panel */}
            <div className="haya-floating-panel glass-panel">
              <div className="haya-panel-top">
                <span className="haya-panel-identity">
                  <Sparkles size={14} aria-hidden="true" />
                  <span>HAYA</span>
                </span>
                <span className="haya-panel-pill">Page Context</span>
              </div>

              <div className="haya-panel-prompt">{scenario.prompt}</div>

              <div className="haya-panel-answer">
                <div className="haya-answer-heading">
                  <span>{scenario.responseTitle}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </div>
                <ul className="haya-answer-list">
                  {scenario.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
