import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrowserReveal } from './components/BrowserReveal';
import { CinematicStory, ClosingCtaScene } from './components/CinematicStory';
import { HayaChapter } from './components/HayaChapter';
import { SearchChapter } from './components/SearchChapter';
import { BentoShowcase } from './components/BentoShowcase';
import { PrivacyChapter } from './components/PrivacyChapter';
import { VpnChapter } from './components/VpnChapter';
import { PersonalizationChapter } from './components/PersonalizationChapter';
import { DevWorkbenchChapter } from './components/DevWorkbenchChapter';
import { SyncChapter } from './components/SyncChapter';
import { ArchitectureChapter } from './components/ArchitectureChapter';
import { DownloadSection } from './components/DownloadSection';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  return (
    <>
      <a href="#main-content" className="sr-only">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        {/* Cinematic 8-Scene Product Introduction */}
        <Hero />
        <BrowserReveal />
        <CinematicStory />
        <PersonalizationChapter />
        <ClosingCtaScene />

        {/* Dedicated Technical & Feature Deep-Dive Sections */}
        <div className="deep-dive-divider" aria-label="Technical feature specifications">
          <div className="container">
            <p className="eyebrow eyebrow-dark">Platform Deep Dive &amp; Specifications</p>
          </div>
        </div>

        <HayaChapter />
        <SearchChapter />
        <BentoShowcase />
        <PrivacyChapter />
        <VpnChapter />
        <DevWorkbenchChapter />
        <SyncChapter />
        <ArchitectureChapter />
        <DownloadSection />
      </main>
      <Footer />
    </>
  );
};

export default App;
