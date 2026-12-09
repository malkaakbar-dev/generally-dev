import { useState } from 'react';
import { Eye, Sparkles } from 'lucide-react';
import { MEDIA_COLLECTION, TRYON_HOTSPOTS, type LuxuryMediaItem } from '../data/collection';
import { LuxuryImage } from './LuxuryImage';

interface TryOnTeaserSectionProps {
  onInspectPiece: (item: LuxuryMediaItem) => void;
}

export function TryOnTeaserSection({ onInspectPiece }: TryOnTeaserSectionProps) {
  const portrait =
    MEDIA_COLLECTION.find((item) => item.category === 'tryon') || MEDIA_COLLECTION[0];
  const [activeHotspotId, setActiveHotspotId] = useState<string>(TRYON_HOTSPOTS[0].id);

  const activeHotspot =
    TRYON_HOTSPOTS.find((h) => h.id === activeHotspotId) || TRYON_HOTSPOTS[0];

  const inspectLinkedPiece = (pieceId: string) => {
    const matched =
      MEDIA_COLLECTION.find((item) => item.id === pieceId) || portrait;
    onInspectPiece(matched);
  };

  return (
    <section
      id="tryon"
      aria-label="Virtual Try-On Teaser"
      className="relative z-10 py-28 md:py-36 px-6 md:px-12 lg:px-16 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Interactive Model Portrait with Pulsing Hotspots */}
        <div className="lg:col-span-6">
          <div className="group relative max-w-[500px] mx-auto aspect-[3/4] border border-[#5a1fd1]/40 overflow-visible bg-[#0c0617]">
            <LuxuryImage
              src={portrait.src}
              alt={portrait.alt}
              title={portrait.name}
              className="w-full h-full"
            />

            {/* Interactive Neon Hotspots on Ear, Neck, Hand */}
            {TRYON_HOTSPOTS.map((spot) => {
              const isSelected = spot.id === activeHotspotId;
              return (
                <div
                  key={spot.id}
                  className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
                >
                  <button
                    type="button"
                    aria-label={spot.label}
                    onMouseEnter={() => setActiveHotspotId(spot.id)}
                    onFocus={() => setActiveHotspotId(spot.id)}
                    onClick={() => setActiveHotspotId(spot.id)}
                    className="relative w-10 h-10 flex items-center justify-center focus-visible:outline-none"
                  >
                    {/* Outer Pulsing Diamond Ring */}
                    <span
                      aria-hidden="true"
                      className="absolute w-5 h-5 border hotspot-ring-pulse"
                      style={{ borderColor: 'var(--glow)' }}
                    />
                    {/* Core Diamond Target */}
                    <span
                      className={`relative w-3.5 h-3.5 rotate-45 border transition-transform duration-200 ${
                        isSelected ? 'scale-125' : 'scale-100'
                      }`}
                      style={{
                        borderColor: 'var(--glow)',
                        backgroundColor: isSelected ? 'var(--glow)' : 'rgba(7, 4, 13, 0.85)',
                        boxShadow: '0 0 18px rgba(var(--glow-rgb), 0.9)',
                      }}
                    />
                  </button>

                  {/* Floating Tooltip on Active Hotspot */}
                  {isSelected && (
                    <div
                      role="status"
                      className="hidden sm:block absolute left-7 top-1/2 -translate-y-1/2 w-60 p-3.5 bg-[#07040d]/95 border text-left pointer-events-auto z-30"
                      style={{
                        borderColor: 'var(--glow)',
                        boxShadow: '0 12px 32px rgba(7, 4, 13, 0.92), 0 0 20px rgba(var(--glow-rgb), 0.25)',
                      }}
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono-tabular uppercase tracking-[0.16em] text-[#9a8bb8] mb-1">
                        <span>{spot.location}</span>
                        <span style={{ color: 'var(--glow)' }}>{spot.price}</span>
                      </div>
                      <div className="font-serif-display text-lg text-[#f3eeff] leading-snug">
                        {spot.name}
                      </div>
                      <div className="text-xs text-[#9a8bb8] mt-1">{spot.spec}</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Editorial Copy & Hotspot Selector List */}
        <div className="lg:col-span-6">
          <div className="text-xs uppercase tracking-[0.22em] text-[#9a8bb8] mb-3">
            Silhouette Fitting Preview
          </div>
          <h2 className="font-serif-display text-4xl sm:text-6xl text-[#f3eeff] tracking-tight heading-glitch mb-5">
            Virtual <span className="italic text-[#f5e6c8]">Try-On</span> Teaser
          </h2>
          <p className="text-sm sm:text-base text-[#9a8bb8] max-w-lg leading-relaxed mb-8">
            Hover any luminous beacon on the ear, neckline, or hand to isolate individual carat
            specifications, proportions, and private edition pricing on the human silhouette.
          </p>

          {/* Interactive Piece Selector Rows */}
          <div className="space-y-3 mb-8">
            {TRYON_HOTSPOTS.map((spot) => {
              const isSelected = spot.id === activeHotspotId;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onMouseEnter={() => setActiveHotspotId(spot.id)}
                  onClick={() => setActiveHotspotId(spot.id)}
                  className={`w-full p-4 border text-left flex items-center justify-between gap-4 transition-all duration-200 ${
                    isSelected
                      ? 'bg-[#140a26] border-[var(--glow)]'
                      : 'bg-[#0b0614]/80 border-[#5a1fd1]/30 hover:border-[#f3eeff]/40'
                  }`}
                  style={{
                    boxShadow: isSelected ? '0 0 24px rgba(var(--glow-rgb), 0.18)' : 'none',
                  }}
                >
                  <div>
                    <div className="text-xs uppercase tracking-[0.18em] text-[#9a8bb8] mb-1">
                      {spot.location} · {spot.spec}
                    </div>
                    <div className="font-serif-display text-xl text-[#f3eeff]">{spot.name}</div>
                  </div>
                  <span className="font-mono-tabular text-sm text-[#f5e6c8] shrink-0">
                    {spot.price}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => inspectLinkedPiece(activeHotspot.pieceId)}
            className="inline-flex items-center gap-3 px-7 py-3.5 border text-xs uppercase tracking-[0.18em] text-[#07040d] font-semibold transition-transform duration-200 hover:-translate-y-0.5"
            style={{
              backgroundColor: 'var(--glow)',
              borderColor: 'var(--glow)',
              boxShadow: '0 0 28px rgba(var(--glow-rgb), 0.45)',
            }}
          >
            <Eye className="w-4 h-4" />
            <span>Inspect {activeHotspot.name}</span>
            <Sparkles className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
