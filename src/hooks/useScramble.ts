import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from './useMediaQuery';

const GLYPHS = '▚▞█▓▒░#%&@$*+=<>/\\|01';

interface ScrambleOptions {
  text: string;
  active: boolean;
  duration?: number;
}

/**
 * Cipher-style text reveal. Decodes left-to-right while unrevealed characters
 * flicker. With reduced motion the text is set immediately.
 */
export function useScramble({ text, active, duration = 900 }: ScrambleOptions): string {
  const reducedMotion = usePrefersReducedMotion();
  const [output, setOutput] = useState(active ? text : '');
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    if (!active) {
      setOutput('');
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      return;
    }

    if (reducedMotion) {
      setOutput(text);
      return;
    }

    const start = performance.now();
    const characters = Array.from(text);

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const settled = Math.floor(progress * characters.length);
      const next = characters
        .map((char, index) => {
          if (char === ' ') return ' ';
          if (index < settled) return char;
          const pool = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          return index < settled + 3 ? pool : '·';
        })
        .join('');
      setOutput(next);
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick);
      } else {
        setOutput(text);
      }
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, [text, active, duration, reducedMotion]);

  return output;
}
