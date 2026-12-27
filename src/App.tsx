import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BreedDetailModal } from './components/BreedDetailModal';
import { BreedsSection } from './components/BreedsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import type { PigeonBreed } from './data/loftData';

export default function App() {
  const [selectedBreed, setSelectedBreed] = useState<PigeonBreed | null>(null);
  const [inquiryTopic, setInquiryTopic] = useState('');

  const scrollToSection = useCallback((id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleInquireTopic = useCallback(
    (topic: string) => {
      setSelectedBreed(null);
      setInquiryTopic(topic);
      scrollToSection('contact');
    },
    [scrollToSection]
  );

  return (
    <div className="min-h-screen bg-white text-[#1C1C1B]">
      <Navbar onGetInTouch={() => scrollToSection('contact')} />

      <main>
        <Hero
          onExplorePigeons={() => scrollToSection('pigeons')}
          onContactUs={() => scrollToSection('contact')}
        />
        <AboutSection />
        <BreedsSection onSelectBreed={(breed) => setSelectedBreed(breed)} />
        <GallerySection />
        <ServicesSection onRequestService={handleInquireTopic} />
        <ContactSection
          preselectedTopic={inquiryTopic}
          onClearTopic={() => setInquiryTopic('')}
        />
      </main>

      <Footer />

      <BreedDetailModal
        breed={selectedBreed}
        onClose={() => setSelectedBreed(null)}
        onInquire={handleInquireTopic}
      />
    </div>
  );
}
