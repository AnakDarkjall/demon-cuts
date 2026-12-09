import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Lock, ShieldAlert, Unlock } from 'lucide-react';
import { CLASSIFIED_FILE } from '../data/character';
import { useScramble } from '../hooks/useScramble';
import { cn } from '../lib/utils';
import { Sigil } from './Decorative';
import { Reveal, SectionHeader } from './Reveal';

type Stage = 'sealed' | 'decrypting' | 'revealed';

const DECRYPT_LINES = [
  'Locating sealed record…',
  'Resolving identity seal…',
  'Record unsealed.',
];

function RecordValue({ value, reveal }: { value: string; reveal: boolean }) {
  const scrambled = useScramble({ text: value, active: reveal, duration: 1200 });
  return (
    <span className="font-display text-2xl tracking-[0.18em] text-ink sm:text-3xl">{scrambled || value}</span>
  );
}

export function ClassifiedSection() {
  const [stage, setStage] = useState<Stage>('sealed');
  const [progress, setProgress] = useState(0);
  const reduceMotion = useReducedMotion();
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  };

  useEffect(() => clearTimers, []);

  const startDecrypt = () => {
    if (stage === 'decrypting') return;
    clearTimers();

    if (reduceMotion) {
      setProgress(100);
      setStage('revealed');
      return;
    }

    setStage('decrypting');
    setProgress(0);

    const steps = 12;
    for (let step = 1; step <= steps; step += 1) {
      timers.current.push(
        window.setTimeout(() => setProgress(Math.round((step / steps) * 100)), step * 130),
      );
    }
    timers.current.push(window.setTimeout(() => setStage('revealed'), steps * 130 + 260));
  };

  const seal = () => {
    clearTimers();
    setProgress(0);
    setStage('sealed');
  };

  const revealed = stage === 'revealed';

  return (
    <section
      id="truth"
      aria-labelledby="truth-title"
      className="relative overflow-hidden border-t border-silver/10 bg-obsidian py-28 sm:py-36"
    >
      <div aria-hidden="true" className="filmstrip mask-fade-edges absolute inset-x-0 top-0 h-3 opacity-40" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_50%,rgba(125,16,41,0.28),transparent_70%)]"
      />
      <Sigil
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-crimson/10"
        size={620}
      />

      <div className="relative mx-auto max-w-4xl px-5 sm:px-6 lg:px-10">
        <SectionHeader
          id="truth-title"
          eyebrow="Classified Archive"
          title={CLASSIFIED_FILE.heading}
          align="center"
        />

        <Reveal className="mt-14">
          <div className="frame relative overflow-hidden p-6 sm:p-10 lg:p-12">
            <div className="scanline pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />

            <AnimatePresence mode="wait">
              {revealed ? (
                <motion.div
                  key="revealed"
                  initial={reduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  className="relative"
                >
                  <div className="flex items-center justify-between gap-4 border-b border-silver/10 pb-4">
                    <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.32em] text-crimson-bright">
                      <Unlock className="h-3.5 w-3.5" aria-hidden="true" />
                      Record unsealed
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
                      Clearance — unrestricted
                    </span>
                  </div>

                  <dl className="mt-8 grid gap-px border border-silver/10 bg-silver/10 sm:grid-cols-2">
                    {CLASSIFIED_FILE.records.map((record) => (
                      <div key={record.label} className="bg-obsidian p-6">
                        <dt className="font-mono text-[10px] uppercase tracking-[0.32em] text-muted">{record.label}</dt>
                        <dd className="mt-3">
                          <RecordValue value={record.value} reveal={revealed} />
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <p className="mt-8 border-l-2 border-crimson pl-5 font-display text-lg italic leading-relaxed text-ink/90 sm:text-xl">
                    {CLASSIFIED_FILE.closing}
                  </p>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={seal}
                      className="inline-flex items-center gap-2 border border-silver/20 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.26em] text-muted transition-colors duration-300 hover:border-silver/50 hover:text-ink"
                    >
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{CLASSIFIED_FILE.relockLabel}</span>
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="sealed"
                  initial={reduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="relative py-8 text-center sm:py-12"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-crimson/60 bg-crimson/10">
                    {stage === 'decrypting' ? (
                      <Unlock className="h-6 w-6 text-crimson-bright" aria-hidden="true" />
                    ) : (
                      <ShieldAlert className="h-6 w-6 text-crimson-bright" aria-hidden="true" />
                    )}
                  </div>

                  <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.34em] text-crimson-bright">
                    {stage === 'decrypting' ? 'Decrypting' : 'Sealed'}
                  </p>
                  <p className="mx-auto mt-4 max-w-md font-display text-lg tracking-[0.06em] text-silver sm:text-xl">
                    {CLASSIFIED_FILE.sealNotice}
                  </p>

                  {stage === 'decrypting' ? (
                    <div className="mx-auto mt-8 max-w-md">
                      <div className="h-px w-full bg-silver/15">
                        <span
                          className="block h-px bg-crimson transition-all duration-150"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <p aria-live="polite" className="mt-3 font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
                        {DECRYPT_LINES[Math.min(Math.floor(progress / 34), DECRYPT_LINES.length - 1)]}
                      </p>
                    </div>
                  ) : (
                    <div className="mt-8">
                      <button
                        type="button"
                        onClick={startDecrypt}
                        className="group inline-flex items-center gap-3 border border-crimson-bright bg-crimson-bright px-7 py-4 font-mono text-xs uppercase tracking-[0.28em] text-obsidian transition-colors duration-300 hover:border-ink hover:bg-ink"
                      >
                        <Unlock className="h-4 w-4" aria-hidden="true" />
                        <span>{CLASSIFIED_FILE.unlockLabel}</span>
                      </button>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            <div
              aria-hidden="true"
              className={cn(
                'pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-crimson to-transparent transition-opacity duration-700',
                stage === 'decrypting' ? 'opacity-100' : 'opacity-0',
              )}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
