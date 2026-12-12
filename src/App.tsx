import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrowserReveal } from './components/BrowserReveal';
import { HayaChapter } from './components/HayaChapter';
import { BentoShowcase } from './components/BentoShowcase';
import { PrivacyChapter } from './components/PrivacyChapter';
import { PersonalizationChapter } from './components/PersonalizationChapter';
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
        <BentoShowcase />
        <PrivacyChapter />
        <PersonalizationChapter />
        <DownloadSection />
      </main>
      <Footer />
    </>
  );
};

export default App;
