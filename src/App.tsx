import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { StudyMissionSection } from './components/StudyMissionSection';
import { AboutSection } from './components/AboutSection';
import { FeaturesSection } from './components/FeaturesSection';
import { ExhibitModal, ExhibitionSection } from './components/ExhibitionSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import type { ExhibitionItem } from './data/projectData';

export default function App() {
  const [selectedExhibit, setSelectedExhibit] = useState<ExhibitionItem | null>(null);

  useEffect(() => {
    if (!selectedExhibit) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setSelectedExhibit(null);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedExhibit]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0f172a]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <StudyMissionSection />
        <AboutSection />
        <FeaturesSection />
        <ExhibitionSection onSelectExhibit={setSelectedExhibit} />
        <ContactSection />
      </main>
      <Footer />
      <ExhibitModal exhibit={selectedExhibit} onClose={() => setSelectedExhibit(null)} />
    </div>
  );
}
