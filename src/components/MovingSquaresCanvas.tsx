import { useEffect, useRef } from 'react';

interface MovingSquaresCanvasProps {
  glowHex: string;
  glowRgb: string;
}

interface SquareParticle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  driftX: number;
  rotation: number;
  rotSpeed: number;
  variant: 'outline' | 'filled' | 'glow' | 'diamond';
  colorType: 'purple' | 'violet' | 'magenta' | 'neon';
  alpha: number;
  parallaxFactor: number;
}

interface SparkleParticle {
  x: number;
  y: number;
  radius: number;
  phase: number;
  speed: number;
  parallaxFactor: number;
}

export function MovingSquaresCanvas({ glowHex, glowRgb }: MovingSquaresCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const glowRef = useRef({ hex: glowHex, rgb: glowRgb });

  useEffect(() => {
    glowRef.current = { hex: glowHex, rgb: glowRgb };
  }, [glowHex, glowRgb]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isMobile = width < 768;
    const squareCount = isMobile ? 20 : 46;
    const sparkleCount = isMobile ? 16 : 32;

    const variants: SquareParticle['variant'][] = ['outline', 'filled', 'glow', 'diamond'];
    const colorTypes: SquareParticle['colorType'][] = [
      'purple',
      'violet',
      'magenta',
      'neon',
      'purple',
    ];

    const squares: SquareParticle[] = Array.from({ length: squareCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 10 + Math.random() * 28,
      speedY: 0.22 + Math.random() * 0.48,
      driftX: (Math.random() - 0.5) * 0.22,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.008,
      variant: variants[i % variants.length],
      colorType: colorTypes[i % colorTypes.length],
      alpha: 0.16 + Math.random() * 0.42,
      parallaxFactor: 0.06 + Math.random() * 0.22,
    }));

    const sparkles: SparkleParticle[] = Array.from({ length: sparkleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 0.8 + Math.random() * 1.6,
      phase: Math.random() * Math.PI * 2,
      speed: 0.025 + Math.random() * 0.035,
      parallaxFactor: 0.04 + Math.random() * 0.12,
    }));

    const mouse = { x: -9999, y: -9999 };
    const onPointerMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onPointerLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('resize', onResize);

    const resolveColor = (type: SquareParticle['colorType'], alpha: number) => {
      switch (type) {
        case 'purple':
          return `rgba(90, 31, 209, ${alpha})`;
        case 'violet':
          return `rgba(123, 44, 255, ${alpha})`;
        case 'magenta':
          return `rgba(224, 64, 255, ${alpha})`;
        case 'neon':
          return `rgba(${glowRef.current.rgb}, ${alpha})`;
      }
    };

    let rafId = 0;

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const scrollY = window.scrollY;

      // Twinkling diamond dust
      for (let i = 0; i < sparkles.length; i++) {
        const s = sparkles[i];
        if (!prefersReducedMotion) {
          s.phase += s.speed;
        }
        const twinkle = 0.2 + 0.8 * Math.pow((Math.sin(s.phase) + 1) * 0.5, 2);
        const sy = ((s.y - scrollY * s.parallaxFactor) % height + height) % height;

        ctx.save();
        ctx.translate(s.x, sy);
        ctx.fillStyle = `rgba(245, 230, 200, ${twinkle * 0.72})`;
        ctx.beginPath();
        // 4-point diamond star
        const r = s.radius * (0.8 + twinkle * 0.9);
        ctx.moveTo(0, -r * 2);
        ctx.lineTo(r * 0.45, -r * 0.45);
        ctx.lineTo(r * 2, 0);
        ctx.lineTo(r * 0.45, r * 0.45);
        ctx.lineTo(0, r * 2);
        ctx.lineTo(-r * 0.45, r * 0.45);
        ctx.lineTo(-r * 2, 0);
        ctx.lineTo(-r * 0.45, -r * 0.45);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // Moving Squares
      for (let i = 0; i < squares.length; i++) {
        const sq = squares[i];

        if (!prefersReducedMotion) {
          sq.y -= sq.speedY;
          sq.x += sq.driftX;
          sq.rotation += sq.rotSpeed;

          if (sq.y < -60) {
            sq.y = height + 60;
            sq.x = Math.random() * width;
          }
          if (sq.x < -60) sq.x = width + 60;
          if (sq.x > width + 60) sq.x = -60;
        }

        let drawY = ((sq.y - scrollY * sq.parallaxFactor) % (height + 120) + (height + 120)) % (height + 120) - 60;
        let drawX = sq.x;

        // Mouse repulsion
        if (!prefersReducedMotion && mouse.x > -1000) {
          const dx = drawX - mouse.x;
          const dy = drawY - mouse.y;
          const dist = Math.hypot(dx, dy);
          const repelRadius = 150;
          if (dist < repelRadius && dist > 0.001) {
            const force = Math.pow(1 - dist / repelRadius, 2) * 34;
            drawX += (dx / dist) * force;
            drawY += (dy / dist) * force;
          }
        }

        ctx.save();
        ctx.translate(drawX, drawY);
        const angle = sq.variant === 'diamond' ? sq.rotation + Math.PI / 4 : sq.rotation;
        ctx.rotate(angle);

        const half = sq.size / 2;

        if (sq.variant === 'glow') {
          ctx.shadowBlur = 18;
          ctx.shadowColor =
            sq.colorType === 'neon'
              ? glowRef.current.hex
              : sq.colorType === 'magenta'
                ? '#e040ff'
                : '#7b2cff';
          ctx.strokeStyle = resolveColor(sq.colorType, Math.min(0.8, sq.alpha + 0.25));
          ctx.lineWidth = 1.4;
          ctx.strokeRect(-half, -half, sq.size, sq.size);
        } else if (sq.variant === 'filled') {
          ctx.fillStyle = resolveColor(sq.colorType, sq.alpha * 0.42);
          ctx.fillRect(-half, -half, sq.size, sq.size);
          ctx.strokeStyle = resolveColor(sq.colorType, sq.alpha * 0.7);
          ctx.lineWidth = 0.8;
          ctx.strokeRect(-half, -half, sq.size, sq.size);
        } else if (sq.variant === 'diamond') {
          ctx.strokeStyle = resolveColor(sq.colorType, sq.alpha * 0.9);
          ctx.lineWidth = 1.1;
          ctx.strokeRect(-half, -half, sq.size, sq.size);
          // Inner faceted diamond cut line
          ctx.strokeStyle = resolveColor(sq.colorType, sq.alpha * 0.4);
          ctx.lineWidth = 0.7;
          ctx.strokeRect(-half * 0.55, -half * 0.55, sq.size * 0.55, sq.size * 0.55);
        } else {
          ctx.strokeStyle = resolveColor(sq.colorType, sq.alpha);
          ctx.lineWidth = 1;
          ctx.strokeRect(-half, -half, sq.size, sq.size);
        }

        ctx.restore();
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
