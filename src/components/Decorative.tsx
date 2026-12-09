import { cn } from '../lib/utils';

interface SigilProps {
  className?: string;
  size?: number;
  strokeWidth?: number;
}

/** Concentric seal used behind classified content and as a section watermark. */
export function Sigil({ className, size = 240, strokeWidth = 1 }: SigilProps) {
  const ticks = Array.from({ length: 36 }, (_, index) => index);
  const spokes = Array.from({ length: 12 }, (_, index) => index);

  return (
    <svg
      viewBox="0 0 240 240"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      aria-hidden="true"
      className={cn('select-none', className)}
    >
      <circle cx="120" cy="120" r="116" opacity="0.5" />
      <circle cx="120" cy="120" r="104" opacity="0.28" strokeDasharray="2 6" />
      <circle cx="120" cy="120" r="84" opacity="0.42" />
      <circle cx="120" cy="120" r="58" opacity="0.3" strokeDasharray="10 8" />
      <circle cx="120" cy="120" r="30" opacity="0.55" />
      {ticks.map((tick) => {
        const angle = (tick / ticks.length) * Math.PI * 2;
        const long = tick % 3 === 0;
        const inner = long ? 92 : 98;
        const outer = 104;
        return (
          <line
            key={`tick-${tick}`}
            x1={120 + Math.cos(angle) * inner}
            y1={120 + Math.sin(angle) * inner}
            x2={120 + Math.cos(angle) * outer}
            y2={120 + Math.sin(angle) * outer}
            opacity={long ? 0.7 : 0.3}
          />
        );
      })}
      {spokes.map((spoke) => {
        const angle = (spoke / spokes.length) * Math.PI * 2;
        return (
          <line
            key={`spoke-${spoke}`}
            x1={120 + Math.cos(angle) * 32}
            y1={120 + Math.sin(angle) * 32}
            x2={120 + Math.cos(angle) * 56}
            y2={120 + Math.sin(angle) * 56}
            opacity="0.25"
          />
        );
      })}
      <path d="M120 62 L164 142 L76 142 Z" opacity="0.5" />
      <path d="M120 178 L164 98 L76 98 Z" opacity="0.22" />
      <circle cx="120" cy="120" r="4" fill="currentColor" opacity="0.9" stroke="none" />
    </svg>
  );
}

interface CornerMarksProps {
  className?: string;
}

/** Four corner brackets used on framed cards. */
export function CornerMarks({ className }: CornerMarksProps) {
  const shared = 'absolute h-3 w-3 border-crimson/70 pointer-events-none';
  return (
    <span aria-hidden="true" className={cn('absolute inset-0', className)}>
      <span className={cn(shared, 'left-0 top-0 border-l border-t')} />
      <span className={cn(shared, 'right-0 top-0 border-r border-t')} />
      <span className={cn(shared, 'bottom-0 left-0 border-b border-l')} />
      <span className={cn(shared, 'bottom-0 right-0 border-b border-r')} />
    </span>
  );
}

interface WaveformProps {
  bars?: number;
  className?: string;
  active?: boolean;
}

/** Audio-style waveform motif. Animated only when `active` and motion is allowed. */
export function Waveform({ bars = 28, className, active = true }: WaveformProps) {
  const heights = Array.from({ length: bars }, (_, index) => {
    const wave = Math.sin(index * 0.55) * 0.35 + Math.sin(index * 1.3) * 0.2;
    return Math.round(18 + (wave + 0.55) * 46);
  });

  return (
    <div className={cn('flex h-8 items-center gap-[3px]', className)} aria-hidden="true">
      {heights.map((height, index) => (
        <span
          key={index}
          className={cn('w-[2px] bg-crimson/60', active && 'wave-bar')}
          style={{
            height: `${Math.max(8, Math.min(100, height))}%`,
            animationDelay: `${(index % 9) * 0.14}s`,
            animationDuration: `${1.5 + (index % 5) * 0.18}s`,
          }}
        />
      ))}
    </div>
  );
}
