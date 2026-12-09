import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ChevronDown } from 'lucide-react';
import { ARTWORK, HERO } from '../data/character';
import { Waveform } from './Decorative';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', reduceMotion ? '0%' : '14%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, reduceMotion ? 1 : 0.25]);

  return (
    <section
      id="arrival"
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="hero-section relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-obsidian pt-24"
    >
      {/* Artwork */}
      <motion.div style={{ y: imageY }} className="pointer-events-none absolute inset-0 -z-10 scale-105">
        <img
          src={ARTWORK.banner}
          alt="Demon Cuts character artwork"
          fetchPriority="high"
          decoding="async"
          width={1344}
          height={756}
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Atmospheric overlays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-obsidian/55 sm:bg-obsidian/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(9,9,11,0.96)_0%,rgba(9,9,11,0.9)_36%,rgba(9,9,11,0.55)_62%,rgba(9,9,11,0.3)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_78%_35%,rgba(215,25,63,0.22),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-t from-obsidian via-obsidian/80 to-transparent"
      />
      <div aria-hidden="true" className="grain pointer-events-none absolute inset-0 -z-10 opacity-40" />

      {/* Right-edge frame rail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-28 right-6 hidden flex-col items-center gap-4 xl:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-muted [writing-mode:vertical-rl]">
          Archive Entry 00
        </span>
        <span className="h-24 w-px bg-gradient-to-b from-crimson/70 to-transparent" />
      </div>

      {/* Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative mx-auto w-full max-w-7xl px-5 pb-12 pt-8 sm:px-6 lg:px-10"
      >
        <div className="max-w-3xl">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.34em] text-muted"
          >
            <span className="h-px w-8 bg-crimson" aria-hidden="true" />
            <span>{HERO.eyebrow}</span>
          </motion.div>

          <motion.h1
            id="hero-title"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="hero-title mt-6 font-display font-semibold text-ink"
          >
            {HERO.headline}
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 font-display text-sm uppercase tracking-[0.42em] text-silver sm:text-base"
          >
            {HERO.subtitle}
          </motion.p>

          <motion.div
            aria-hidden="true"
            initial={reduceMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="hero-rule hairline mt-8 h-px w-full max-w-md origin-left"
          />

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="hero-lead mt-8 max-w-xl font-display text-xl italic leading-relaxed text-ink/90 sm:text-2xl"
          >
            “{HERO.line}”
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.46, ease: [0.16, 1, 0.3, 1] }}
            className="hero-ctas mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
          >
            <a
              href={HERO.primaryCta.href}
              className="group inline-flex items-center justify-between gap-4 border border-crimson-bright bg-crimson-bright px-6 py-4 font-mono text-xs uppercase tracking-[0.26em] text-obsidian transition-colors duration-300 hover:bg-ink hover:border-ink"
            >
              <span>{HERO.primaryCta.label}</span>
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={HERO.secondaryCta.href}
              className="group inline-flex items-center justify-between gap-4 border border-silver/25 bg-obsidian/40 px-6 py-4 font-mono text-xs uppercase tracking-[0.26em] text-ink backdrop-blur-sm transition-colors duration-300 hover:border-crimson/70"
            >
              <span>{HERO.secondaryCta.label}</span>
              <span aria-hidden="true" className="h-px w-6 bg-silver/40 transition-all duration-300 group-hover:w-10 group-hover:bg-crimson" />
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Lower rail: waveform motif, filmstrip edge, scroll cue */}
      <div className="relative z-10">
        <div className="mx-auto flex w-full max-w-7xl items-end justify-between gap-6 px-5 pb-6 sm:px-6 lg:px-10">
          <div className="hidden items-center gap-4 sm:flex">
            <Waveform bars={26} className="h-7" />
            <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-muted">
              Cuts · Clips · Sequences
            </span>
          </div>

          <a
            href="#dossier"
            className="group ml-auto flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.34em] text-muted transition-colors duration-300 hover:text-ink"
          >
            <span>Scroll</span>
            <span className="flex h-9 w-6 items-start justify-center border border-silver/25 p-1 transition-colors duration-300 group-hover:border-crimson">
              <ChevronDown className="h-3 w-3 text-crimson-bright animate-bounce" aria-hidden="true" />
            </span>
          </a>
        </div>

        <div aria-hidden="true" className="filmstrip mask-fade-edges h-3 w-full opacity-45" />
      </div>
    </section>
  );
}
