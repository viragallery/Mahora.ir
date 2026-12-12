import React, { useEffect, useRef, useState } from 'react';

/**
 * Precision magnetic cursor with difference blending so it stays legible on both
 * the ink (dark) and bone (light) editorial surfaces.
 */
export const MagneticCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const chipRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    if (!mq.matches) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    let mouseX = -200;
    let mouseY = -200;
    let ringX = -200;
    let ringY = -200;
    let visible = false;
    let suppressed = false;
    let pressed = false;
    let ringScale = 1;
    let activeMagneticEl: HTMLElement | null = null;
    let lastHovered = false;
    let lastLabel: string | null = null;
    let raf = 0;

    const resetMagnetic = () => {
      if (activeMagneticEl) {
        activeMagneticEl.style.transform = '';
        activeMagneticEl = null;
      }
    };

    const setOpacity = (v: string) => {
      if (dotRef.current) dotRef.current.style.opacity = v;
      if (ringRef.current) ringRef.current.style.opacity = v;
    };

    const onMove = (e: PointerEvent) => {
      const rawX = e.clientX;
      const rawY = e.clientY;

      if (!visible) {
        visible = true;
        ringX = rawX;
        ringY = rawY;
      }

      const target = e.target as HTMLElement | null;
      suppressed = Boolean(target?.closest('[data-hide-cursor]'));
      setOpacity(visible && !suppressed ? '1' : '0');

      const interactive = target?.closest(
        'a, button, [role="button"], [data-magnetic]'
      ) as HTMLElement | null;
      const labelEl = target?.closest('[data-cursor-label]') as HTMLElement | null;
      const nextHovered = Boolean(interactive || labelEl);
      const nextLabel = labelEl?.dataset.cursorLabel || null;

      if (nextHovered !== lastHovered) {
        lastHovered = nextHovered;
        setHovered(nextHovered);
      }
      if (nextLabel !== lastLabel) {
        lastLabel = nextLabel;
        setLabel(nextLabel);
      }

      const mag = target?.closest('[data-magnetic]') as HTMLElement | null;
      if (mag !== activeMagneticEl) {
        resetMagnetic();
        activeMagneticEl = mag;
      }

      if (mag) {
        const rect = mag.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = Math.max(-6, Math.min(6, (rawX - cx) * 0.18));
        const dy = Math.max(-5, Math.min(5, (rawY - cy) * 0.22));
        mag.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
        mouseX = rawX + (cx - rawX) * 0.15;
        mouseY = rawY + (cy - rawY) * 0.15;
      } else {
        mouseX = rawX;
        mouseY = rawY;
      }
    };

    const onDown = () => {
      pressed = true;
    };
    const onUp = () => {
      pressed = false;
    };
    const onLeave = () => {
      visible = false;
      resetMagnetic();
      setOpacity('0');
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.2;
      ringY += (mouseY - ringY) * 0.2;
      const targetScale = pressed ? 0.82 : 1;
      ringScale += (targetScale - ringScale) * 0.25;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX.toFixed(1)}px, ${mouseY.toFixed(1)}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) translate(-50%, -50%) scale(${ringScale.toFixed(3)})`;
      }
      if (chipRef.current) {
        chipRef.current.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      resetMagnetic();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      document.body.classList.remove('has-custom-cursor');
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Difference-blended ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[121] rounded-full border"
        style={{
          opacity: 0,
          width: label ? 0 : hovered ? 44 : 30,
          height: label ? 0 : hovered ? 44 : 30,
          borderColor: '#ffffff',
          mixBlendMode: 'difference',
          transition:
            'width 0.28s cubic-bezier(0.22,1,0.36,1), height 0.28s cubic-bezier(0.22,1,0.36,1), opacity 0.25s ease',
          willChange: 'transform',
        }}
      />

      {/* Difference-blended core dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[122] rounded-full bg-white"
        style={{
          opacity: 0,
          width: 5,
          height: 5,
          mixBlendMode: 'difference',
          transition: 'opacity 0.25s ease',
          willChange: 'transform',
        }}
      />

      {/* Context label chip (normal blend for legibility) */}
      <div
        ref={chipRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[123] flex items-center justify-center rounded-full bg-bone px-3 py-1.5 text-ink shadow-[0_8px_24px_rgba(0,0,0,0.35)]"
        style={{
          opacity: label ? 1 : 0,
          transition: 'opacity 0.2s ease',
          willChange: 'transform',
        }}
      >
        <span className="font-fa whitespace-nowrap text-[10px] font-medium">{label}</span>
      </div>
    </>
  );
};
