import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, Film, Play, X, Youtube } from 'lucide-react';
import { ARTWORK } from '../data/character';
import { ARCHIVE_COPY, CHANNEL, VIDEOS, type VideoEntry } from '../data/videos';
import {
  cn,
  extractYouTubeId,
  getYouTubeEmbedUrl,
  getYouTubeThumbnail,
  getYouTubeWatchUrl,
  isValidYouTubeId,
} from '../lib/utils';
import { Reveal, SectionHeader } from './Reveal';

interface ResolvedVideo extends VideoEntry {
  videoId?: string;
  playable: boolean;
  slotNumber: number;
}

function resolveVideos(): ResolvedVideo[] {
  return VIDEOS.map((entry, index) => {
    const explicit = isValidYouTubeId(entry.youtubeVideoId) ? entry.youtubeVideoId.trim() : undefined;
    const videoId = explicit ?? extractYouTubeId(entry.youtubeUrl);
    return {
      ...entry,
      videoId,
      playable: Boolean(videoId),
      slotNumber: index + 1,
    };
  });
}

function SlotCard({ video }: { video: ResolvedVideo }) {
  return (
    <article className="flex h-full flex-col justify-between border border-dashed border-silver/15 bg-surface/30 p-5">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
            Archive slot {String(video.slotNumber).padStart(2, '0')}
          </span>
          <Film className="h-3.5 w-3.5 text-muted/60" aria-hidden="true" />
        </div>

        <div className="mt-4 flex aspect-video items-center justify-center border border-silver/10 bg-obsidian/60">
          <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-muted">Empty</span>
        </div>

        {video.title ? (
          <h3 className="mt-4 font-display text-lg tracking-[0.08em] text-ink">{video.title}</h3>
        ) : null}
      </div>

      <p className="mt-5 border-t border-silver/10 pt-4 font-mono text-[10px] leading-relaxed text-muted">
        {ARCHIVE_COPY.emptyNote}
      </p>
    </article>
  );
}

