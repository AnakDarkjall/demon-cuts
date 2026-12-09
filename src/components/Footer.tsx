import type { ComponentType } from 'react';
import { ArrowUp, Github, Instagram, MessageSquare, Music2, Twitter, Youtube } from 'lucide-react';
import { ARTWORK } from '../data/character';
import { NAV_ITEMS } from '../data/navigation';
import { FOOTER, SOCIALS, type SocialIcon as SocialIconName } from '../data/socials';

const ICONS: Record<SocialIconName, ComponentType<{ className?: string }>> = {
  youtube: Youtube,
  x: Twitter,
  instagram: Instagram,
  discord: MessageSquare,
  tiktok: Music2,
  github: Github,
};

export function Footer() {
  const youtube = SOCIALS.find((social) => social.platform === 'YouTube');

  return (
    <footer className="relative border-t border-silver/10 bg-obsidian">
      <div aria-hidden="true" className="filmstrip mask-fade-edges h-3 w-full opacity-35" />

      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <span className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-silver/20">
                <img
                  src={ARTWORK.logo}
                  alt="Demon Cuts emblem"
                  loading="lazy"
                  decoding="async"
                  width={48}
                  height={48}
                  className="h-full w-full object-cover"
                />
              </span>
              <div>
                <p className="font-display text-xl tracking-[0.28em] text-ink">{FOOTER.brand}</p>
                <p className="mt-1 font-display text-[11px] uppercase tracking-[0.34em] text-silver">
                  {FOOTER.subtitle}
                </p>
              </div>
            </div>

            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.3em] text-crimson-bright">{FOOTER.descriptor}</p>

            <p className="mt-8 max-w-sm font-display text-lg italic text-ink/85">“{FOOTER.closingQuote}”</p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-muted">Archive index</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group inline-flex items-baseline gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted transition-colors duration-300 hover:text-ink"
                  >
                    <span className="text-[9px] text-crimson-bright-bright">{item.code}</span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-muted">Channels</p>

            <ul className="mt-5 space-y-3">
              {SOCIALS.map((social) => {
                const Icon = ICONS[social.icon];
                return (
                  <li key={social.platform}>
                    {social.url ? (
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink transition-colors duration-300 hover:text-crimson-bright"
                      >
                        <Icon className="h-4 w-4 text-crimson-bright" aria-hidden="true" />
                        <span>{social.label}</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                        <Icon className="h-4 w-4 text-muted/60" aria-hidden="true" />
                        <span>{social.label}</span>
                        <span className="border border-dashed border-silver/20 px-1.5 py-0.5 text-[9px] tracking-[0.2em] text-muted">
                          Pending
                        </span>
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>

            {youtube && !youtube.url ? (
              <p className="mt-6 font-mono text-[10px] leading-relaxed text-muted">
                Channel and social links are pending. Add them in src/data/socials.ts.
              </p>
            ) : null}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-silver/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted">
            © {FOOTER.copyrightYear} {FOOTER.brand}. {FOOTER.rights}
          </p>

          <a
            href="#arrival"
            className="group inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-muted transition-colors duration-300 hover:text-ink"
          >
            <span>Return to top</span>
            <span className="flex h-8 w-8 items-center justify-center border border-silver/15 transition-colors duration-300 group-hover:border-crimson">
              <ArrowUp className="h-3.5 w-3.5 text-crimson-bright" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
