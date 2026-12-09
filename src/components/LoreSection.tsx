import { useMemo, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { LORE } from '../data/lore';
import { useActiveSection } from '../hooks/useActiveSection';
import { cn } from '../lib/utils';
import { Reveal, SectionHeader } from './Reveal';

export function LoreSection() {
  const chaptersRef = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();
  const chapterIds = useMemo(() => LORE.chapters.map((chapter) => `lore-${chapter.number}`), []);
  const activeChapter = useActiveSection(chapterIds);

  const { scrollYProgress } = useScroll({
    target: chaptersRef,
    offset: ['start 70%', 'end 60%'],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  const active = LORE.chapters.find((chapter) => `lore-${chapter.number}` === activeChapter) ?? LORE.chapters[0];

  return (
    <section
      id="transcendence"
      aria-labelledby="transcendence-title"
      className="relative overflow-hidden border-t border-silver/10 bg-obsidian py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_50%_at_50%_0%,rgba(125,16,41,0.18),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <SectionHeader
          id="transcendence-title"
          eyebrow={LORE.eyebrow}
          title={LORE.title}
          intro={LORE.intro}
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Chapter rail */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="relative pl-6">
                <span aria-hidden="true" className="absolute left-0 top-0 h-full w-px bg-silver/10" />
                <motion.span
                  aria-hidden="true"
                  style={{ scaleY: reduceMotion ? 1 : progress }}
                  className="absolute left-0 top-0 h-full w-px origin-top bg-crimson"
                />

                <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-muted">Chapters</p>

                <ol className="mt-6 space-y-1">
                  {LORE.chapters.map((chapter) => {
                    const id = `lore-${chapter.number}`;
                    const isActive = activeChapter === id;
                    return (
                      <li key={chapter.number}>
                        <a
                          href={`#${id}`}
                          aria-current={isActive ? 'true' : undefined}
                          className={cn(
                            'group flex items-baseline gap-4 py-2.5 transition-colors duration-300',
                            isActive ? 'text-ink' : 'text-muted hover:text-ink',
                          )}
                        >
                          <span
                            className={cn(
                              'font-mono text-[11px] tracking-[0.28em] transition-colors duration-300',
                              isActive ? 'text-crimson-bright' : 'text-muted',
                            )}
                          >
                            {chapter.roman}
                          </span>
                          <span className="font-display text-lg tracking-[0.1em]">{chapter.title}</span>
                        </a>
                      </li>
                    );
                  })}
                </ol>

                <div aria-hidden="true" className="pointer-events-none mt-10 hidden lg:block">
                  <span className="block font-display text-[7rem] leading-none text-transparent [-webkit-text-stroke:1px_rgba(198,198,204,0.12)]">
                    {active.roman}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Chapters */}
          <div ref={chaptersRef} className="space-y-20 lg:col-span-8 lg:space-y-28">
            {LORE.chapters.map((chapter, index) => (
              <Reveal
                key={chapter.number}
                as="article"
                delay={0.05}
                className={cn('relative scroll-mt-28', index === 0 && 'pt-0')}
              >
                <div id={`lore-${chapter.number}`} className="scroll-mt-28">
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.34em] text-crimson-bright">
                      Chapter {chapter.roman}
                    </span>
                    <span aria-hidden="true" className="h-px flex-1 bg-silver/10" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted">{chapter.tag}</span>
                  </div>

                  <h3 className="mt-6 font-display text-3xl leading-tight tracking-[0.08em] text-ink sm:text-4xl">
                    {chapter.title}
                  </h3>

                  <div className="mt-6 space-y-5">
                    {chapter.paragraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 24)} className="text-base leading-relaxed text-silver/85 sm:text-lg">
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  <p className="mt-8 border-l border-crimson/60 pl-5 font-display text-lg italic text-ink/90 sm:text-xl">
                    {chapter.echo}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
