import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Expand } from 'lucide-react';
import { MEDIA_COLLECTION, type LuxuryMediaItem } from '../data/collection';
import { LuxuryImage } from './LuxuryImage';

interface CarryCollectionProps {
  onSelectPiece: (item: LuxuryMediaItem) => void;
}

interface CarryCardProps {
  item: LuxuryMediaItem;
  index: number;
  parallaxY: number;
  onSelect: (item: LuxuryMediaItem) => void;
}

function CarryCard({ item, index, parallaxY, onSelect }: CarryCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  const [cursorRot, setCursorRot] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.22 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    setCursorRot(nx * 5.5);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setCursorRot(0);
  };

  // Gentle alternating vertical offset & float rhythm
  const isOffset = index % 2 === 1;

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative ${isOffset ? 'md:mt-16' : ''}`}
      style={{
        transform: `translate3d(0, ${parallaxY}px, 0)`,
        transition: 'transform 0.12s linear',
      }}
    >
      <button
        type="button"
        onClick={() => onSelect(item)}
        aria-label={`Inspect ${item.name} handbag (${item.price})`}
        className="group relative w-full text-left block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--glow)]"
        style={{
          transformOrigin: 'top center',
          transform: hovered
            ? `rotate(${cursorRot}deg) translateY(-6px)`
            : `rotate(${cursorRot * 0.4}deg)`,
          transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Self-drawing SVG neon outline frame on scroll entry */}
        <svg
          aria-hidden="true"
          className="absolute -inset-2.5 w-[calc(100%+20px)] h-[calc(100%+20px)] pointer-events-none z-20"
          viewBox="0 0 400 540"
          preserveAspectRatio="none"
          fill="none"
        >
          <rect
            x="2"
            y="2"
            width="396"
            height="536"
            stroke="var(--glow)"
            strokeWidth="1.5"
            strokeDasharray="1864"
            strokeDashoffset={inView ? 0 : 1864}
            style={{
              transition: 'stroke-dashoffset 1.35s cubic-bezier(0.22, 1, 0.36, 1)',
              filter: 'drop-shadow(0 0 8px rgba(var(--glow-rgb), 0.7))',
              opacity: hovered ? 1 : 0.65,
            }}
          />
        </svg>

        {/* Clip-path reveal container */}
        <div
          className="relative bg-[#0e071a] overflow-hidden border border-[#5a1fd1]/30"
          style={{
            clipPath: inView ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)',
            transition: 'clip-path 1s cubic-bezier(0.16, 1, 0.3, 1)',
            boxShadow: hovered
              ? '0 0 40px rgba(var(--glow-rgb), 0.2), 0 28px 60px rgba(7, 4, 13, 0.9)'
              : '0 24px 48px rgba(7, 4, 13, 0.75)',
          }}
        >
          {/* Pendulum swing inner media layer on hover */}
          <div
            className="aspect-[3/4] overflow-hidden origin-top transition-transform duration-700 ease-in-out group-hover:rotate-[1.4deg]"
          >
            <LuxuryImage
              src={item.src}
              alt={item.alt}
              title={item.name}
              imgClassName={item.cropClass}
              className="w-full h-full"
            />
          </div>

          <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10">
            <span className="font-mono-tabular text-xs tracking-[0.18em] text-[#f5e6c8] bg-[#07040d]/85 px-2.5 py-1 border border-[#f5e6c8]/25">
              {item.edition}
            </span>
            <span
              className="w-8 h-8 flex items-center justify-center bg-[#07040d]/85 border border-[#5a1fd1]/45 text-[#f3eeff] group-hover:border-[var(--glow)] group-hover:text-[var(--glow)] transition-colors"
              aria-hidden="true"
            >
              <Expand className="w-3.5 h-3.5" />
            </span>
          </div>

          <div className="p-6 border-t border-[#5a1fd1]/25 bg-[#0a0513]">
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
    </div>
  );
}

export function CarryCollection({ onSelectPiece }: CarryCollectionProps) {
  const bags = MEDIA_COLLECTION.filter((item) => item.category === 'carry');
  const sectionRef = useRef<HTMLElement | null>(null);
  const [parallaxOffsets, setParallaxOffsets] = useState<number[]>([0, 0, 0, 0]);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let rafId = 0;
    const speeds = [-18, 22, -14, 26];

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = sectionRef.current;
        if (!el || window.innerWidth < 768) {
          setParallaxOffsets([0, 0, 0, 0]);
          return;
        }
        const rect = el.getBoundingClientRect();
        const centerOffset = (window.innerHeight / 2 - (rect.top + rect.height / 2)) / window.innerHeight;
        setParallaxOffsets(speeds.map((s) => centerOffset * s));
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section
      id="carry"
      ref={sectionRef}
      aria-label="The Carry Collection"
      className="relative z-10 py-28 md:py-36 px-6 md:px-12 lg:px-16 max-w-7xl mx-auto"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div>
          <div className="text-xs uppercase tracking-[0.22em] text-[#9a8bb8] mb-2">
            Sculpted Evening Leather · Limited Series
          </div>
          <h2 className="font-serif-display text-4xl sm:text-6xl text-[#f3eeff] tracking-tight heading-glitch">
            The Carry <span className="italic text-[#f5e6c8]">Collection</span>
          </h2>
        </div>

        <p className="text-sm sm:text-base text-[#9a8bb8] max-w-md">
          Full-grain Italian calfskin and satin hides crowned with jewel-cut amethyst clasps—built
          to accompany the high-jewellery archive.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-7 items-start">
        {bags.map((bag, idx) => (
          <CarryCard
            key={bag.id}
            item={bag}
            index={idx}
            parallaxY={parallaxOffsets[idx] || 0}
            onSelect={onSelectPiece}
          />
        ))}
      </div>
    </section>
  );
}
