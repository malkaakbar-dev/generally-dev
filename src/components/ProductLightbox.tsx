import { useEffect, useState, type MouseEvent } from 'react';
import { Check, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { LuxuryMediaItem } from '../data/collection';

interface ProductLightboxProps {
  item: LuxuryMediaItem | null;
  onClose: () => void;
  reservedIds: string[];
  onToggleReserve: (id: string) => void;
}

export function ProductLightbox({
  item,
  onClose,
  reservedIds,
  onToggleReserve,
}: ProductLightboxProps) {
  const [zoomed, setZoomed] = useState(false);
  const [pan, setPan] = useState({ x: 50, y: 50 });

  useEffect(() => {
    setZoomed(false);
    setPan({ x: 50, y: 50 });
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const isReserved = reservedIds.includes(item.id);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!zoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPan({ x, y });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.name} inspection lightbox`}
      className="fixed inset-0 z-[90] bg-[#07040d]/95 backdrop-blur-md flex items-center justify-center p-4 md:p-10"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-[#0d0618] border border-[#5a1fd1]/50 grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
        style={{
          boxShadow: '0 0 70px rgba(var(--glow-rgb), 0.2), 0 32px 80px rgba(0, 0, 0, 0.9)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute top-4 right-4 z-30 w-10 h-10 flex items-center justify-center bg-[#07040d]/85 border border-[#5a1fd1]/45 text-[#f3eeff] hover:border-[var(--glow)] hover:text-[var(--glow)] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Zoomable Image Stage */}
        <div
          onClick={() => setZoomed((z) => !z)}
          onMouseMove={handleMouseMove}
          className={`lg:col-span-7 relative aspect-square lg:aspect-[4/4] bg-[#07040d] overflow-hidden select-none ${
            zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
          }`}
        >
          <img
            src={item.src}
            alt={item.alt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-300 ease-out"
            style={{
              transformOrigin: `${pan.x}% ${pan.y}%`,
              transform: zoomed ? 'scale(2.1)' : 'scale(1)',
            }}
          />

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setZoomed((z) => !z);
            }}
            aria-label={zoomed ? 'Zoom out image' : 'Zoom in image'}
            className="absolute bottom-4 left-4 z-20 flex items-center gap-2 px-3.5 py-2 bg-[#07040d]/85 border border-[#5a1fd1]/50 text-xs uppercase tracking-[0.15em] text-[#f3eeff] hover:border-[var(--glow)]"
          >
            {zoomed ? <ZoomOut className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
            <span>{zoomed ? 'Reset Zoom' : 'Click to Zoom 2.1x'}</span>
          </button>
        </div>

        {/* Right Editorial Specification Panel */}
        <div className="lg:col-span-5 p-8 md:p-10 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#5a1fd1]/30">
          <div>
            <div className="flex items-center gap-3 text-xs font-mono-tabular uppercase tracking-[0.18em] text-[#f5e6c8] mb-3">
              <span>Edition {item.edition}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#9a8bb8]">Certified Archive</span>
            </div>

            <h3 className="font-serif-display text-3xl sm:text-4xl text-[#f3eeff] mb-2">
              {item.name}
            </h3>

            <div
              className="font-mono-tabular text-2xl mb-6"
              style={{ color: 'var(--glow)' }}
            >
              {item.price}
            </div>

            <div className="text-xs uppercase tracking-[0.16em] text-[#9a8bb8] pb-4 mb-4 border-b border-[#5a1fd1]/25">
              {item.material}
            </div>

            <p className="text-sm text-[#9a8bb8] leading-relaxed">{item.description}</p>
          </div>

          <div className="mt-8 pt-6 border-t border-[#5a1fd1]/25">
            <button
              type="button"
              onClick={() => onToggleReserve(item.id)}
              className="w-full py-4 px-6 text-xs uppercase tracking-[0.18em] font-semibold flex items-center justify-center gap-2.5 transition-all duration-200"
              style={{
                backgroundColor: isReserved ? 'transparent' : 'var(--glow)',
                color: isReserved ? 'var(--glow)' : '#07040d',
                border: `1px solid var(--glow)`,
                boxShadow: '0 0 24px rgba(var(--glow-rgb), 0.3)',
              }}
            >
              {isReserved ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Viewing Reserved in Dossier</span>
                </>
              ) : (
                <span>Reserve Private Viewing</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
