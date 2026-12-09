import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface LoaderAndEnterProps {
  onEnter: (withSound: boolean) => void;
}

export function LoaderAndEnter({ onEnter }: LoaderAndEnterProps) {
  const [count, setCount] = useState(0);
  const [stage, setStage] = useState<'loading' | 'curtain-up' | 'enter' | 'exiting' | 'done'>(
    'loading'
  );

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setCount(100);
      setStage('enter');
      return;
    }

    const duration = 1250;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      // Cubic ease-in-out
      const eased =
        progress < 0.5 ? 4 * progress * progress * progress : 1 - Math.pow(-2 * progress + 2, 3) / 2;
      setCount(Math.round(eased * 100));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setStage('curtain-up');
          setTimeout(() => setStage('enter'), 680);
        }, 160);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleChoice = (withSound: boolean) => {
    setStage('exiting');
    onEnter(withSound);
    setTimeout(() => setStage('done'), 750);
  };

  if (stage === 'done') return null;

  const formattedCount = String(count).padStart(3, '0');

  return (
    <div className="fixed inset-0 z-[100] pointer-events-auto">
      {/* Stage 2: Enter Choice Screen */}
      <div
        className={`fixed inset-0 bg-[#07040d] flex flex-col items-center justify-center px-6 text-center transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          stage === 'exiting' ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        {/* Subtle royal purple aura */}
        <div
          aria-hidden="true"
          className="absolute w-[420px] h-[420px] rounded-full blur-[130px] opacity-30 pointer-events-none"
          style={{
            background: 'radial-gradient(circle, #7b2cff 0%, #5a1fd1 45%, transparent 75%)',
          }}
        />

        <div className="relative z-10 max-w-xl flex flex-col items-center">
          <span className="brand-wordmark-shiny text-3xl sm:text-4xl mb-8 select-none">
            MALKA AKBAR
          </span>

          <h2 className="font-serif-display text-3xl sm:text-5xl text-[#f3eeff] tracking-tight leading-tight text-balance mb-3">
            How would you like to experience it?
          </h2>
          <p className="text-sm sm:text-base text-[#9a8bb8] max-w-md mb-10">
            An atmospheric sonic score accompanies the light and diamond archive.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto justify-center">
            <button
              type="button"
              onClick={() => handleChoice(true)}
              className="group relative overflow-hidden px-8 py-4 min-w-[200px] border text-sm font-medium tracking-[0.14em] uppercase transition-all duration-300 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2"
              style={{
                borderColor: 'var(--glow)',
                color: '#f3eeff',
                boxShadow: '0 0 24px rgba(var(--glow-rgb), 0.24)',
              }}
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out"
                style={{ backgroundColor: 'var(--glow)' }}
              />
              <span className="relative z-10 flex items-center justify-center gap-2.5 group-hover:text-[#07040d] transition-colors duration-200">
                <Volume2 className="w-4 h-4" />
                With sound
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleChoice(false)}
              className="px-8 py-4 min-w-[200px] border border-[#9a8bb8]/30 text-[#9a8bb8] hover:text-[#f3eeff] hover:border-[#f3eeff]/60 text-sm font-medium tracking-[0.14em] uppercase transition-colors duration-200 flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e040ff]"
            >
              <VolumeX className="w-4 h-4" />
              Silent
            </button>
          </div>
        </div>

        {/* Purple curtain bottom edge accent during exit */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-2 bg-gradient-to-r from-[#5a1fd1] via-[#e040ff] to-[var(--glow)]"
        />
      </div>

      {/* Stage 1: Loader Curtain */}
      <div
        className={`fixed inset-0 bg-[#07040d] flex flex-col items-center justify-center px-6 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          stage === 'loading' ? 'translate-y-0' : '-translate-y-full pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center w-full max-w-lg">
          <div className="brand-wordmark-shiny text-xl sm:text-2xl mb-6">MALKA AKBAR</div>
          <div
            className="font-mono-tabular text-7xl sm:text-9xl font-medium tracking-tighter select-none"
            style={{
              color: 'var(--glow)',
              textShadow: '0 0 36px rgba(var(--glow-rgb), 0.55)',
            }}
          >
            {formattedCount}
          </div>

          {/* Royal purple to neon progress line */}
          <div className="w-full h-[2px] bg-[#5a1fd1]/25 mt-8 overflow-hidden relative">
            <div
              className="h-full transition-transform duration-75 origin-left"
              style={{
                transform: `scaleX(${count / 100})`,
                background: 'linear-gradient(90deg, #5a1fd1 0%, #e040ff 55%, var(--glow) 100%)',
                boxShadow: '0 0 14px rgba(var(--glow-rgb), 0.7)',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
