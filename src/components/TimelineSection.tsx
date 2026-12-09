import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TIMELINE } from '../data/timeline';
import { cn } from '../lib/utils';
import { Reveal, SectionHeader } from './Reveal';

const statusTone: Record<string, string> = {
  Recorded: 'border-silver/25 text-silver',
  'In progress': 'border-crimson/60 text-crimson-bright',
  Unwritten: 'border-dashed border-silver/30 text-muted',
};

export function TimelineSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const phases = TIMELINE.phases;
  const phase = phases[activeIndex];
  const progress = phases.length > 1 ? activeIndex / (phases.length - 1) : 0;

  const go = (next: number) => {
    if (next < 0 || next > phases.length - 1) return;
    setActiveIndex(next);
  };

  return (
    <section
      id="rise"
      aria-labelledby="rise-title"
      className="relative border-t border-silver/10 bg-surface py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <SectionHeader id="rise-title" eyebrow={TIMELINE.eyebrow} title={TIMELINE.title} intro={TIMELINE.intro} />

        {/* Horizontal rail (desktop) */}
        <Reveal className="mt-16 hidden lg:block">
          <div className="relative pt-4">
            <div aria-hidden="true" className="absolute left-0 right-0 top-[26px] h-px bg-silver/15" />
            <div
              aria-hidden="true"
              className="absolute left-0 top-[26px] h-px bg-crimson transition-all duration-700"
              style={{ width: `${progress * 100}%` }}
            />

            <div role="group" aria-label="Progression phases" className="relative grid grid-cols-5">
              {phases.map((item, index) => {
                const isSelected = index === activeIndex;
                const isReached = index <= activeIndex;
                return (
                  <button
                    key={item.phase}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveIndex(index)}
                    onKeyDown={(event) => {
                      if (event.key === 'ArrowRight') {
                        event.preventDefault();
                        go(Math.min(index + 1, phases.length - 1));
                      } else if (event.key === 'ArrowLeft') {
                        event.preventDefault();
                        go(Math.max(index - 1, 0));
                      }
                    }}
                    className="group flex flex-col items-start gap-4 pr-4 text-left"
                  >
                    <span
                      className={cn(
                        'relative z-10 flex h-5 w-5 items-center justify-center rounded-full border transition-colors duration-500',
                        isSelected
                          ? 'border-crimson bg-obsidian'
                          : isReached
                            ? 'border-crimson/70 bg-obsidian'
                            : 'border-silver/30 bg-surface group-hover:border-silver/60',
                      )}
                    >
                      <span
                        className={cn(
                          'h-2 w-2 rounded-full transition-colors duration-500',
                          isSelected ? 'bg-crimson' : isReached ? 'bg-crimson/60' : 'bg-transparent',
                        )}
                      />
                    </span>

                    <span className="flex flex-col gap-1">
                      <span
                        className={cn(
                          'font-mono text-[10px] uppercase tracking-[0.3em] transition-colors duration-300',
                          isSelected ? 'text-crimson-bright' : 'text-muted',
                        )}
                      >
                        {item.phase}
                      </span>
                      <span
                        className={cn(
                          'font-display text-lg tracking-[0.1em] transition-colors duration-300',
                          isSelected ? 'text-ink' : 'text-muted group-hover:text-ink',
                        )}
                      >
                        {item.name}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Vertical rail (mobile / tablet) */}
        <Reveal className="mt-12 lg:hidden">
          <div className="relative pl-8">
            <span aria-hidden="true" className="absolute left-[9px] top-2 h-[calc(100%-1rem)] w-px bg-silver/15" />
            <span
              aria-hidden="true"
              className="absolute left-[9px] top-2 w-px bg-crimson transition-all duration-700"
              style={{ height: `calc(${progress * 100}% - ${progress}rem)` }}
            />

            <div role="group" aria-label="Progression phases" className="space-y-2">
              {phases.map((item, index) => {
                const isSelected = index === activeIndex;
                const isReached = index <= activeIndex;
                return (
                  <button
                    key={item.phase}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveIndex(index)}
                    className="relative flex w-full items-center gap-4 py-2 text-left"
                  >
                    <span
                      className={cn(
                        'absolute -left-8 flex h-5 w-5 items-center justify-center rounded-full border transition-colors duration-500',
                        isSelected ? 'border-crimson bg-obsidian' : isReached ? 'border-crimson/70 bg-obsidian' : 'border-silver/30 bg-surface',
                      )}
                    >
                      <span
                        className={cn(
                          'h-2 w-2 rounded-full',
                          isSelected ? 'bg-crimson' : isReached ? 'bg-crimson/60' : 'bg-transparent',
                        )}
                      />
                    </span>
                    <span className="flex flex-col">
                      <span className={cn('font-mono text-[10px] uppercase tracking-[0.3em]', isSelected ? 'text-crimson-bright' : 'text-muted')}>
                        {item.phase}
                      </span>
                      <span className={cn('font-display text-lg tracking-[0.1em]', isSelected ? 'text-ink' : 'text-muted')}>
                        {item.name}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Detail */}
        <div className="mt-10 lg:mt-14">
          <div id="phase-panel" aria-live="polite" className="frame relative p-6 sm:p-8 lg:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={phase.phase}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="grid gap-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-5">
                  <span
                    aria-hidden="true"
                    className="block font-display text-7xl leading-none text-transparent [-webkit-text-stroke:1px_rgba(215,25,63,0.45)] sm:text-8xl"
                  >
                    {phase.roman}
                  </span>
                  <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.32em] text-muted">{phase.phase}</p>
                  <h3 className="mt-3 font-display text-2xl tracking-[0.1em] text-ink sm:text-3xl">{phase.name}</h3>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <span
                      className={`border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.26em] ${statusTone[phase.status]}`}
                    >
                      {phase.status}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-muted">{phase.marker}</span>
                  </div>
                </div>

                <div className="lg:col-span-7 lg:border-l lg:border-silver/10 lg:pl-10">
                  <p className="font-display text-lg italic leading-relaxed text-ink/90 sm:text-xl">{phase.summary}</p>
                  <p className="mt-5 text-sm leading-relaxed text-muted sm:text-[15px]">{phase.description}</p>

                  <div className="mt-8 flex items-center justify-between gap-4 border-t border-silver/10 pt-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
                      {String(activeIndex + 1).padStart(2, '0')} / {String(phases.length).padStart(2, '0')}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => go(activeIndex - 1)}
                        disabled={activeIndex === 0}
                        aria-label="Previous phase"
                        className="flex h-9 w-9 items-center justify-center border border-silver/15 text-ink transition-colors duration-300 hover:border-crimson disabled:cursor-not-allowed disabled:border-silver/10 disabled:text-muted/40"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => go(activeIndex + 1)}
                        disabled={activeIndex === phases.length - 1}
                        aria-label="Next phase"
                        className="flex h-9 w-9 items-center justify-center border border-silver/15 text-ink transition-colors duration-300 hover:border-crimson disabled:cursor-not-allowed disabled:border-silver/10 disabled:text-muted/40"
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <p className="mt-6 border-l border-crimson-deep/80 pl-4 font-mono text-[11px] leading-relaxed text-muted">
            {TIMELINE.disclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
