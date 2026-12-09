interface NavbarProps {
  isPlaying: boolean;
  onToggleSound: () => void;
}

export function Navbar({ isPlaying, onToggleSound }: NavbarProps) {
  return (
    <header className="fixed top-0 inset-x-0 z-40 px-6 md:px-10 h-16 flex items-center justify-between gap-8 bg-[#07040d]/75 border-b border-[#5a1fd1]/25 backdrop-blur-md">
      {/* Zone 1: Brand Wordmark */}
      <a
        href="#hero"
        className="brand-wordmark-shiny text-xl md:text-2xl whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--glow)]"
      >
        MALKA AKBAR
      </a>

      {/* Zone 2: 4 Clean Single-Line Nav Links */}
      <nav
        aria-label="Primary Navigation"
        className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.18em] text-[#9a8bb8]"
      >
        <a
          href="#story"
          className="hover:text-[#f3eeff] transition-colors duration-200 whitespace-nowrap shrink-0 py-1 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 hover:after:w-full after:bg-[var(--glow)] after:transition-all after:duration-200"
        >
          Story
        </a>
        <a
          href="#jewellery"
          className="hover:text-[#f3eeff] transition-colors duration-200 whitespace-nowrap shrink-0 py-1 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 hover:after:w-full after:bg-[var(--glow)] after:transition-all after:duration-200"
        >
          Jewellery
        </a>
        <a
          href="#carry"
          className="hover:text-[#f3eeff] transition-colors duration-200 whitespace-nowrap shrink-0 py-1 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 hover:after:w-full after:bg-[var(--glow)] after:transition-all after:duration-200"
        >
          Carry
        </a>
        <a
          href="#circle"
          className="hover:text-[#f3eeff] transition-colors duration-200 whitespace-nowrap shrink-0 py-1 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 hover:after:w-full after:bg-[var(--glow)] after:transition-all after:duration-200"
        >
          Atelier
        </a>
      </nav>

      {/* Zone 3: 1 Primary Action — Persistent Sound ON / OFF Equalizer Toggle */}
      <button
        type="button"
        onClick={onToggleSound}
        aria-label={isPlaying ? 'Sound ON — click to mute music' : 'Sound OFF — click to play music'}
        aria-pressed={isPlaying}
        className="flex items-center gap-2.5 px-4 py-2 border text-xs uppercase tracking-[0.15em] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2"
        style={{
          borderColor: isPlaying ? 'var(--glow)' : 'rgba(154, 139, 184, 0.35)',
          color: isPlaying ? 'var(--glow)' : '#9a8bb8',
          boxShadow: isPlaying ? '0 0 16px rgba(var(--glow-rgb), 0.25)' : 'none',
        }}
      >
        <span className="flex items-end gap-[2.5px] h-3.5" aria-hidden="true">
          <span
            className={`w-[2px] h-full transition-transform ${
              isPlaying ? 'eq-bar-1' : 'scale-y-[0.35]'
            }`}
            style={{ backgroundColor: isPlaying ? 'var(--glow)' : '#9a8bb8' }}
          />
          <span
            className={`w-[2px] h-full transition-transform ${
              isPlaying ? 'eq-bar-2' : 'scale-y-[0.6]'
            }`}
            style={{ backgroundColor: isPlaying ? 'var(--glow)' : '#9a8bb8' }}
          />
          <span
            className={`w-[2px] h-full transition-transform ${
              isPlaying ? 'eq-bar-3' : 'scale-y-[0.3]'
            }`}
            style={{ backgroundColor: isPlaying ? 'var(--glow)' : '#9a8bb8' }}
          />
          <span
            className={`w-[2px] h-full transition-transform ${
              isPlaying ? 'eq-bar-4' : 'scale-y-[0.5]'
            }`}
            style={{ backgroundColor: isPlaying ? 'var(--glow)' : '#9a8bb8' }}
          />
        </span>
        <span>{isPlaying ? 'Sound ON' : 'Sound OFF'}</span>
      </button>
    </header>
  );
}
