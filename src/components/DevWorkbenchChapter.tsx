import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Send, Braces, Crosshair, Server, type LucideIcon } from 'lucide-react';

interface DevTool {
  id: 'api' | 'json' | 'dom' | 'mcp';
  label: string;
  icon: LucideIcon;
  headline: string;
  bullets: string[];
  codeHeader: string;
  codeLines: string[];
  note?: string;
}

const DEV_TOOLS: DevTool[] = [
  {
    id: 'api',
    label: 'API Composer',
    icon: Send,
    headline: 'HTTP request testing with environment variables & SSRF protection.',
    bullets: [
      'Compose GET, POST, PUT, and DELETE requests directly inside the browser.',
      'Use {{var}} interpolation across headers, query params, and bodies.',
      'Built-in SSRF protection guards against unintended local-network probes.',
    ],
    codeHeader: 'POST {{api_base}}/v1/search/query',
    codeLines: [
      'Authorization: Bearer {{lavray_token}}',
      'Content-Type: application/json',
      '',
      '{ "query": "sqlite fts5", "limit": 10 }',
    ],
  },
  {
    id: 'json',
    label: 'JSON Tree Viewer',
    icon: Braces,
    headline: 'Inspect structured payloads with tree flattening & JSONPath search.',
    bullets: [
      'Flatten deeply nested responses for rapid scanning.',
      'Filter keys and values with live JSONPath expressions.',
      'Tested handling of large datasets up to 50,000 nodes.',
    ],
    codeHeader: 'JSONPath: $.results[?(@.score > 0.8)].title',
    codeLines: [
      '0: "WebContentsView Isolation Architecture"',
      '1: "Hybrid FTS5 + Semantic Ranking Notes"',
      '2: "WireGuard Split Tunneling Reference"',
    ],
    note: 'Tested up to 50,000 nodes; actual responsiveness depends on payload shape and hardware.',
  },
  {
    id: 'dom',
    label: 'DOM & CSS Inspector',
    icon: Crosshair,
    headline: 'Live CDP element picker & computed style inspection.',
    bullets: [
      'Select any element on the active Chromium tab via Chrome DevTools Protocol.',
      'Inspect computed box model, typography, color, and layout properties.',
      'Iterate on page structure without leaving your workspace.',
    ],
    codeHeader: 'CDP DOM.getBoxModel · <section#hero>',
    codeLines: [
      'display: block · position: relative',
      'padding: 88px 0px 72px',
      'backdrop-filter: blur(22px) saturate(165%)',
    ],
  },
  {
    id: 'mcp',
    label: 'Local MCP Server',
    icon: Server,
    headline: 'Model Context Protocol bridge for external AI clients.',
    bullets: [
      'Expose permission-controlled browser tools over a local MCP server.',
      'Protected by bearer token authentication and explicit tool gates.',
      'Connect external MCP-compatible clients to your LAVRAY workspace.',
    ],
    codeHeader: 'MCP Server · Bearer Auth Enabled',
    codeLines: [
      'Transport: Local HTTP/stdio · Auth: Bearer Token',
      'Tools: [read_active_tab, query_fts5, run_composer]',
      'Policy: Explicit permission gate per sensitive tool',
    ],
  },
];

export const DevWorkbenchChapter: React.FC = () => {
  const [activeToolId, setActiveToolId] = useState<DevTool['id']>('api');
  const shouldReduceMotion = useReducedMotion();
  const tool = DEV_TOOLS.find((t) => t.id === activeToolId) ?? DEV_TOOLS[0];

  return (
    <section id="dev" className="chapter-light dev-section">
      <div className="container">
        <motion.div
          className="chapter-header-center"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow eyebrow-light">Built-in Developer Workbench</p>
          <h2 className="display-chapter headline-light">
            Your browser. Your developer workspace.
          </h2>
          <p className="lead-copy subcopy-light">
            LAVRAY brings practical developer utilities into the browser, reducing the need to
            constantly switch between separate API clients, JSON formatters, and inspection tools.
          </p>
        </motion.div>

        <div className="dev-workbench-shell glass-panel-light">
          <div className="dev-tool-tabs" role="tablist" aria-label="Developer workbench tools">
            {DEV_TOOLS.map((t) => {
              const Icon = t.icon;
              const isSelected = t.id === activeToolId;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`perspective-tab ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => setActiveToolId(t.id)}
                >
                  <Icon size={15} aria-hidden="true" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>

          <div className="dev-workbench-grid">
            <div className="dev-workbench-info">
              <h3 className="display-sub">{tool.headline}</h3>
              <ul className="dev-bullets">
                {tool.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              {tool.note && <p className="dev-note">{tool.note}</p>}
            </div>

            <div className="dev-workbench-console">
              <div className="dev-console-header">{tool.codeHeader}</div>
              <pre className="dev-console-body">
                <code>{tool.codeLines.join('\n')}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
