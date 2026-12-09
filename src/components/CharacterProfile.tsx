import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Lock, Unlock } from 'lucide-react';
import { ARTWORK, DOSSIER, IDENTITY } from '../data/character';
import { useScramble } from '../hooks/useScramble';
import { CornerMarks, Sigil } from './Decorative';
import { Reveal, SectionHeader } from './Reveal';
import { cn } from '../lib/utils';

function ClassifiedValue({ value }: { value: string }) {
  const [revealed, setRevealed] = useState(false);
  const scrambled = useScramble({ text: value, active: revealed, duration: 1100 });

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="min-w-[9rem]">
        {revealed ? (
          <span className="font-display text-lg tracking-[0.22em] text-crimson-bright sm:text-xl">
            {scrambled || value}
          </span>
        ) : (
          <span
            className="redact inline-block h-5 w-40 align-middle"
            role="img"
            aria-label="Classified. Reveal to read the true name."
          />
        )}
      </span>

      <button
        type="button"
        onClick={() => setRevealed((current) => !current)}
        aria-expanded={revealed}
        className={cn(
          'inline-flex items-center gap-2 border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.24em] transition-colors duration-300',
          revealed
            ? 'border-silver/20 text-muted hover:border-silver/40 hover:text-ink'
            : 'border-crimson/70 bg-crimson/10 text-ink hover:bg-crimson-bright hover:text-obsidian',
        )}
      >
        {revealed ? (
          <>
            <Lock className="h-3 w-3" aria-hidden="true" />
            <span>Seal record</span>
          </>
        ) : (
          <>
            <Unlock className="h-3 w-3" aria-hidden="true" />
            <span>Access restricted data</span>
          </>
        )}
      </button>

      {revealed ? (
        <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted">
          Seal broken · handle with discretion
        </span>
      ) : null}
    </div>
  );
}

export function CharacterProfile() {
  return (
    <section
      id="dossier"
      aria-labelledby="dossier-title"
      className="relative border-t border-silver/10 bg-obsidian py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <SectionHeader id="dossier-title" eyebrow="Identity Archive" title="CLASSIFIED DOSSIER" intro={DOSSIER.summary} />

        <div className="mt-14 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          {/* Identity card */}
          <Reveal className="lg:col-span-5">
            <div id="profile-card" className="frame relative overflow-hidden p-4 sm:p-5">
              <CornerMarks />
              <Sigil className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 text-crimson/20" />

              <div className="relative flex items-center justify-between gap-3 border-b border-silver/10 pb-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">Identity Card</span>
                <span className="inline-flex items-center gap-2 border border-crimson/50 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.3em] text-crimson-bright">
                  <Eye className="h-3 w-3" aria-hidden="true" />
                  {DOSSIER.classification}
                </span>
              </div>

              <div className="relative mt-4 overflow-hidden border border-silver/10 bg-surface">
                <img
                  src={ARTWORK.character}
                  alt={`Portrait of ${IDENTITY.codename}`}
                  loading="lazy"
                  decoding="async"
                  width={864}
                  height={1152}
                  className="aspect-[3/4] w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-crimson-bright">Codename</p>
                  <p className="mt-1 font-display text-2xl tracking-[0.18em] text-ink">{IDENTITY.codename}</p>
                  <p className="mt-1 font-display text-xs uppercase tracking-[0.3em] text-silver">{IDENTITY.title}</p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted">{DOSSIER.cardDescription}</p>

              <dl className="mt-4 grid grid-cols-2 gap-px border border-silver/10 bg-silver/10">
                <div className="bg-surface p-3">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.28em] text-muted">File no.</dt>
                  <dd className="mt-1 font-mono text-[11px] tracking-[0.12em] text-ink">{DOSSIER.fileNumber}</dd>
                </div>
                <div className="bg-surface p-3">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.28em] text-muted">Clearance</dt>
                  <dd className="mt-1 font-mono text-[11px] tracking-[0.12em] text-ink">{DOSSIER.clearance}</dd>
                </div>
                <div className="bg-surface p-3">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.28em] text-muted">Record</dt>
                  <dd className="mt-1 font-mono text-[11px] tracking-[0.12em] text-ink">{DOSSIER.recordStatus}</dd>
                </div>
                <div className="bg-surface p-3">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.28em] text-muted">Verified</dt>
                  <dd className="mt-1 font-mono text-[11px] tracking-[0.12em] text-ink">{DOSSIER.lastVerified}</dd>
                </div>
              </dl>
            </div>
          </Reveal>

          {/* Dossier fields */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="panel relative overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-silver/10 px-5 py-4 sm:px-7">
                <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-muted">
                  Subject record · {DOSSIER.fileNumber}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-crimson-bright">
                  {IDENTITY.identityStatus}
                </span>
              </div>

              <dl className="divide-y divide-silver/10">
                {DOSSIER.fields.map((field) => (
                  <div
                    key={field.label}
                    className="grid gap-2 px-5 py-4 sm:grid-cols-12 sm:items-center sm:gap-4 sm:px-7"
                  >
                    <dt className="font-mono text-[11px] uppercase tracking-[0.26em] text-muted sm:col-span-4">
                      {field.label}
                    </dt>
                    <dd className="sm:col-span-8">
                      {field.classified ? (
                        <ClassifiedValue value={field.value} />
                      ) : (
                        <span className="font-display text-lg tracking-[0.14em] text-ink sm:text-xl">
                          {field.value}
                        </span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="border-t border-silver/10 bg-surface/60 px-5 py-4 sm:px-7">
                <p className="font-mono text-[11px] leading-relaxed text-muted">
                  <span className="text-crimson-bright">Note — </span>
                  The public knows this character as {IDENTITY.codename}. The true name is held under seal, and is
                  disclosed only where the record permits.
                </p>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-6 grid gap-4 sm:grid-cols-2"
            >
              <div className="border border-silver/10 bg-surface/40 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">Previous world</p>
                <p className="mt-2 font-display text-lg tracking-[0.16em] text-ink">{IDENTITY.previousWorld}</p>
              </div>
              <div className="border border-silver/10 bg-surface/40 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">Current world</p>
                <p className="mt-2 font-display text-lg tracking-[0.16em] text-ink">{IDENTITY.currentWorld}</p>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
