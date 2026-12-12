import React, { useId } from 'react';
import { motion } from 'framer-motion';

export type LogoTone = 'on-dark' | 'on-light';

interface MahoraLogoProps {
  variant?: 'full' | 'monogram' | 'stacked' | 'wordmark';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  animateStroke?: boolean;
  animatedRing?: boolean;
  tone?: LogoTone;
  className?: string;
}

const SIZES = { sm: 30, md: 40, lg: 60, xl: 96 };

export const Asterisk: React.FC<{ className?: string; spin?: boolean }> = ({
  className = '',
  spin = false,
}) => (
  <svg
    viewBox="0 0 24 24"
    className={`${className} ${spin ? 'spin-slow' : ''}`}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.1"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" />
    <circle cx="12" cy="12" r="3.1" />
  </svg>
);

export const MahoraLogo: React.FC<MahoraLogoProps> = ({
  variant = 'full',
  size = 'md',
  animateStroke = false,
  animatedRing = false,
  tone = 'on-dark',
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const gradId = `mg-${uid}`;
  const px = SIZES[size];

  const stops =
    tone === 'on-dark'
      ? ['#8a6a45', '#e9d3b0', '#fff6e8', '#c9a26b']
      : ['#6b4f33', '#b98a5e', '#e8d3b0', '#8a6a45'];

  const draw = (delay: number, duration = 1.05) =>
    animateStroke
      ? {
          initial: { pathLength: 0, opacity: 0 },
          animate: {
            pathLength: 1,
            opacity: 1,
            transition: {
              pathLength: { delay, duration, ease: [0.22, 1, 0.36, 1] as const },
              opacity: { delay, duration: 0.25 },
            },
          },
        }
      : {
          initial: { pathLength: 1, opacity: 1 },
          animate: { pathLength: 1, opacity: 1 },
        };

  const monogram = (
    <div
      className="relative inline-flex shrink-0 items-center justify-center"
      style={{ width: px, height: px }}
    >
      <svg
        viewBox="0 0 100 100"
        width={px}
        height={px}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="10%" y1="4%" x2="90%" y2="96%">
            <stop offset="0%" stopColor={stops[0]} />
            <stop offset="32%" stopColor={stops[1]} />
            <stop offset="55%" stopColor={stops[2]} />
            <stop offset="100%" stopColor={stops[3]} />
          </linearGradient>
        </defs>

        {/* Fine outer ring */}
        <motion.circle
          cx="50"
          cy="50"
          r="46"
          stroke={`url(#${gradId})`}
          strokeWidth="0.9"
          strokeOpacity="0.55"
          {...draw(0, 1.15)}
        />

        {/* Dashed celestial orbit */}
        <circle
          cx="50"
          cy="50"
          r="39"
          stroke={`url(#${gradId})`}
          strokeWidth="0.8"
          strokeOpacity="0.4"
          strokeDasharray="1 5.5"
          className={animatedRing ? 'spin-slower' : ''}
          style={{ transformOrigin: '50px 50px' }}
        />

        {/* Crescent */}
        <motion.path
          d="M30 65 C37 75, 63 75, 70 65 C61 71, 39 71, 30 65 Z"
          fill={`url(#${gradId})`}
          fillOpacity={animateStroke ? 0 : 0.72}
          initial={animateStroke ? { pathLength: 0, opacity: 0, fillOpacity: 0 } : undefined}
          animate={
            animateStroke
              ? {
                  pathLength: 1,
                  opacity: 1,
                  fillOpacity: 0.75,
                  transition: { delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] },
                }
              : undefined
          }
        />

        {/* Architectural M */}
        <motion.path
          d="M31 64 L31 36 L50 55 L69 36 L69 64"
          stroke={`url(#${gradId})`}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          {...draw(0.28, 1.0)}
        />

        {/* Serif feet */}
        <motion.path
          d="M26 64 H36 M64 64 H74 M27 36 H33 M67 36 H73"
          stroke={`url(#${gradId})`}
          strokeWidth="1.3"
          strokeLinecap="round"
          {...draw(0.7, 0.5)}
        />

        {/* Radiance star */}
        <motion.path
          d="M50 15 L52.4 22.6 L60 25 L52.4 27.4 L50 35 L47.6 27.4 L40 25 L47.6 22.6 Z"
          fill={`url(#${gradId})`}
          initial={animateStroke ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: animateStroke ? 0.85 : 0, duration: 0.5 }}
          style={{ transformOrigin: '50px 25px' }}
        />
      </svg>
    </div>
  );

  const wordmark = (align: 'start' | 'center' = 'start') => (
    <div className={`flex flex-col ${align === 'center' ? 'items-center text-center' : 'items-start'}`}>
      <span
        className={`font-display leading-none ${
          variant === 'wordmark' ? 'text-[13vw] sm:text-[9vw] tracking-[0.14em]' : 'text-[17px] tracking-[0.3em]'
        } ${tone === 'on-dark' ? 'text-bone' : 'text-ink'}`}
      >
        MAHORA
      </span>
      <span
        className={`label-sm mt-1.5 ${tone === 'on-dark' ? 'text-bone/50' : 'text-ink/50'}`}
      >
        Maison de Beauté · Paris
      </span>
    </div>
  );

  if (variant === 'monogram') return <div className={className}>{monogram}</div>;

  if (variant === 'wordmark') {
    return (
      <div className={`select-none ${className}`} aria-label="MAHORA — Maison de Beauté">
        {wordmark('center')}
      </div>
    );
  }

  if (variant === 'stacked') {
    return (
      <div className={`inline-flex select-none flex-col items-center gap-4 ${className}`}>
        {monogram}
        <motion.div
          className="flex flex-col items-center text-center"
          initial={animateStroke ? { opacity: 0, y: 10 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: animateStroke ? 0.7 : 0, duration: 0.7 }}
        >
          <span
            className={`font-display text-2xl leading-none tracking-[0.3em] sm:text-3xl ${
              tone === 'on-dark' ? 'text-bone' : 'text-ink'
            }`}
          >
            MAHORA
          </span>
          <span
            className={`label-sm mt-2 ${tone === 'on-dark' ? 'text-bone/50' : 'text-ink/50'}`}
          >
            Maison de Beauté · Paris
          </span>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`inline-flex select-none items-center gap-2.5 ${className}`}>
      {monogram}
      {wordmark('start')}
    </div>
  );
};
