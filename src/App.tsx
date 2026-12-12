import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrowserReveal } from './components/BrowserReveal';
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
        <Hero />
        <BrowserReveal />
        <HayaChapter />
        <SearchChapter />
        <BentoShowcase />
        <PrivacyChapter />
        <VpnChapter />
        <PersonalizationChapter />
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
