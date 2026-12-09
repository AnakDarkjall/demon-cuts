import { WEAKNESSES } from '../data/weaknesses';
import { Reveal, SectionHeader } from './Reveal';

const severityTone: Record<string, string> = {
  Structural: 'border-silver/20 text-silver',
  Situational: 'border-silver/20 text-silver',
  Unresolved: 'border-crimson-deep/70 text-crimson-bright',
};

export function WeaknessSection() {
  return (
    <section
      id="flaw"
      aria-labelledby="flaw-title"
      className="relative border-t border-silver/10 bg-obsidian py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_85%_20%,rgba(49,11,24,0.5),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <SectionHeader id="flaw-title" eyebrow={WEAKNESSES.eyebrow} title={WEAKNESSES.title} intro={WEAKNESSES.intro} />

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-5">
          {WEAKNESSES.items.map((item, index) => (
            <Reveal as="li" key={item.index} delay={index * 0.05}>
              <article className="group relative flex h-full flex-col justify-between border border-dashed border-silver/15 bg-surface/30 p-6 transition-colors duration-500 hover:border-crimson-deep hover:bg-surface/60 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] tracking-[0.3em] text-muted">Variable {item.index}</span>
                  <span
                    className={`border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.26em] ${severityTone[item.severity]}`}
                  >
                    {item.severity}
                  </span>
                </div>

                <div className="mt-8">
                  <h3 className="font-display text-xl tracking-[0.1em] text-ink sm:text-2xl">{item.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">{item.description}</p>
                </div>

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 right-4 font-display text-5xl leading-none text-silver/[0.06] transition-colors duration-500 group-hover:text-crimson/15"
                >
                  ?
                </span>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
