export type SocialIcon = 'youtube' | 'x' | 'instagram' | 'discord' | 'tiktok' | 'github';

export interface SocialLink {
  platform: string;
  label: string;
  /** Leave empty until the real profile URL is known. */
  url: string;
  icon: SocialIcon;
}

export const SOCIALS: SocialLink[] = [
  { platform: 'YouTube', label: 'YouTube', url: 'https://www.youtube.com/@DemonCuts4', icon: 'youtube' },
  { platform: 'X', label: 'X / Twitter', url: '', icon: 'x' },
  { platform: 'Instagram', label: 'Instagram', url: '', icon: 'instagram' },
  { platform: 'Discord', label: 'Discord', url: '', icon: 'discord' },
];

export const FOOTER = {
  brand: 'DEMON CUTS',
  subtitle: 'THE UNBOUND TRANSCENDENT',
  descriptor: 'VIDEO EDITS & CLIPS',
  closingQuote: 'The game never truly ends.',
  copyrightYear: new Date().getFullYear(),
  rights: 'All rights reserved.',
};
