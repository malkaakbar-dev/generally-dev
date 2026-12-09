import { useRef, useState, type ReactNode, type MouseEvent } from 'react';

interface MagneticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
  ariaLabel?: string;
  variant?: 'primary' | 'outline';
  type?: 'button' | 'submit';
}

export function MagneticButton({
  children,
  onClick,
  href,
  className = '',
  ariaLabel,
  variant = 'primary',
  type = 'button',
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: dx * 0.22, y: dy * 0.22 });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const innerContent = (
    <span
      className={`group relative inline-flex items-center justify-center overflow-hidden px-7 py-3.5 text-xs sm:text-sm uppercase tracking-[0.18em] font-medium transition-all duration-300 whitespace-nowrap shrink-0 ${
        variant === 'primary'
          ? 'border text-[#f3eeff]'
          : 'border border-[#9a8bb8]/40 text-[#f3eeff] hover:border-[var(--glow)]'
      } ${className}`}
      style={{
        borderColor: variant === 'primary' ? 'var(--glow)' : undefined,
        boxShadow: variant === 'primary' ? '0 0 24px rgba(var(--glow-rgb), 0.22)' : undefined,
      }}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ backgroundColor: 'var(--glow)' }}
      />
      <span className="relative z-10 flex items-center gap-2.5 group-hover:text-[#07040d] transition-colors duration-200">
        {children}
      </span>
    </span>
  );

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block transition-transform duration-200 ease-out will-change-transform"
      style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
    >
      {href ? (
        <a
          href={href}
          aria-label={ariaLabel}
          className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--glow)]"
        >
          {innerContent}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          aria-label={ariaLabel}
          className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--glow)]"
        >
          {innerContent}
        </button>
      )}
    </div>
  );
}
