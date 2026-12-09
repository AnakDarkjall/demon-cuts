import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import { cn } from '../lib/utils';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: 'div' | 'li' | 'article' | 'section';
}

/** Fade-and-rise entrance that respects prefers-reduced-motion. */
export function Reveal({ children, className, delay = 0, y = 18, as = 'div' }: RevealProps) {
  const reduceMotion = useReducedMotion();
  const Component = motion[as];

  if (reduceMotion) {
    return <Component className={className}>{children}</Component>;
  }

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Component>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: 'left' | 'center';
  id?: string;
  className?: string;
}

export function SectionHeader({ eyebrow, title, intro, align = 'left', id, className }: SectionHeaderProps) {
  return (
    <Reveal className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      <div
        className={cn(
          'flex items-center gap-3 text-[11px] uppercase tracking-[0.34em] text-muted font-mono',
          align === 'center' && 'justify-center',
        )}
      >
        <span className="h-px w-8 bg-crimson/70" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2
        id={id}
        className="mt-5 font-display text-3xl leading-[1.1] tracking-[0.06em] text-ink sm:text-4xl lg:text-5xl"
      >
        {title}
      </h2>
      {intro ? <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{intro}</p> : null}
    </Reveal>
  );
}
