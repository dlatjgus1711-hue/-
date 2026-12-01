import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  speed: number;
  color: string;
}

export function StarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const auroraRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let stars: Star[] = [];
    let rafId = 0;

    const createStars = () => {
      const count = Math.min(115, Math.floor((canvas.width * canvas.height) / 13500));
      stars = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.45 + 0.4,
        alpha: Math.random() * 0.75 + 0.2,
        speed: (Math.random() - 0.5) * 0.015,
        color:
          i % 3 === 0
            ? '#F4C95D'
            : i % 5 === 0
              ? '#F4A28C'
              : i % 7 === 0
                ? '#34D399'
                : '#E2E8F0',
      }));
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = s.alpha;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      createStars();
      if (prefersReducedMotion) {
        drawStatic();
      }
    };

    const animateStars = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        s.alpha += s.speed;
        if (s.alpha > 0.92 || s.alpha < 0.15) {
          s.speed = -s.speed;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = s.alpha;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(animateStars);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (auroraRef.current) {
        auroraRef.current.style.transform = `translate3d(${e.clientX - 290}px, ${e.clientY - 290}px, 0)`;
      }
    };

    resizeCanvas();
    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(animateStars);
    }

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 w-full h-full pointer-events-none z-0"
      />
      <div
        ref={auroraRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-[580px] h-[580px] rounded-full pointer-events-none z-0 blur-[26px] hidden md:block"
        style={{
          transform: 'translate3d(30vw, 15vh, 0)',
          background:
            'radial-gradient(circle, rgba(244, 201, 93, 0.13) 0%, rgba(244, 162, 140, 0.08) 38%, rgba(52, 211, 153, 0.05) 65%, transparent 78%)',
        }}
      />
    </>
  );
}
