import { Check } from 'lucide-react';
import { GLOW_THEMES, type GlowTheme } from '../data/collection';

interface GlowSelectorSectionProps {
  activeGlow: GlowTheme;
  onSelectGlow: (theme: GlowTheme) => void;
}

export function GlowSelectorSection({ activeGlow, onSelectGlow }: GlowSelectorSectionProps) {
  return (
    <section
      id="glow"
      aria-label="Pick Your Glow Atmosphere"
      className="relative z-10 py-24 md:py-32 px-6 md:px-12 lg:px-16 border-y border-[#5a1fd1]/25 bg-[#0a0513]/70"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6">
          <div className="text-xs uppercase tracking-[0.22em] text-[#9a8bb8] mb-3">
            Interactive Light Calibration
          </div>
          <h2 className="font-serif-display text-4xl sm:text-6xl text-[#f3eeff] tracking-tight heading-glitch mb-5">
            Pick Your <span className="italic text-[#f5e6c8]">Glow</span>
          </h2>
          <p className="text-sm sm:text-base text-[#9a8bb8] max-w-md leading-relaxed mb-8">
            Tune the dispersion spectrum of the entire Malka Akbar archive—instantly recolouring
            the floating prism field, the 3D crystal, and every luminous rim across the house.
          </p>

          {/* 4 Real-Time Swatches */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4" role="radiogroup" aria-label="Select site neon glow palette">
            {GLOW_THEMES.map((theme) => {
              const isSelected = theme.id === activeGlow.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onSelectGlow(theme)}
                  className={`group relative p-4 border text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f3eeff] ${
                    isSelected
                      ? 'bg-[#140a26] border-[var(--glow)]'
                      : 'bg-[#0b0614] border-[#5a1fd1]/35 hover:border-[#f3eeff]/50'
                  }`}
                  style={{
                    boxShadow: isSelected ? `0 0 28px rgba(${theme.rgb}, 0.28)` : 'none',
                  }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="w-7 h-7 rotate-45 border border-white/25 transition-transform duration-300 group-hover:scale-110 flex items-center justify-center"
                      style={{
                        backgroundColor: theme.hex,
                        boxShadow: `0 0 18px rgba(${theme.rgb}, 0.75)`,
                      }}
                    >
                      {isSelected && (
                        <Check className="w-3.5 h-3.5 -rotate-45 text-[#07040d] stroke-[2.5]" />
                      )}
                    </span>
                    <span className="font-mono-tabular text-[11px] uppercase text-[#9a8bb8]">
                      {theme.hex}
                    </span>
                  </div>

                  <div className="text-sm font-medium text-[#f3eeff] whitespace-nowrap">
                    {theme.label}
                  </div>
                  <div className="text-xs text-[#9a8bb8] mt-0.5 whitespace-nowrap">
                    {theme.subtitle}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Faceted Prism Preview */}
        <div className="lg:col-span-6 flex items-center justify-center">
          <div
            className="relative w-full max-w-md aspect-[4/3] border border-[#5a1fd1]/35 bg-[#07040d] flex flex-col items-center justify-center p-8 overflow-hidden transition-all duration-500"
            style={{
              boxShadow: `0 0 60px rgba(${activeGlow.rgb}, 0.16), inset 0 0 60px rgba(90, 31, 209, 0.22)`,
            }}
          >
            {/* Animated concentric geometric diamond prism SVG */}
            <svg
              viewBox="0 0 220 220"
              className="w-44 h-44 transition-all duration-500"
              fill="none"
              aria-hidden="true"
            >
              <polygon
                points="110,14 206,110 110,206 14,110"
                stroke={activeGlow.hex}
                strokeWidth="1.2"
                style={{ filter: `drop-shadow(0 0 12px ${activeGlow.hex})` }}
              />
              <polygon
                points="110,38 182,110 110,182 38,110"
                stroke="#e040ff"
                strokeWidth="1"
              />
              <polygon
                points="110,62 158,110 110,158 62,110"
                fill={`rgba(${activeGlow.rgb}, 0.16)`}
                stroke="#f5e6c8"
                strokeWidth="1"
              />
              <line x1="110" y1="14" x2="110" y2="206" stroke="rgba(243,238,255,0.22)" />
              <line x1="14" y1="110" x2="206" y2="110" stroke="rgba(243,238,255,0.22)" />
            </svg>

            <div className="mt-4 text-center">
              <div className="text-xs uppercase tracking-[0.2em] text-[#9a8bb8]">
                Active Spectrum
              </div>
              <div
                className="font-serif-display italic text-2xl mt-1 transition-colors duration-300"
                style={{
                  color: activeGlow.hex,
                  textShadow: `0 0 20px rgba(${activeGlow.rgb}, 0.55)`,
                }}
              >
                {activeGlow.label} · {activeGlow.subtitle}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
