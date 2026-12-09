import { useEffect, useRef, useState } from 'react';
import { useHasFinePointer, usePrefersReducedMotion } from '../hooks/useMediaQuery';

/**
 * Desktop-only ring cursor. It is purely additive: the native cursor stays
 * visible, so nothing becomes harder to reach. Disabled on touch pointers and
 * when reduced motion is requested.
 */
export function CustomCursor() {
  const finePointer = useHasFinePointer();
  const reduceMotion = usePrefersReducedMotion();
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!finePointer || reduceMotion) return;
    const ring = ringRef.current;
    if (!ring) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let frame = 0;

    const onMove = (event: MouseEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!visible) setVisible(true);
      const element = event.target as HTMLElement | null;
      setHovering(Boolean(element?.closest('a, button, [data-cursor="interactive"]')));
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      ring.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [finePointer, reduceMotion, visible]);

  if (!finePointer || reduceMotion) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50 -ml-4 -mt-4 h-8 w-8 rounded-full border transition-[opacity,border-color,background-color] duration-300"
      style={{
        opacity: visible ? 1 : 0,
        borderColor: hovering ? 'rgba(215, 25, 63, 0.9)' : 'rgba(198, 198, 204, 0.35)',
        backgroundColor: hovering ? 'rgba(215, 25, 63, 0.12)' : 'transparent',
      }}
    />
  );
}
