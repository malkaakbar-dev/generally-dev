import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let angle = 45;
    let isInteractive = false;
    let isVisible = false;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!isVisible) isVisible = true;

      const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
      isInteractive = Boolean(
        el?.closest('a, button, input, [role="button"], [data-cursor="interactive"]')
      );
    };

    const onLeave = () => {
      isVisible = false;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    const tick = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;
      currentX += dx * 0.18;
      currentY += dy * 0.18;

      // Rotate dynamically while moving
      const speed = Math.hypot(dx, dy);
      angle += Math.min(8, speed * 0.28);

      const node = cursorRef.current;
      if (node) {
        const scale = isInteractive ? 1.85 : 1;
        node.style.opacity = isVisible ? '1' : '0';
        node.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) rotate(${
          isInteractive ? 45 : angle
        }deg) scale(${scale})`;

        if (isInteractive) {
          node.style.backgroundColor = 'rgba(var(--glow-rgb), 0.9)';
          node.style.borderColor = 'var(--glow)';
          node.style.boxShadow = '0 0 24px rgba(var(--glow-rgb), 0.75)';
        } else {
          node.style.backgroundColor = 'transparent';
          node.style.borderColor = 'var(--glow)';
          node.style.boxShadow = '0 0 12px rgba(var(--glow-rgb), 0.45)';
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="fixed top-0 left-0 w-4 h-4 border-[1.5px] pointer-events-none z-[9999] transition-[background-color,box-shadow] duration-150 will-change-transform opacity-0"
    />
  );
}
