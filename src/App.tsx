import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { GLOW_THEMES, type GlowTheme, type LuxuryMediaItem } from './data/collection';
import { useYouTubeAudio } from './hooks/useYouTubeAudio';
import { MovingSquaresCanvas } from './components/MovingSquaresCanvas';
import { CustomCursor } from './components/CustomCursor';
import { LoaderAndEnter } from './components/LoaderAndEnter';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { ScrollStorySection } from './components/ScrollStorySection';
import { JewelleryGallery } from './components/JewelleryGallery';
import { CarryCollection } from './components/CarryCollection';
import { GlowSelectorSection } from './components/GlowSelectorSection';
import { TryOnTeaserSection } from './components/TryOnTeaserSection';
import { JoinCircleSection } from './components/JoinCircleSection';
import { FooterSection } from './components/FooterSection';
import { ProductLightbox } from './components/ProductLightbox';

export default function App() {
  const [entered, setEntered] = useState(false);
  const [activeGlow, setActiveGlow] = useState<GlowTheme>(GLOW_THEMES[0]);
  const [lightboxItem, setLightboxItem] = useState<LuxuryMediaItem | null>(null);
  const [reservedIds, setReservedIds] = useState<string[]>([]);

  const { containerRef, isPlaying, startWithSound, toggleSound } = useYouTubeAudio();

  // Sync live glow CSS variables across entire site
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--glow', activeGlow.hex);
    root.style.setProperty('--glow-rgb', activeGlow.rgb);
    root.style.setProperty('--glow-contrast', activeGlow.contrastText);
  }, [activeGlow]);

  // Initialize Lenis smooth scroll after entering (respecting reduced-motion)
  useEffect(() => {
    if (!entered) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [entered]);

  const handleEnter = (withSound: boolean) => {
    setEntered(true);
    if (withSound) {
      startWithSound();
    }
  };

  const handleToggleReserve = (id: string) => {
    setReservedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="relative min-h-screen bg-[#07040d] text-[#f3eeff]">
      {/* Hidden Off-screen YouTube IFrame Player Container */}
      <div
        ref={containerRef}
        aria-hidden="true"
        className="fixed -left-[9999px] -top-[9999px] w-px h-px overflow-hidden pointer-events-none"
      />

      {/* Signature Fixed Moving Squares & Twinkling Diamond Dust Canvas */}
      <MovingSquaresCanvas glowHex={activeGlow.hex} glowRgb={activeGlow.rgb} />

      {/* Custom Diamond Cursor (Desktop Fine Pointer Only) */}
      <CustomCursor />

      {/* Loader (000 -> 100) + Enter Choice Screen (With Sound / Silent) */}
      <LoaderAndEnter onEnter={handleEnter} />

      {/* Persistent 3-Zone Top Navigation */}
      <Navbar isPlaying={isPlaying} onToggleSound={toggleSound} />

      {/* Main Editorial Story Experience */}
      <main>
        <HeroSection entered={entered} onInspectPiece={setLightboxItem} />

        {/* Subtle Purple Curtain Divider */}
        <div
          aria-hidden="true"
          className="h-24 w-full bg-gradient-to-b from-transparent via-[#5a1fd1]/12 to-transparent pointer-events-none"
        />

        <MarqueeSection />

        <ScrollStorySection glowHex={activeGlow.hex} />

        {/* Purple Curtain Transition */}
        <div
          aria-hidden="true"
          className="h-24 w-full bg-gradient-to-b from-transparent via-[#7b2cff]/14 to-transparent pointer-events-none"
        />

        <JewelleryGallery onSelectPiece={setLightboxItem} />

        <CarryCollection onSelectPiece={setLightboxItem} />

        <GlowSelectorSection activeGlow={activeGlow} onSelectGlow={setActiveGlow} />

        <TryOnTeaserSection onInspectPiece={setLightboxItem} />

        <JoinCircleSection />
      </main>

      <FooterSection />

      {/* Fullscreen Product Inspection Lightbox */}
      <ProductLightbox
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
        reservedIds={reservedIds}
        onToggleReserve={handleToggleReserve}
      />
    </div>
  );
}
