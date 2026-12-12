import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createLuxuryFallbackSvg } from '../utils/format';

interface SmartImageProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src: string;
  fallbackSrcs?: string[];
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  accentHex?: string;
  wrapperClassName?: string;
  tone?: 'dark' | 'light';
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  fallbackSrcs = [],
  fallbackTitle = 'MAHORA',
  fallbackSubtitle = 'MAISON DE BEAUTÉ',
  accentHex = '#D9BE97',
  alt,
  className = '',
  wrapperClassName = '',
  tone = 'dark',
  onLoad,
  ...rest
}) => {
  const imgRef = useRef<HTMLImageElement | null>(null);

  const candidates = useMemo(() => {
    const svgFallback = createLuxuryFallbackSvg(fallbackTitle, fallbackSubtitle, accentHex);
    const unique = Array.from(new Set([src, ...fallbackSrcs.filter(Boolean)]));
    return [...unique, svgFallback];
  }, [src, fallbackSrcs, fallbackTitle, fallbackSubtitle, accentHex]);

  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setIndex(0);
    setLoaded(false);
  }, [src]);

  const currentSrc = candidates[Math.min(index, candidates.length - 1)];

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) setLoaded(true);
  }, [currentSrc]);

  return (
    <div
      className={`relative overflow-hidden ${tone === 'light' ? 'bg-bone-2' : 'bg-ink-2'} ${wrapperClassName}`}
    >
      {!loaded && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-10 ${
            tone === 'light' ? 'skeleton-light' : 'skeleton-dark'
          }`}
        />
      )}
      <img
        {...rest}
        ref={imgRef}
        src={currentSrc}
        alt={alt}
        loading={rest.loading ?? 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        onError={() => {
          setIndex((prev) => {
            if (prev < candidates.length - 1) return prev + 1;
            setLoaded(true);
            return prev;
          });
        }}
        className={`transition-opacity duration-500 ease-out ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  );
};
