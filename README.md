# LAVRAY — Official Browser Launch Website

**Search Beyond. Browse Smarter.**  
An AI-native, privacy-first browser product launch website built around the official LAVRAY visual identity.

## Tech Stack

- **React 18** + **TypeScript**
- **Vite 6**
- **Framer Motion** (with `prefers-reduced-motion` support)
- **Lucide Icons**
- Custom CSS design system (`src/styles/tokens.css`, `src/styles/global.css`, `src/styles/sections.css`)

## Project Structure

```text
├── index.html
├── public/
│   ├── assets/
│   │   ├── lavray-logo.jpg        # Official LAVRAY orb icon
│   │   └── lavray-wordmark.png    # Official LAVRAY gradient wordmark
│   ├── robots.txt
│   └── sitemap.xml
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── components/
    │   ├── BrandMark.tsx
    │   ├── Navbar.tsx
    │   ├── Hero.tsx
    │   ├── BrowserReveal.tsx
    │   ├── HayaChapter.tsx
    │   ├── BentoShowcase.tsx
    │   ├── PrivacyChapter.tsx
    │   ├── PersonalizationChapter.tsx
    │   ├── DownloadSection.tsx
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
- `npm run typecheck` — Run TypeScript type checking (`tsc --noEmit`)
- `npm run build` — Typecheck and build the production bundle into `dist/`
- `npm run preview` — Preview the production build locally

## Swapping in Real Product Screenshots

The interactive browser and HAYA AI mockups include `data-screenshot-slot` markers (`lavray-browser-ui` in `src/components/mockups/LavrayBrowserWindow.tsx` and `haya-ai-ui` in `src/components/HayaChapter.tsx`) so official screenshots can be dropped in cleanly when ready.
