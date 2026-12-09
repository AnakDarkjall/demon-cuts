import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight, Copy } from 'lucide-react';
import { QUOTES } from '../data/quotes';
import { cn } from '../lib/utils';
import { Reveal, SectionHeader } from './Reveal';

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to the legacy path below.
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const succeeded = document.execCommand('copy');
    document.body.removeChild(textarea);
    return succeeded;
  } catch {
    return false;
  }
}

export function QuoteSection() {
  const [index, setIndex] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copyFailed, setCopyFailed] = useState(false);
  const reduceMotion = useReducedMotion();
  const timerRef = useRef<number | null>(null);

  const quotes = QUOTES.items;
  const quote = quotes[index];

  const go = useCallback(
    (next: number) => {
      setIndex(next < 0 ? quotes.length - 1 : next > quotes.length - 1 ? 0 : next);
    },
    [quotes.length],
  );

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const onCopy = async () => {
    const succeeded = await copyToClipboard(`“${quote.text}” — DEMON CUTS`);
    setCopyFailed(!succeeded);
    if (succeeded) {
      setCopiedId(quote.id);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <section
      id="words"
      aria-labelledby="words-title"
      className="relative overflow-hidden border-t border-silver/10 bg-obsidian py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_50%,rgba(125,16,41,0.22),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-10">
        <SectionHeader
          id="words-title"
          eyebrow={QUOTES.eyebrow}
          title={QUOTES.title}
          intro={QUOTES.intro}
          align="center"
        />

        <Reveal className="mt-14 lg:mt-16">
          <div
            onKeyDown={(event) => {
              if (event.key === 'ArrowRight') {
                event.preventDefault();
                go(index + 1);
              } else if (event.key === 'ArrowLeft') {
                event.preventDefault();
                go(index - 1);
              }
            }}
            className="frame relative px-6 py-12 sm:px-12 sm:py-16 lg:px-20 lg:py-20"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-6 top-4 font-display text-8xl leading-none text-crimson/25 sm:left-10 sm:text-9xl"
            >
              “
            </span>

            <div className="relative min-h-[12rem] sm:min-h-[11rem]">
              <AnimatePresence mode="wait">
                <motion.figure
                  key={quote.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <blockquote className="font-display text-2xl leading-snug tracking-[0.04em] text-ink sm:text-3xl lg:text-4xl">
                    {quote.text}
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-muted">
                    <span className="h-px w-8 bg-crimson/70" aria-hidden="true" />
                    <span>{quote.context}</span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-silver/10 pt-6">
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs tracking-[0.3em] text-muted">
                  {String(index + 1).padStart(2, '0')}
                  <span className="text-muted"> / </span>
                  {String(quotes.length).padStart(2, '0')}
                </span>
                <div className="flex items-center gap-1.5" role="group" aria-label="Select quote">
                  {quotes.map((item, itemIndex) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setIndex(itemIndex)}
                      aria-label={`Quote ${itemIndex + 1}: ${item.context}`}
                      aria-current={itemIndex === index ? 'true' : undefined}
                      className="group py-2"
                    >
                      <span
                        className={cn(
                          'block h-px transition-all duration-300',
                          itemIndex === index ? 'w-8 bg-crimson' : 'w-4 bg-silver/30 group-hover:bg-silver/60',
                        )}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onCopy}
                  className="inline-flex h-9 items-center gap-2 border border-silver/15 px-3 font-mono text-[10px] uppercase tracking-[0.24em] text-ink transition-colors duration-300 hover:border-crimson"
                >
                  {copiedId === quote.id ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-crimson-bright" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy quote</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => go(index - 1)}
                  aria-label="Previous quote"
                  className="flex h-9 w-9 items-center justify-center border border-silver/15 text-ink transition-colors duration-300 hover:border-crimson"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => go(index + 1)}
                  aria-label="Next quote"
                  className="flex h-9 w-9 items-center justify-center border border-silver/15 text-ink transition-colors duration-300 hover:border-crimson"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <p aria-live="polite" className="sr-only">
              {copiedId === quote.id ? 'Quote copied to clipboard.' : ''}
              {copyFailed ? 'Copying is not available in this browser.' : ''}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
