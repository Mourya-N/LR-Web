import React, { useState } from 'react';
import { ChevronDown, Layers, Cpu, Database, Server } from 'lucide-react';

const ARCH_LAYERS = [
  {
    icon: Layers,
    title: 'Desktop Shell & Rendering',
    stack: 'Electron · Chromium · Native WebContentsView Tabs · React UI · TypeScript',
    detail:
      'Multi-process Chromium rendering inside native WebContentsView tabs, paired with a React + TypeScript interface and Zod-validated IPC.',
  },
  {
    icon: Database,
    title: 'Local Knowledge & Search',
    stack: 'SQLite · SQLite FTS5 · Controlled Web Crawler',
    detail:
      'In-process SQLite storage and FTS5 full-text indexing for saved pages, bookmarks, and local search utilities.',
  },
  {
    icon: Cpu,
    title: 'Intelligence & Automation',
    stack: 'Gemini · OpenAI-Compatible · Ollama · vLLM · llama.cpp · CDP',
    detail:
      'Provider-agnostic AI adapters and Chrome DevTools Protocol automation guarded by permission gates and emergency detachment.',
  },
  {
    icon: Server,
    title: 'Optional Cloud & Self-Hosted Infrastructure',
    stack: 'PostgreSQL · Redis · Encrypted Sync · WireGuard Blueprint',
    detail:
      'Optional backend services for account auth, versioned encrypted sync, and self-hosted crawler or WireGuard deployments.',
  },
];

export const ArchitectureChapter: React.FC = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="architecture" className="chapter-dark architecture-section">
      <div className="container">
        <div className="architecture-banner glass-panel">
          <div className="architecture-header">
            <div>
              <p className="eyebrow eyebrow-dark">Inside LAVRAY</p>
              <h2 className="display-sub architecture-title">
                Technical Architecture &mdash; The Engine Behind LAVRAY
              </h2>
              <p className="architecture-subtitle">
                Built on Electron, Chromium WebContentsView, React, TypeScript, SQLite, AI provider
                adapters, CDP automation, and optional PostgreSQL + Redis cloud services.
              </p>
            </div>

            <button
              type="button"
              className="expand-toggle-btn"
              aria-expanded={expanded}
              onClick={() => setExpanded((prev) => !prev)}
            >
              <span>{expanded ? 'Hide Architecture' : 'Inspect Architecture'}</span>
              <ChevronDown
                size={17}
                className={`expand-chevron ${expanded ? 'is-open' : ''}`}
                aria-hidden="true"
              />
            </button>
          </div>

          {expanded && (
            <div className="architecture-grid">
              {ARCH_LAYERS.map((layer) => {
                const Icon = layer.icon;
                return (
                  <div key={layer.title} className="architecture-card">
                    <div className="architecture-card-head">
                      <Icon size={16} aria-hidden="true" />
                      <h3>{layer.title}</h3>
                    </div>
                    <p className="architecture-stack">{layer.stack}</p>
                    <p className="architecture-detail">{layer.detail}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
