import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  MessageSquare,
  Sparkles,
  Bot,
  Hand,
  ArrowUpRight,
  ChevronDown,
  ShieldAlert,
  Cpu,
} from 'lucide-react';

interface HayaMode {
  id: 'ask' | 'assist' | 'agent' | 'takeover';
  label: string;
  tagline: string;
  description: string;
  contextUrl: string;
  contextStatus: string;
  prompt: string;
  responseTitle: string;
  points: string[];
  confirmationNote?: string;
}

const HAYA_MODES: HayaMode[] = [
  {
    id: 'ask',
    label: 'ASK',
    tagline: 'Fast answers without touching open tabs',
    description:
      'Ask direct questions, clarify concepts, and explore ideas in a clean side workspace without modifying any open browser tab.',
    contextUrl: 'Read-only · No tab mutations',
    contextStatus: 'Non-invasive',
    prompt: 'Explain the trade-offs between SQLite FTS5 and vector search for local notes.',
    responseTitle: 'ASK — Instant Knowledge',
    points: [
      'SQLite FTS5 gives deterministic, low-latency exact & prefix matching in-process.',
      'Semantic embeddings complement FTS5 when phrasing differs from saved keywords.',
      'Combining both in a hybrid ranker keeps local retrieval fast and predictable.',
    ],
  },
  {
    id: 'assist',
    label: 'ASSIST',
    tagline: 'Context-aware help on the active page',
    description:
      'Works directly from the webpage or selected text you are viewing to summarize, extract structured data, or compare open tabs.',
    contextUrl: 'Active Tab: nordic-timber-review.org',
    contextStatus: 'Page Context',
    prompt: 'Summarize structural findings and extract material specs from this page.',
    responseTitle: 'ASSIST — Active Page & Cross-Tab',
    points: [
      'Cross-laminated timber (CLT) reduced structural mass by ~22% in the case study.',
      'Prefabricated bays shortened on-site assembly to 14 weeks.',
      'Citation anchored to Section 3.2 of the active page.',
    ],
  },
  {
    id: 'agent',
    label: 'AGENT',
    tagline: 'Multi-step browser automation across live tabs',
    description:
      'Executes multi-step workflows across live Chromium tabs — navigating, clicking, typing, filling forms, scrolling, and verifying outcomes.',
    contextUrl: 'Live CDP Session · 3 steps executed',
    contextStatus: 'Autonomous Run',
    prompt: 'Collect the latest release notes from these 3 repository tabs into a brief.',
    responseTitle: 'AGENT — Execution Trace',
    points: [
      'Step 1: Navigated across 3 open release tabs and scrolled changelogs.',
      'Step 2: Extracted structured version, date, and breaking-change fields.',
      'Step 3: Verified completeness and compiled a cited markdown summary.',
    ],
  },
  {
    id: 'takeover',
    label: 'TAKEOVER',
    tagline: 'Human-in-the-loop pause, approval & handoff',
    description:
      'Pause autonomous execution at any moment, inspect the live state, approve or reject sensitive actions, or take direct control of the tab.',
    contextUrl: 'Paused at checkout-form · Awaiting approval',
    contextStatus: 'Human Gate',
    prompt: 'Draft the form submission and pause before clicking Submit.',
    responseTitle: 'TAKEOVER — Checkpoint & Handoff',
    points: [
      'Form fields populated and validated against page constraints.',
      'Execution paused prior to irreversible submission.',
      'Controls ready: Approve & Continue, Edit Manually, or Emergency Stop.',
    ],
    confirmationNote: 'Sensitive actions require explicit user confirmation before proceeding.',
  },
];

const EXTRA_CAPABILITIES = [
  'Cross-tab intelligence & multi-source research reports with citations',
  'Structured data extraction & proactive contextual suggestions',
  'Voice commands, dictation, and image/file attachments',
  'Profile-scoped persistent AI memory & memory checkpoints',
  'Recordable & replayable browser skills and scheduled browser jobs',
  'Per-session token & cost tracking across configured providers',
];

const PROVIDERS = [
  'Google Gemini',
  'OpenAI-Compatible',
  'Ollama (Local)',
  'vLLM',
  'llama.cpp',
];

const MODE_ICONS = {
  ask: MessageSquare,
  assist: Sparkles,
  agent: Bot,
  takeover: Hand,
};

