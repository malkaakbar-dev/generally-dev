const TICKER_ITEMS = [
  'Handcrafted',
  'Certified Diamonds',
  'Limited Pieces',
  'Numbered Editions',
  'Sculpted Evening Carry',
  'Bespoke Atelier',
];

export function MarqueeSection() {
  const sequence = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <section
      aria-label="House Signatures"
      className="relative z-10 py-8 my-6 overflow-hidden border-y border-[#5a1fd1]/35 bg-[#0c0716]/85 -rotate-1 scale-[1.02]"
      style={{
        boxShadow: '0 0 40px rgba(90, 31, 209, 0.18)',
      }}
    >
      <div className="marquee-wrapper overflow-hidden">
        <div className="marquee-track items-center">
          {sequence.map((label, index) => (
            <div key={`${label}-${index}`} className="flex items-center shrink-0">
              <span className="font-serif-display italic text-2xl sm:text-3xl tracking-wide text-[#f3eeff] px-8 whitespace-nowrap">
                {label}
              </span>
              <span
                aria-hidden="true"
                className="w-2.5 h-2.5 rotate-45 shrink-0 border"
                style={{
                  borderColor: 'var(--glow)',
                  backgroundColor: index % 2 === 0 ? 'var(--glow)' : 'transparent',
                  boxShadow: '0 0 12px rgba(var(--glow-rgb), 0.7)',
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
