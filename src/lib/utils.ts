export type ClassValue = string | false | null | undefined;

export function cn(...values: ClassValue[]): string {
  return values.filter(Boolean).join(' ');
}

const YOUTUBE_ID_PATTERN = /^[a-zA-Z0-9_-]{11}$/;

export function isValidYouTubeId(id: string | undefined): id is string {
  return typeof id === 'string' && YOUTUBE_ID_PATTERN.test(id.trim());
}

export function getYouTubeEmbedUrl(id: string, autoplay = false): string {
  const params = new URLSearchParams({
    rel: '0',
    modestbranding: '1',
    playsinline: '1',
  });
  if (autoplay) params.set('autoplay', '1');
  return `https://www.youtube-nocookie.com/embed/${id}?${params.toString()}`;
}

export function getYouTubeWatchUrl(id: string): string {
  return `https://www.youtube.com/watch?v=${id}`;
}

export function getYouTubeThumbnail(id: string): string {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

/** Derives a video ID from a full watch URL when only `youtubeUrl` is supplied. */
export function extractYouTubeId(url: string | undefined): string | undefined {
  if (!url) return undefined;
  try {
    const parsed = new URL(url);
    const fromQuery = parsed.searchParams.get('v');
    if (isValidYouTubeId(fromQuery ?? undefined)) return fromQuery!.trim();
    if (parsed.hostname.includes('youtu.be')) {
      const segment = parsed.pathname.replace('/', '');
      if (isValidYouTubeId(segment)) return segment;
    }
    const embedMatch = parsed.pathname.match(/\/(?:embed|shorts|live)\/([a-zA-Z0-9_-]{11})/);
    if (embedMatch) return embedMatch[1];
  } catch {
    return undefined;
  }
  return undefined;
}
