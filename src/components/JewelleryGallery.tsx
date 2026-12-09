import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ArrowLeft, ArrowRight, Expand } from 'lucide-react';
import { MEDIA_COLLECTION, type LuxuryMediaItem } from '../data/collection';
import { LuxuryImage } from './LuxuryImage';

interface JewelleryGalleryProps {
  onSelectPiece: (item: LuxuryMediaItem) => void;
}

interface TiltCardProps {
  item: LuxuryMediaItem;
  onSelect: (item: LuxuryMediaItem) => void;
}

function JewelleryTiltCard({ item, onSelect }: TiltCardProps) {
  const cardRef = useRef<HTMLButtonElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, depthX: 0, depthY: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    const el = cardRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -ny * 10,
      ry: nx * 12,
      depthX: nx * -14,
      depthY: ny * -14,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, depthX: 0, depthY: 0 });
  };

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={() => onSelect(item)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative w-[82vw] sm:w-[360px] lg:w-[400px] shrink-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--glow)] transition-transform duration-300 ease-out"
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Floating Neon Corner Squares */}
      <span
        aria-hidden="true"
        className="absolute -top-2.5 -right-2.5 w-4 h-4 border rotate-12 pointer-events-none transition-transform duration-500 group-hover:rotate-45 group-hover:scale-125 z-20"
        style={{
          borderColor: 'var(--glow)',
          boxShadow: '0 0 14px rgba(var(--glow-rgb), 0.7)',
        }}
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-2 -left-2 w-2.5 h-2.5 bg-[#e040ff] rotate-45 pointer-events-none transition-transform duration-500 group-hover:scale-150 z-20"
        style={{ boxShadow: '0 0 12px rgba(224, 64, 255, 0.8)' }}
      />

      {/* Card Surface */}
      <div
        className="relative bg-[#0e071a] border border-[#5a1fd1]/35 group-hover:border-[var(--glow)] transition-colors duration-300 overflow-hidden"
        style={{
          boxShadow: '0 24px 48px rgba(7, 4, 13, 0.8)',
        }}
      >
        {/* Image Frame with inner depth parallax */}
        <div className="relative aspect-[3/4] overflow-hidden">
          <div
            className="w-full h-full transition-transform duration-300 ease-out"
            style={{
              transform: `translate3d(${tilt.depthX}px, ${tilt.depthY}px, 0) scale(1.06)`,
            }}
          >
            <LuxuryImage
              src={item.src}
              alt={item.alt}
              title={item.name}
              imgClassName={item.cropClass}
              className="w-full h-full"
            />
          </div>

          {/* Subtle Neon Rim Glow on Hover */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              boxShadow: 'inset 0 0 42px rgba(var(--glow-rgb), 0.28)',
            }}
          />

          {/* Top-left Edition Stamp & Top-right Inspect Icon */}
          <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10">
            <span className="font-mono-tabular text-xs tracking-[0.18em] text-[#f5e6c8] bg-[#07040d]/80 px-2.5 py-1 border border-[#f5e6c8]/20">
              {item.edition}
            </span>
            <span
              className="w-8 h-8 flex items-center justify-center bg-[#07040d]/80 border border-[#5a1fd1]/45 text-[#f3eeff] group-hover:border-[var(--glow)] group-hover:text-[var(--glow)] transition-colors"
              aria-hidden="true"
            >
              <Expand className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        {/* Clean Metadata Footer */}
        <div className="p-6 border-t border-[#5a1fd1]/25">
          <div className="text-xs text-[#9a8bb8] truncate mb-1.5">{item.material}</div>
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-serif-display text-2xl text-[#f3eeff] group-hover:text-[var(--glow)] transition-colors truncate">
              {item.name}
            </h3>
            <span className="font-mono-tabular text-sm text-[#f5e6c8] shrink-0">{item.price}</span>
          </div>
        </div>
      </div>
    </button>
  );
}

export function JewelleryGallery({ onSelectPiece }: JewelleryGalleryProps) {
  const pieces = MEDIA_COLLECTION.filter((item) => item.category === 'jewellery');
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const mobileScrollRef = useRef<HTMLDivElement | null>(null);

  const [scrollProgress, setScrollProgress] = useState(0);

  // Desktop pinned horizontal scroll driven by vertical scroll
  useEffect(() => {
    let rafId = 0;

    const updateHorizontal = () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track || window.innerWidth < 1024) return;

      const rect = section.getBoundingClientRect();
      const totalVertical = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / totalVertical));
      setScrollProgress(progress);

      const maxTranslate = Math.max(0, track.scrollWidth - window.innerWidth + 128);
      track.style.transform = `translate3d(${-progress * maxTranslate}px, 0, 0)`;
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateHorizontal);
    };

    updateHorizontal();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const nudgeMobile = (dir: -1 | 1) => {
    mobileScrollRef.current?.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <section
      id="jewellery"
      ref={sectionRef}
      aria-label="Haute Joaillerie Collection"
      className="relative z-10 lg:h-[300vh]"
    >
      <div className="lg:sticky lg:top-0 lg:h-screen flex flex-col justify-center py-20 lg:py-0 overflow-hidden">
        {/* Section Heading */}
        <div className="max-w-7xl mx-auto w-full px-6 md:px-12 lg:px-16 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <div className="text-xs uppercase tracking-[0.22em] text-[#9a8bb8] mb-2">
              Haute Joaillerie · Archive I
            </div>
            <h2 className="font-serif-display text-4xl sm:text-6xl text-[#f3eeff] tracking-tight heading-glitch">
              The Facet <span className="italic text-[#f5e6c8]">Collection</span>
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden lg:inline font-mono-tabular text-xs text-[#9a8bb8]">
              {String(Math.min(pieces.length, Math.floor(scrollProgress * pieces.length) + 1)).padStart(
                2,
                '0'
              )}{' '}
              / {String(pieces.length).padStart(2, '0')}
            </span>
            <div className="flex lg:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => nudgeMobile(-1)}
                aria-label="Previous jewellery piece"
                className="w-10 h-10 flex items-center justify-center border border-[#5a1fd1]/45 text-[#f3eeff]"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => nudgeMobile(1)}
                aria-label="Next jewellery piece"
                className="w-10 h-10 flex items-center justify-center border border-[#5a1fd1]/45 text-[#f3eeff]"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Pinned Horizontal Track */}
        <div className="hidden lg:block w-full overflow-visible">
          <div
            ref={trackRef}
            className="flex items-center gap-10 pl-16 pr-32 will-change-transform"
          >
            {pieces.map((item) => (
              <JewelleryTiltCard key={item.id} item={item} onSelect={onSelectPiece} />
            ))}
          </div>
        </div>

        {/* Mobile / Tablet Swipe Track */}
        <div
          ref={mobileScrollRef}
          className="flex lg:hidden items-stretch gap-6 overflow-x-auto px-6 pb-4 snap-x snap-mandatory"
        >
          {pieces.map((item) => (
            <div key={item.id} className="snap-center shrink-0">
              <JewelleryTiltCard item={item} onSelect={onSelectPiece} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