export const HayaChapter: React.FC = () => {
  const [selectedMode, setSelectedMode] = useState<HayaMode['id']>('ask');
  const [detailsOpen, setDetailsOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const active = HAYA_MODES.find((m) => m.id === selectedMode) ?? HAYA_MODES[0];

  return (
    <section id="haya" className="chapter-dark haya-section">
      <div className="haya-ambient" aria-hidden="true" />

      <div className="container">
        <div className="haya-grid">
          <motion.div
            className="haya-editorial"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow eyebrow-dark">HAYA &mdash; HAYAGRIVA</p>
            <h2 className="display-chapter">
              Meet HAYA.
              <br />
              <span className="haya-subtitle-gradient">Your browser, with intelligence.</span>
            </h2>
            <p className="lead-copy subcopy-dark">
              HAYA brings AI into the browsing experience, helping you understand information, work
              across tabs, research topics, and automate browser tasks with human oversight.
            </p>

            <div className="haya-scenario-list" role="tablist" aria-label="HAYA operating modes">
              {HAYA_MODES.map((mode) => {
                const Icon = MODE_ICONS[mode.id];
                const isActive = mode.id === selectedMode;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`haya-scenario-btn ${isActive ? 'is-active' : ''}`}
                    onClick={() => setSelectedMode(mode.id)}
                  >
                    <Icon size={15} aria-hidden="true" />
                    <span>{mode.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="haya-mode-detail">
              <p className="haya-mode-tagline">{active.tagline}</p>
              <p className="haya-mode-desc">{active.description}</p>
            </div>
          </motion.div>

          <motion.div
            className="haya-workspace-stage"
            data-screenshot-slot="haya-ai-ui"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="haya-stage-shell glass-panel">
              <div className="haya-context-page">
                <div className="haya-context-bar">
                  <span className="haya-context-dot" />
                  <span className="haya-context-url">{active.contextUrl}</span>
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

              <div className="haya-floating-panel glass-panel">
                <div className="haya-panel-top">
                  <span className="haya-panel-identity">
                    <Sparkles size={14} aria-hidden="true" />
                    <span>HAYA &middot; {active.label}</span>
                  </span>
                  <span className="haya-panel-pill">{active.contextStatus}</span>
                </div>

                <div className="haya-panel-prompt">{active.prompt}</div>

                <div className="haya-panel-answer">
                  <div className="haya-answer-heading">
                    <span>{active.responseTitle}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </div>
                  <ul className="haya-answer-list">
                    {active.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  {active.confirmationNote && (
                    <div className="haya-confirmation-note">
                      <ShieldAlert size={14} aria-hidden="true" />
                      <span>{active.confirmationNote}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Expandable Capabilities & AI Provider Transparency */}
        <div className="haya-expandable-wrap">
          <button
            type="button"
            className="expand-toggle-btn glass-panel"
            aria-expanded={detailsOpen}
            onClick={() => setDetailsOpen((prev) => !prev)}
          >
            <span>Explore HAYA Capabilities &amp; Supported AI Providers</span>
            <ChevronDown
              size={17}
              className={`expand-chevron ${detailsOpen ? 'is-open' : ''}`}
              aria-hidden="true"
            />
          </button>

          {detailsOpen && (
            <div className="haya-details-panel glass-panel">
              <div className="haya-details-col">
                <h3 className="haya-details-title">Additional Capabilities</h3>
                <ul className="haya-details-list">
                  {EXTRA_CAPABILITIES.map((cap) => (
                    <li key={cap}>{cap}</li>
                  ))}
                </ul>
              </div>

              <div className="haya-details-col">
                <h3 className="haya-details-title">
                  <Cpu size={15} aria-hidden="true" />
                  Supported AI Providers
                </h3>
                <div className="provider-chips">
                  {PROVIDERS.map((p) => (
                    <span key={p} className="provider-chip">
                      {p}
                    </span>
                  ))}
                </div>
                <p className="provider-disclosure">
                  Provider availability, API configuration, and selected model capabilities affect
                  which features are available. Cloud AI requests are processed by the configured
                  provider and are not private by default; local inference requires a compatible
                  local runtime such as Ollama, vLLM, or llama.cpp.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
