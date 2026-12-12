import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Asterisk, MahoraLogo } from './MahoraLogo';
import { toPersianDigits } from '../utils/format';

interface PreloaderProps {
  onComplete: () => void;
}

interface Particle {
  x: number;
  y: number;
  startX: number;
  startY: number;
  targetAngle: number;
  targetRadius: number;
  size: number;
  alpha: number;
  speed: number;
  phase: number;
  tint: number;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const phaseRef = useRef<'intro' | 'curtain' | 'done'>('intro');
  const completedRef = useRef(false);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'intro' | 'curtain' | 'done'>('intro');

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    phaseRef.current = 'curtain';
    setPhase('curtain');
    onComplete();
    window.setTimeout(() => {
      phaseRef.current = 'done';
      setPhase('done');
    }, 900);
  }, [onComplete]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let lastInt = -1;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const count = Math.min(120, Math.max(64, Math.floor((width * height) / 15000)));
    const particles: Particle[] = Array.from({ length: count }, (_, i) => {
      const angle = Math.random() * Math.PI * 2;
      const dist = Math.max(width, height) * (0.36 + Math.random() * 0.44);
      return {
        x: 0,
        y: 0,
        startX: width / 2 + Math.cos(angle) * dist,
        startY: height / 2 + Math.sin(angle) * dist,
        targetAngle: (i / count) * Math.PI * 2 + Math.random() * 0.3,
        targetRadius: 58 + Math.random() * 86,
        size: 0.8 + Math.random() * 2.2,
        alpha: 0.2 + Math.random() * 0.7,
        speed: 0.6 + Math.random() * 0.8,
        phase: Math.random() * Math.PI * 2,
        tint: Math.random(),
      };
    });

    const start = performance.now();
    const duration = 1850;

    const render = (now: number) => {
      if (phaseRef.current !== 'intro') return;
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const ease = 1 - Math.pow(1 - t, 3);

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2 - 8;
      const bloom = ctx.createRadialGradient(cx, cy, 8, cx, cy, 300 * (0.5 + ease * 0.6));
      bloom.addColorStop(0, `rgba(217, 190, 151, ${0.16 * ease})`);
      bloom.addColorStop(0.55, `rgba(169, 124, 79, ${0.06 * ease})`);
      bloom.addColorStop(1, 'rgba(10, 10, 11, 0)');
      ctx.fillStyle = bloom;
      ctx.fillRect(0, 0, width, height);

      for (const p of particles) {
        const swirl = p.targetAngle + elapsed * 0.0006 * p.speed + (1 - ease) * 2.4;
        const tx = cx + Math.cos(swirl) * p.targetRadius;
        const ty = cy + Math.sin(swirl) * p.targetRadius;
        p.x = p.startX + (tx - p.startX) * ease;
        p.y = p.startY + (ty - p.startY) * ease;

        const twinkle = 0.6 + 0.4 * Math.sin(elapsed * 0.005 * p.speed + p.phase);
        const a = p.alpha * twinkle * (0.3 + 0.7 * ease);

        ctx.beginPath();
        ctx.fillStyle =
          p.tint > 0.66
            ? `rgba(244, 240, 232, ${a})`
            : p.tint > 0.3
              ? `rgba(217, 190, 151, ${a})`
              : `rgba(169, 124, 79, ${a})`;
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        if (p.size > 2) {
          ctx.beginPath();
          ctx.fillStyle = `rgba(217, 190, 151, ${a * 0.2})`;
          ctx.arc(p.x, p.y, p.size * 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const pct = Math.round(ease * 100);
      if (barRef.current) barRef.current.style.width = `${(ease * 100).toFixed(1)}%`;
      if (pct !== lastInt) {
        lastInt = pct;
        setProgress(pct);
      }
      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    const timer = window.setTimeout(finishIntro, 1950);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      window.removeEventListener('resize', resize);
    };
  }, [finishIntro]);

  if (phase === 'done') return null;

  return (
    <div
      className={`fixed inset-0 z-[100] overflow-hidden bg-ink ${
        phase === 'curtain' ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
      aria-label="در حال بارگذاری ماهورا"
    >
      {/* Editorial hairline frame */}
      <div className="pointer-events-none absolute inset-3 sm:inset-5 border border-bone/12" />

      {/* Split curtains with a bone seam */}
      <motion.div
        className="absolute inset-y-0 right-0 w-1/2 bg-ink border-l border-bone/25"
        initial={{ x: '0%' }}
        animate={{ x: phase === 'curtain' ? '102%' : '0%' }}
        transition={{ duration: 0.88, ease: [0.76, 0, 0.24, 1] }}
      />
      <motion.div
        className="absolute inset-y-0 left-0 w-1/2 bg-ink border-r border-bone/25"
        initial={{ x: '0%' }}
        animate={{ x: phase === 'curtain' ? '-102%' : '0%' }}
        transition={{ duration: 0.88, ease: [0.76, 0, 0.24, 1] }}
      />

      <AnimatePresence>
        {phase === 'intro' && (
          <motion.div
            key="preloader-content"
            className="absolute inset-0 flex flex-col items-center justify-center px-6"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.4 } }}
          >
            <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

            {/* Rotating asterisk behind the monogram */}
            <Asterisk className="absolute h-56 w-56 text-bone/[0.07] spin-slow" />

            <div className="relative z-10 flex flex-col items-center">
              <MahoraLogo variant="stacked" size="xl" animateStroke animatedRing />

              <div className="mt-10 w-56 sm:w-64">
                <div className="relative h-px w-full overflow-hidden bg-bone/15">
                  <div
                    ref={barRef}
                    className="absolute inset-y-0 right-0 bg-gradient-to-l from-champagne via-bone to-bronze"
                    style={{ width: '0%' }}
                  />
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="label-sm text-bone/45">Ouverture de la maison</span>
                  <span className="num text-sm text-champagne">{toPersianDigits(progress)}٪</span>
                </div>
              </div>

              <button
                type="button"
                onClick={finishIntro}
                className="label-sm mt-8 text-bone/40 transition-colors hover:text-bone"
              >
                Entrée directe ←
              </button>
            </div>

            <div className="absolute inset-x-6 bottom-8 flex items-center justify-between sm:inset-x-10">
              <span className="label-sm text-bone/35">Édition MMXXVI</span>
              <span className="label-sm text-bone/35">Grasse · Paris · Milan</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
