import { useState } from 'react';

interface LuxuryImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
  kenBurns?: boolean;
  removeTintOnHover?: boolean;
  showShine?: boolean;
}

export function LuxuryImage({
  src,
  alt,
  title,
  className = '',
  imgClassName = '',
  eager = false,
  kenBurns = false,
  removeTintOnHover = true,
  showShine = true,
}: LuxuryImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#10091c] ${className}`}>
      {/* Blur-up placeholder shimmer */}
      {!loaded && !failed && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#190d2d] via-[#0e0718] to-[#07040d] animate-pulse"
        />
      )}

      {/* Zero-Broken-Image fallback */}
      {failed ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#1a0d30] via-[#0d0618] to-[#07040d] border border-[#5a1fd1]/30">
          <svg
            viewBox="0 0 48 48"
            className="w-10 h-10 mb-3 text-[#f5e6c8]/70"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            aria-hidden="true"
          >
            <polygon points="24,4 44,18 24,44 4,18" />
            <polyline points="4,18 44,18" />
            <polyline points="14,4 24,18 34,4" />
            <polyline points="24,18 24,44" />
          </svg>
          <span className="font-serif-display italic text-lg text-[#f3eeff]">
            {title || 'MALKA AKBAR'}
          </span>
          <span className="text-xs text-[#9a8bb8] mt-1">Atelier Archive Plate</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover transition-[opacity,filter,transform] duration-700 ease-out ${
            loaded ? 'opacity-100 blur-0 scale-100' : 'opacity-0 blur-md scale-105'
          } ${kenBurns ? 'ken-burns-slow' : ''} ${imgClassName}`}
        />
      )}

      {/* Subtle Purple-Black Gradient Overlay (~28% multiply), lifts on hover to reveal true colors */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 pointer-events-none ${
          removeTintOnHover
            ? 'luxury-photo-tint'
            : 'bg-gradient-to-tr from-[#5a1fd1]/25 via-transparent to-[#e040ff]/15 mix-blend-multiply'
        }`}
      />

      {/* Light Shine Sweep */}
      {showShine && <div aria-hidden="true" className="shine-sweep-layer" />}
    </div>
  );
}
