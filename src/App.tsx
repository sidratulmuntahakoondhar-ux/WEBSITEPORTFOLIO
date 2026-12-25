import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { MarqueeStrip } from './components/MarqueeStrip';
import { Navbar } from './components/Navbar';
import { PortfolioManagerModal } from './components/PortfolioManagerModal';
import { PortfolioSection } from './components/PortfolioSection';
import { ServicesSection } from './components/ServicesSection';
import { VideoLightboxModal } from './components/VideoLightboxModal';
import { WhyChooseSection } from './components/WhyChooseSection';
import {
  DEFAULT_PORTFOLIO_ITEMS,
  SITE_CONFIG,
  type PortfolioItem,
} from './data/portfolio';

const STORAGE_KEY = 'nazar_muhammad_portfolio_v1';

function loadInitialPortfolio(): PortfolioItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO_ITEMS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return DEFAULT_PORTFOLIO_ITEMS;
  } catch {
    return DEFAULT_PORTFOLIO_ITEMS;
  }
}

export default function App() {
  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>(loadInitialPortfolio);
  const [activeLightboxItem, setActiveLightboxItem] = useState<PortfolioItem | null>(null);
  const [managerOpen, setManagerOpen] = useState(false);
  const [managerTargetId, setManagerTargetId] = useState<string | undefined>(undefined);
  const [selectedService, setSelectedService] = useState('');

  useEffect(() => {
    try {
      // Avoid persisting temporary blob URLs from local video file previews
      const persistable = portfolioItems.map((item) => ({
        ...item,
        videoUrl: item.videoUrl.startsWith('blob:') ? '' : item.videoUrl,
      }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persistable));
    } catch {
      // Ignore storage quota errors silently
    }
  }, [portfolioItems]);

  const handleOpenShowreel = () => {
    setActiveLightboxItem({
      id: '__showreel__',
      title: `${SITE_CONFIG.brandName} — Featured Showreel`,
      category: 'Cinematic Edits',
      format: '16:9 Widescreen',
      duration: '01:30',
      description:
        'Main portfolio showreel preview. Attach your YouTube, Vimeo, or MP4 reel URL inside src/data/portfolio.ts under SITE_CONFIG.showreelUrl.',
      thumbnail: SITE_CONFIG.heroBackgroundImage,
      videoUrl: SITE_CONFIG.showreelUrl,
    });
  };

  const handleOpenManager = (itemId?: string) => {
    setActiveLightboxItem(null);
    setManagerTargetId(itemId);
    setManagerOpen(true);
  };

  const handleResetDefaults = () => {
    setPortfolioItems(DEFAULT_PORTFOLIO_ITEMS);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#070707] text-[#F5F2EB]">
      <Navbar />

      <main>
        <Hero onOpenShowreel={handleOpenShowreel} />
        <MarqueeStrip />
        <AboutSection />
        <ServicesSection onSelectService={handleSelectService} />
        <PortfolioSection
          items={portfolioItems}
          onOpenItem={setActiveLightboxItem}
          onOpenManager={handleOpenManager}
        />
        <WhyChooseSection />
        <ContactSection selectedService={selectedService} />
      </main>

      <Footer />

      <VideoLightboxModal
        item={activeLightboxItem}
        onClose={() => setActiveLightboxItem(null)}
        onEditItem={(itemId) => handleOpenManager(itemId)}
      />

      <PortfolioManagerModal
        isOpen={managerOpen}
        initialItemId={managerTargetId}
        items={portfolioItems}
        onClose={() => setManagerOpen(false)}
        onSaveItems={setPortfolioItems}
        onResetDefaults={handleResetDefaults}
      />
    </div>
  );
}
