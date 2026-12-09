import type { PersonalityTrait } from '../data/personality';
import { PERSONALITY } from '../data/personality';
import { Reveal, SectionHeader } from './Reveal';

function TraitGlyph({ glyph }: { glyph: PersonalityTrait['glyph'] }) {
  const shared = {
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1,
    'aria-hidden': true as const,
    className: 'h-10 w-10 text-crimson-bright-bright transition-colors duration-500 group-hover:text-crimson-bright',
  };

  switch (glyph) {
    case 'stillness':
      return (
        <svg {...shared}>
          <circle cx="24" cy="24" r="16" opacity="0.4" />
          <circle cx="24" cy="24" r="8" opacity="0.8" />
          <line x1="4" y1="24" x2="14" y2="24" />
          <line x1="34" y1="24" x2="44" y2="24" />
        </svg>
      );
    case 'lattice':
      return (
        <svg {...shared}>
          <rect x="8" y="8" width="32" height="32" opacity="0.35" />
          <line x1="24" y1="8" x2="24" y2="40" opacity="0.7" />
          <line x1="8" y1="24" x2="40" y2="24" opacity="0.7" />
          <circle cx="24" cy="24" r="3" />
          <circle cx="16" cy="16" r="1.5" opacity="0.6" />
          <circle cx="32" cy="32" r="1.5" opacity="0.6" />
        </svg>
      );
    case 'thread':
      return (
        <svg {...shared}>
          <path d="M6 30 C 18 6, 30 42, 42 18" />
          <path d="M6 18 C 18 42, 30 6, 42 30" opacity="0.45" />
          <circle cx="24" cy="24" r="2.5" />
        </svg>
      );
    case 'hourglass':
      return (
        <svg {...shared}>
          <path d="M14 8 H34 L24 24 Z" opacity="0.75" />
          <path d="M14 40 H34 L24 24 Z" opacity="0.4" />
          <line x1="10" y1="8" x2="38" y2="8" />
          <line x1="10" y1="40" x2="38" y2="40" />
        </svg>
      );
    case 'lone':
      return (
        <svg {...shared}>
          <circle cx="24" cy="24" r="17" opacity="0.25" strokeDasharray="3 5" />
          <circle cx="24" cy="24" r="10" opacity="0.5" />
          <circle cx="24" cy="24" r="3.5" />
        </svg>
      );
    case 'veil':
      return (
        <svg {...shared}>
          <path d="M8 34 C 14 14, 34 14, 40 34" />
          <path d="M8 28 C 14 10, 34 10, 40 28" opacity="0.45" />
          <line x1="8" y1="38" x2="40" y2="38" opacity="0.3" />
        </svg>
      );
  }
}

export function PersonalitySection() {
  return (
    <section
      id="mind"
      aria-labelledby="mind-title"
      className="relative border-t border-silver/10 bg-surface py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <SectionHeader id="mind-title" eyebrow={PERSONALITY.eyebrow} title={PERSONALITY.title} intro={PERSONALITY.intro} />

        <ul className="mt-14 grid gap-px border border-silver/10 bg-silver/10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {PERSONALITY.traits.map((trait, index) => (
            <Reveal as="li" key={trait.index} delay={index * 0.06} className="bg-obsidian">
              <article className="group flex h-full flex-col justify-between p-7 transition-colors duration-500 hover:bg-surface-2 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs tracking-[0.3em] text-muted">{trait.index}</span>
                  <TraitGlyph glyph={trait.glyph} />
                </div>

                <div className="mt-10">
                  <h3 className="font-display text-xl tracking-[0.1em] text-ink transition-colors duration-500 group-hover:text-crimson-bright sm:text-2xl">
                    {trait.title}
                  </h3>
                  <span aria-hidden="true" className="mt-4 block h-px w-12 bg-silver/25 transition-all duration-500 group-hover:w-20 group-hover:bg-crimson" />
                  <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">{trait.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
