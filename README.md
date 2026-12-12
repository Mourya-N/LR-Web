# LAVRAY Browser — Official Launch Website (`LR-Web`)

**Search Beyond. The browser that thinks with you.**  
An AI-native, privacy-first browser product launch website built around the official **LAVRAY** visual identity — **A Mourya Enterprise**.

## Tech Stack

- **React 18** + **TypeScript**
- **Vite 6**
- **Framer Motion** (with `prefers-reduced-motion` support and desktop scroll-driven reveals)
- **Lucide Icons**
- **Node Test Runner** (`node --test`) for OS detection unit tests
- Custom Liquid Glass CSS design system (`src/styles/tokens.css`, `src/styles/global.css`, `src/styles/sections.css`)

## Project Structure

```text
├── index.html
├── public/
│   ├── assets/
│   │   ├── lavray-logo.jpg        # Official LAVRAY orb icon
│   │   └── lavray-wordmark.png    # Official LAVRAY gradient wordmark
│   ├── robots.txt
│   └── sitemap.xml
├── tests/
│   └── osDetection.test.mjs       # Unit tests for client-side OS & arch detection
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── hooks/
    │   └── useOperatingSystem.ts
    ├── utils/
    │   └── osDetection.ts
    ├── components/
    │   ├── BrandMark.tsx
    │   ├── Navbar.tsx
    │   ├── Hero.tsx
    │   ├── BrowserReveal.tsx        # 4-stage scroll-driven browser reveal
    │   ├── CinematicStory.tsx       # Scenes 3-6 & Scene 8 closing CTA
    │   ├── HayaChapter.tsx          # HAYA (HAYAGRIVA) 4 modes & providers
    │   ├── SearchChapter.tsx        # Hybrid FTS5 + discovery search demo
    │   ├── BentoShowcase.tsx
    │   ├── PrivacyChapter.tsx       # Security boundaries & tracker controls
    │   ├── VpnChapter.tsx           # Built-in WireGuard VPN client & Leak Shield
    │   ├── PersonalizationChapter.tsx
    │   ├── DevWorkbenchChapter.tsx  # API Composer, JSON Viewer, DOM/CSS, Local MCP
    │   ├── SyncChapter.tsx          # Account & encrypted sync architecture
    │   ├── ArchitectureChapter.tsx  # Inside LAVRAY expandable stack
    │   ├── DownloadSection.tsx      # OS-aware pre-release platform cards
    │   ├── Footer.tsx
    │   └── mockups/
    │       └── LavrayBrowserWindow.tsx
    └── styles/
        ├── tokens.css
        ├── global.css
        └── sections.css
```

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start the local Vite development server
- `npm test` — Run OS & architecture detection unit tests (`tests/osDetection.test.mjs`)
- `npm run typecheck` — Run TypeScript type checking (`tsc --noEmit`)
- `npm run build` — Typecheck and build the production bundle into `dist/`
- `npm run preview` — Preview the production build locally

## Key Behaviors & Disclosures

- **OS-Aware Download Presentation**: `detectOperatingSystem()` and `useOperatingSystem()` detect `macOS` (with `ARM64` / `x64` hints), `Windows`, `Linux`, `iOS`, `Android`, or `unknown` locally in the browser without transmitting platform data. Desktop platforms remain selectable manually, mobile visitors receive a desktop-only notice, and all platforms retain honest **Coming Soon / Pre-release** status until verified installers are hosted.
- **Swapping in Real Product Screenshots**: The interactive browser and HAYA AI mockups include `data-screenshot-slot` markers (`lavray-browser-ui` in `src/components/mockups/LavrayBrowserWindow.tsx` and `haya-ai-ui` in `src/components/HayaChapter.tsx`) so official screenshots can be dropped in cleanly when ready.
