import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Volume2, VolumeX, X } from 'lucide-react';
import { ARTWORK } from '../data/character';
import { NAV_ITEMS } from '../data/navigation';
import { useActiveSection } from '../hooks/useActiveSection';
import { cn } from '../lib/utils';

interface NavbarProps {
  soundEnabled: boolean;
  soundSupported: boolean;
  onToggleSound: () => void;
}

const SECTION_IDS = NAV_ITEMS.map((item) => item.href.replace('#', ''));

export function Navbar({ soundEnabled, soundSupported, onToggleSound }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 transition-colors duration-500',
          scrolled
            ? 'border-b border-silver/10 bg-obsidian/85 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 lg:h-20 lg:px-10">
          <a
            href="#arrival"
            className="group flex items-center gap-3 focus-visible:outline-crimson"
            aria-label="DEMON CUTS — return to top"
          >
            <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-silver/25 transition-colors duration-300 group-hover:border-crimson lg:h-10 lg:w-10">
              <img
                src={ARTWORK.logo}
                alt="Demon Cuts emblem"
                className="h-full w-full object-cover"
                width={40}
                height={40}
              />
            </span>
            <span className="flex flex-col">
              <span className="font-display text-sm tracking-[0.3em] text-ink lg:text-base">DEMON CUTS</span>
              <span className="hidden font-mono text-[9px] uppercase tracking-[0.32em] text-muted sm:block">
                Unbound Transcendent
              </span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex xl:gap-7">
            {NAV_ITEMS.map((item) => {
              const id = item.href.replace('#', '');
              const isActive = activeSection === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'group relative py-2 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors duration-300',
                    isActive ? 'text-ink' : 'text-muted hover:text-ink',
                  )}
                >
                  <span className="text-[9px] text-crimson-bright-bright">{item.code}</span>
                  <span className="ml-1.5">{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute inset-x-0 -bottom-0.5 h-px origin-left bg-crimson transition-transform duration-500',
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                    )}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {soundSupported ? (
              <button
                type="button"
                onClick={onToggleSound}
                aria-pressed={soundEnabled}
                aria-label={soundEnabled ? 'Disable ambient sound' : 'Enable ambient sound'}
                className="flex h-9 items-center gap-2 border border-silver/15 px-3 font-mono text-[10px] uppercase tracking-[0.24em] text-muted transition-colors duration-300 hover:border-crimson/60 hover:text-ink"
              >
                {soundEnabled ? (
                  <Volume2 className="h-3.5 w-3.5 text-crimson-bright" aria-hidden="true" />
                ) : (
                  <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span className="hidden sm:inline">{soundEnabled ? 'Ambience on' : 'Ambience'}</span>
              </button>
            ) : null}

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-9 w-9 items-center justify-center border border-silver/15 text-ink transition-colors duration-300 hover:border-crimson/60 lg:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-navigation"
            key="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-30 bg-obsidian/95 backdrop-blur-lg lg:hidden"
          >
            <motion.nav
              aria-label="Mobile"
              initial={{ y: 20 }}
              animate={{ y: 0 }}
              exit={{ y: 12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex h-full flex-col justify-between overflow-y-auto px-6 pb-10 pt-24"
            >
              <ul className="space-y-1">
                {NAV_ITEMS.map((item, index) => (
                  <li key={item.href}>
                    <motion.a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * index, duration: 0.4 }}
                      className="group flex items-baseline gap-4 border-b border-silver/10 py-3.5 transition-colors duration-300 hover:border-crimson/50"
                    >
                      <span className="font-mono text-[11px] tracking-[0.3em] text-crimson-bright-bright">{item.code}</span>
                      <span className="font-display text-2xl tracking-[0.12em] text-ink transition-colors duration-300 group-hover:text-crimson-bright">
                        {item.label}
                      </span>
                    </motion.a>
                  </li>
                ))}
              </ul>

              <p className="pt-8 font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
                DEMON CUTS — The Unbound Transcendent
              </p>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
