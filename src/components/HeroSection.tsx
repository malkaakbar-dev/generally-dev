import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { MEDIA_COLLECTION, type LuxuryMediaItem } from '../data/collection';
import { LuxuryImage } from './LuxuryImage';
import { MagneticButton } from './MagneticButton';

interface HeroSectionProps {
  entered: boolean;
  onInspectPiece: (item: LuxuryMediaItem) => void;
}

export function HeroSection({ entered, onInspectPiece }: HeroSectionProps) {
  const heroItem = MEDIA_COLLECTION.find((item) => item.category === 'hero') || MEDIA_COLLECTION[0];

  const headlineLines = ['Light, Cut', 'Into Legend'];

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-24 pb-16 px-6 md:px-12 lg:px-16 flex flex-col justify-between overflow-hidden"
    >
      {/* Atmospheric Royal Purple & Magenta Radial Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[780px] rounded-full blur-[160px] opacity-25 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(123,44,255,0.85) 0%, rgba(224,64,255,0.4) 40%, transparent 72%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full my-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-[#9a8bb8] mb-6">
            <span className="brand-wordmark-shiny text-base tracking-[0.12em]">MALKA AKBAR</span>
            <span aria-hidden="true">·</span>
            <span>Haute Joaillerie</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#f5e6c8]">Archive I</span>
          </div>

          <h1 className="font-serif-display font-medium text-5xl sm:text-7xl xl:text-[6.25rem] leading-[0.95] tracking-tight text-[#f3eeff] text-balance mb-7">
            {headlineLines.map((line, idx) => (
              <span key={line} className="block overflow-hidden pb-1">
                <span
                  className={`block heading-glitch transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    entered ? 'translate-y-0 opacity-100 blur-0' : 'translate-y-full opacity-0 blur-sm'
                  } ${idx === 1 ? 'italic text-[#f5e6c8]' : ''}`}
                  style={{ transitionDelay: `${idx * 140}ms` }}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p
            className={`text-base sm:text-lg text-[#9a8bb8] max-w-xl leading-relaxed mb-10 transition-all duration-700 delay-300 ${
              entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Architectural high jewellery and sculpted evening bags born from obsidian stillness,
            precision diamond refraction, and luminous amethyst fire.
          </p>

          <div
            className={`flex flex-wrap items-center gap-6 transition-all duration-700 delay-500 ${
              entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <MagneticButton href="#jewellery" variant="primary">
              <span>Explore Collection</span>
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>

            <button
              type="button"
              onClick={() => onInspectPiece(heroItem)}
              className="text-xs uppercase tracking-[0.2em] text-[#f5e6c8] hover:text-[var(--glow)] transition-colors duration-200 py-2 border-b border-[#f5e6c8]/30 hover:border-[var(--glow)] whitespace-nowrap shrink-0"
            >
              Inspect Hero Solitaire · {heroItem.edition}
            </button>
          </div>
        </div>

        {/* Right Floating Luxury Diamond Ring Centerpiece */}
        <div className="lg:col-span-5 relative flex items-center justify-center">
          <div className="relative w-full max-w-[440px] aspect-square flex items-center justify-center">
            {/* Neon Rotating Halo Ring Behind Product */}
            <div
              aria-hidden="true"
              className="absolute inset-2 rounded-full border border-dashed animate-slow-spin pointer-events-none"
              style={{
                borderColor: 'rgba(var(--glow-rgb), 0.45)',
                boxShadow:
                  '0 0 48px rgba(var(--glow-rgb), 0.18), inset 0 0 48px rgba(123, 44, 255, 0.25)',
              }}
            />

            {/* Secondary Angled Diamond Square Frame */}
            <div
              aria-hidden="true"
              className="absolute inset-8 border border-[#e040ff]/35 rotate-45 pointer-events-none transition-transform duration-700"
              style={{
                boxShadow: '0 0 30px rgba(224, 64, 255, 0.16)',
              }}
            />

            {/* Orbiting Glowing Decorative Squares */}
            <div
              aria-hidden="true"
              className="absolute -top-2 right-12 w-4 h-4 border rotate-12 pointer-events-none"
              style={{
                borderColor: 'var(--glow)',
                boxShadow: '0 0 16px rgba(var(--glow-rgb), 0.7)',
              }}
            />
            <div
              aria-hidden="true"
              className="absolute bottom-6 left-4 w-3 h-3 bg-[#e040ff]/70 rotate-45 pointer-events-none"
              style={{
                boxShadow: '0 0 18px rgba(224, 64, 255, 0.8)',
              }}
            />

            {/* Floating Macro Photo Container */}
            <button
              type="button"
              onClick={() => onInspectPiece(heroItem)}
              aria-label={`Inspect ${heroItem.name} (${heroItem.price})`}
              className="group relative w-[82%] aspect-square rounded-full overflow-hidden border transition-all duration-500 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--glow)]"
              style={{
                borderColor: 'rgba(var(--glow-rgb), 0.5)',
                boxShadow:
                  '0 0 55px rgba(var(--glow-rgb), 0.22), 0 24px 60px rgba(7, 4, 13, 0.9)',
              }}
            >
              <LuxuryImage
                src={heroItem.src}
                alt={heroItem.alt}
                title={heroItem.name}
                eager
                kenBurns
                className="w-full h-full"
              />
              <div className="absolute inset-x-0 bottom-4 flex justify-center pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="px-3 py-1 bg-[#07040d]/85 text-[11px] font-mono-tabular tracking-[0.18em] uppercase text-[#f5e6c8] border border-[#f5e6c8]/25">
                  {heroItem.name} · {heroItem.price}
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <div className="relative z-10 flex items-center justify-between max-w-7xl mx-auto w-full pt-8 border-t border-[#5a1fd1]/20">
        <a
          href="#story"
          className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#9a8bb8] hover:text-[var(--glow)] transition-colors duration-200 group"
        >
          <span
            className="w-8 h-8 flex items-center justify-center border border-[#5a1fd1]/50 group-hover:border-[var(--glow)] transition-colors"
            style={{ boxShadow: '0 0 12px rgba(var(--glow-rgb), 0.14)' }}
          >
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </span>
          <span>Scroll to Unveil Story</span>
        </a>

        <span className="hidden sm:inline text-xs font-mono-tabular text-[#9a8bb8]">
          3.40 CT · D-FLAWLESS · EDITION 001/120
        </span>
      </div>
    </section>
  );
}