function VideoCard({ video, onOpen }: { video: ResolvedVideo; onOpen: (video: ResolvedVideo) => void }) {
  const thumbnail = video.thumbnail ?? (video.videoId ? getYouTubeThumbnail(video.videoId) : undefined);

  return (
    <article className="group flex h-full flex-col border border-silver/10 bg-obsidian/60 transition-colors duration-500 hover:border-crimson/50">
      <button
        type="button"
        onClick={() => onOpen(video)}
        aria-label={`${ARCHIVE_COPY.openLabel}: ${video.title}`}
        className="relative block aspect-video w-full overflow-hidden bg-surface text-left"
      >
        {thumbnail ? (
          <img
            src={thumbnail}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : null}
        <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/10 to-transparent" />
        <span
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-crimson/70 bg-obsidian/70 text-crimson-bright transition-colors duration-300 group-hover:bg-crimson-bright group-hover:text-obsidian">
            <Play className="h-5 w-5 translate-x-0.5" />
          </span>
        </span>
        {video.category ? (
          <span className="absolute left-3 top-3 border border-silver/20 bg-obsidian/80 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.26em] text-silver">
            {video.category}
          </span>
        ) : null}
      </button>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="font-display text-lg leading-snug tracking-[0.08em] text-ink">{video.title}</h3>
          {video.description ? (
            <p className="mt-3 text-sm leading-relaxed text-muted">{video.description}</p>
          ) : null}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-silver/10 pt-4">
          <button
            type="button"
            onClick={() => onOpen(video)}
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-ink transition-colors duration-300 hover:text-crimson-bright"
          >
            <Play className="h-3 w-3" aria-hidden="true" />
            <span>{ARCHIVE_COPY.openLabel}</span>
          </button>

          {video.videoId ? (
            <a
              href={video.youtubeUrl ?? getYouTubeWatchUrl(video.videoId)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-muted transition-colors duration-300 hover:text-ink"
            >
              <span>{ARCHIVE_COPY.watchLabel}</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function VideoModal({ video, onClose }: { video: ResolvedVideo | null; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!video) return;
    previouslyFocused.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previouslyFocused.current?.focus();
    };
  }, [video, onClose]);

  return (
    <AnimatePresence>
      {video?.videoId ? (
        <motion.div
          key="video-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/92 p-4 backdrop-blur-md sm:p-8"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="video-modal-title"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="frame relative w-full max-w-4xl overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 border-b border-silver/10 px-5 py-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">Archive playback</span>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close player"
                className="flex h-8 w-8 items-center justify-center border border-silver/15 text-ink transition-colors duration-300 hover:border-crimson"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="aspect-video w-full bg-black">
              <iframe
                src={getYouTubeEmbedUrl(video.videoId, true)}
                title={video.title || 'YouTube video player'}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>

            <div className="flex flex-wrap items-start justify-between gap-4 p-5">
              <div className="max-w-2xl">
                <h3 id="video-modal-title" className="font-display text-xl tracking-[0.08em] text-ink">
                  {video.title}
                </h3>
                {video.description ? (
                  <p className="mt-2 text-sm leading-relaxed text-muted">{video.description}</p>
                ) : null}
              </div>
              <a
                href={video.youtubeUrl ?? getYouTubeWatchUrl(video.videoId)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-silver/20 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.24em] text-ink transition-colors duration-300 hover:border-crimson"
              >
                <span>{ARCHIVE_COPY.watchLabel}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function ClippingArchive() {
  const videos = useMemo(resolveVideos, []);
  const [activeCategory, setActiveCategory] = useState('All');
  const [modalVideo, setModalVideo] = useState<ResolvedVideo | null>(null);
  const reduceMotion = useReducedMotion();

  const playable = videos.filter((video) => video.playable);
  const featured = playable.find((video) => video.featured) ?? playable[0] ?? null;
  const categories = useMemo(() => {
    const unique = Array.from(new Set(playable.map((video) => video.category).filter(Boolean)));
    return unique.length > 1 ? ['All', ...unique] : [];
  }, [playable]);

  const gallery = videos.filter((video) => {
    if (video === featured) return false;
    if (!video.playable) return true;
    if (activeCategory === 'All') return true;
    return video.category === activeCategory;
  });

  const filledCount = playable.length;

  return (
    <section
      id="archive"
      aria-labelledby="archive-title"
      className="relative border-t border-silver/10 bg-surface py-24 sm:py-32"
    >
      <div aria-hidden="true" className="filmstrip mask-fade-edges absolute inset-x-0 top-0 h-3 opacity-40" />

      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <SectionHeader
          id="archive-title"
          eyebrow={ARCHIVE_COPY.eyebrow}
          title={ARCHIVE_COPY.title}
          intro={ARCHIVE_COPY.intro}
        />

        {/* Channel introduction */}
        <Reveal>
          <div className="frame relative overflow-hidden p-6 sm:p-8 lg:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_100%_0%,rgba(125,16,41,0.35),transparent_70%)]"
            />
            <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-3">
                <div className="mx-auto w-32 sm:w-40 lg:mx-0">
                  <div className="aspect-square overflow-hidden rounded-full border border-silver/20 crimson-glow">
                    <img
                      src={ARTWORK.logo}
                      alt={`${CHANNEL.name} channel emblem`}
                      loading="lazy"
                      decoding="async"
                      width={160}
                      height={160}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-9">
                <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-crimson-bright">Channel</p>
                <h3 className="mt-4 font-display text-3xl tracking-[0.12em] text-ink sm:text-4xl lg:text-5xl">
                  {CHANNEL.name}
                </h3>
                <p className="mt-3 font-display text-sm uppercase tracking-[0.4em] text-silver">{CHANNEL.subtitle}</p>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">{CHANNEL.description}</p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  {CHANNEL.youtubeUrl ? (
                    <a
                      href={CHANNEL.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 border border-crimson-bright bg-crimson-bright px-6 py-3.5 font-mono text-xs uppercase tracking-[0.26em] text-obsidian transition-colors duration-300 hover:border-ink hover:bg-ink"
                    >
                      <Youtube className="h-4 w-4" aria-hidden="true" />
                      <span>{CHANNEL.subscribeLabel}</span>
                    </a>
                  ) : (
                    <div className="flex flex-col gap-2">
                      <button
                        type="button"
                        disabled
                        aria-describedby="channel-link-note"
                        className="inline-flex cursor-not-allowed items-center gap-3 border border-dashed border-silver/25 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.26em] text-muted"
                      >
                        <Youtube className="h-4 w-4" aria-hidden="true" />
                        <span>{CHANNEL.subscribeLabel}</span>
                      </button>
                      <p id="channel-link-note" className="font-mono text-[10px] tracking-[0.16em] text-muted">
                        Channel link pending — add it in src/data/videos.ts
                      </p>
                    </div>
                  )}

                  <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
                    {filledCount} of {videos.length} archive slots filled
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Featured */}
        <Reveal className="mt-16">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-crimson/70" aria-hidden="true" />
            <h3 className="font-mono text-[11px] uppercase tracking-[0.34em] text-muted">
              {ARCHIVE_COPY.featuredLabel}
            </h3>
          </div>

          {featured && featured.videoId ? (
            <div className="mt-6 grid gap-6 border border-silver/10 bg-obsidian/60 lg:grid-cols-12">
              <button
                type="button"
                onClick={() => setModalVideo(featured)}
                aria-label={`${ARCHIVE_COPY.openLabel}: ${featured.title}`}
                className="group relative block aspect-video overflow-hidden bg-surface lg:col-span-7"
              >
                <img
                  src={featured.thumbnail ?? getYouTubeThumbnail(featured.videoId)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span aria-hidden="true" className="absolute inset-0 bg-obsidian/35 transition-colors duration-500 group-hover:bg-obsidian/15" />
                <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-20 w-20 items-center justify-center rounded-full border border-crimson bg-obsidian/70 text-crimson-bright transition-colors duration-300 group-hover:bg-crimson-bright group-hover:text-obsidian">
                    <Play className="h-7 w-7 translate-x-0.5" />
                  </span>
                </span>
              </button>

              <div className="flex flex-col justify-between p-6 lg:col-span-5 lg:p-8">
                <div>
                  {featured.category ? (
                    <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-crimson-bright">
                      {featured.category}
                    </span>
                  ) : null}
                  <h4 className="mt-3 font-display text-2xl leading-snug tracking-[0.08em] text-ink sm:text-3xl">
                    {featured.title}
                  </h4>
                  {featured.description ? (
                    <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">{featured.description}</p>
                  ) : null}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-silver/10 pt-5">
                  <button
                    type="button"
                    onClick={() => setModalVideo(featured)}
                    className="inline-flex items-center gap-2 border border-crimson px-5 py-3 font-mono text-[11px] uppercase tracking-[0.24em] text-ink transition-colors duration-300 hover:bg-crimson-bright hover:text-obsidian"
                  >
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{ARCHIVE_COPY.openLabel}</span>
                  </button>
                  <a
                    href={featured.youtubeUrl ?? getYouTubeWatchUrl(featured.videoId)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-muted transition-colors duration-300 hover:text-ink"
                  >
                    <span>{ARCHIVE_COPY.watchLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-6 border border-dashed border-silver/15 bg-obsidian/40 p-8 sm:p-12">
              <div className="flex aspect-video max-h-[22rem] w-full items-center justify-center border border-silver/10 bg-obsidian/60">
                <div className="text-center">
                  <Film className="mx-auto h-6 w-6 text-muted/60" aria-hidden="true" />
                  <p className="mt-4 font-display text-lg tracking-[0.2em] text-silver">Featured slot empty</p>
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.26em] text-muted">
                    {ARCHIVE_COPY.emptyNote}
                  </p>
                </div>
              </div>
            </div>
          )}
        </Reveal>

        {/* Gallery */}
        <Reveal className="mt-16">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-crimson/70" aria-hidden="true" />
              <h3 className="font-mono text-[11px] uppercase tracking-[0.34em] text-muted">
                {ARCHIVE_COPY.galleryLabel}
              </h3>
            </div>

            {categories.length > 0 ? (
              <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={activeCategory === category}
                    className={cn(
                      'border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.24em] transition-colors duration-300',
                      activeCategory === category
                        ? 'border-crimson bg-crimson/10 text-ink'
                        : 'border-silver/15 text-muted hover:border-silver/35 hover:text-ink',
                    )}
                  >
                    {category}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((video, index) => (
              <motion.li
                key={video.id}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              >
                {video.playable ? <VideoCard video={video} onOpen={setModalVideo} /> : <SlotCard video={video} />}
              </motion.li>
            ))}
          </ul>
        </Reveal>
      </div>

      <VideoModal video={modalVideo} onClose={() => setModalVideo(null)} />
    </section>
  );
}
