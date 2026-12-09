export interface VideoEntry {
  id: string;
  title: string;
  description: string;
  /** Optional local image, e.g. "/assets/thumbs/my-edit.jpg". */
  thumbnail?: string;
  /** The 11-character ID from a YouTube URL, e.g. "dQw4w9WgXcQ". */
  youtubeVideoId?: string;
  /** Full watch URL, e.g. "https://www.youtube.com/watch?v=...". */
  youtubeUrl?: string;
  category: string;
  featured?: boolean;
  /**
   * Keep this `true` while the slot is empty. The card renders a clearly
   * labelled archive slot instead of fake content.
   */
  placeholder?: boolean;
}

export interface ChannelInfo {
  name: string;
  subtitle: string;
  description: string;
  /** Leave empty until the channel URL is known. */
  youtubeUrl: string;
  subscribeLabel: string;
}

export const CHANNEL: ChannelInfo = {
  name: 'DEMON CUTS',
  subtitle: 'VIDEO EDITS & CLIPS',
  description:
    'The editing desk behind the codename. Cuts, clips, and sequences cut to a single standard — every frame earns its place.',
  youtubeUrl: 'https://www.youtube.com/@DemonCuts4',
  subscribeLabel: 'Subscribe on YouTube',
};

/**
 * Replace each slot below with real data, then remove `placeholder: true`.
 * Nothing is invented here: empty slots stay visibly empty until you fill them.
 */
export const VIDEOS: VideoEntry[] = [
  {
    id: 'slot-01',
    placeholder: true,
    featured: true,
    title: '',
    description: '',
    category: '',
  },
  {
    id: 'slot-02',
    placeholder: true,
    title: '',
    description: '',
    category: '',
  },
  {
    id: 'slot-03',
    placeholder: true,
    title: '',
    description: '',
    category: '',
  },
  {
    id: 'slot-04',
    placeholder: true,
    title: '',
    description: '',
    category: '',
  },
  {
    id: 'slot-05',
    placeholder: true,
    title: '',
    description: '',
    category: '',
  },
  {
    id: 'slot-06',
    placeholder: true,
    title: '',
    description: '',
    category: '',
  },
];

export const ARCHIVE_COPY = {
  title: 'THE CLIPPING ARCHIVE',
  eyebrow: 'Creator Portfolio',
  intro:
    'The editing work behind the codename. Every entry in this archive is a real upload — empty slots stay visibly empty until they are filled.',
  featuredLabel: 'Featured Entry',
  galleryLabel: 'Archive Entries',
  watchLabel: 'Watch on YouTube',
  openLabel: 'Play in archive',
  emptyNote: 'Awaiting upload — supply a YouTube video ID in src/data/videos.ts',
};
