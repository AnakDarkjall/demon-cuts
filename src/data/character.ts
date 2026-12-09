export interface CharacterIdentity {
  codename: string;
  trueName: string;
  title: string;
  subtitle: string;
  origin: string;
  affiliation: string;
  reputation: string;
  specialty: string;
  identityStatus: string;
  previousWorld: string;
  currentWorld: string;
}

export interface DossierField {
  label: string;
  value: string;
  /** Renders the value behind the restricted-data reveal. */
  classified?: boolean;
}

export interface Artwork {
  banner: string;
  character: string;
  logo: string;
  emblem: string;
}

export const IDENTITY: CharacterIdentity = {
  codename: 'DEMON CUTS',
  trueName: 'GU YEFAN',
  title: 'The Unbound Villain',
  subtitle: 'The Unbound Transcendent',
  origin: 'Transcendent',
  affiliation: 'Independent',
  reputation: 'Unknown',
  specialty: 'Master Strategist',
  identityStatus: 'Classified',
  previousWorld: 'Unknown',
  currentWorld: 'Unknown',
};

/**
 * Replace the files in `public/assets/` with your own artwork.
 * Keep the file names identical and the site will pick them up automatically.
 * Paths are resolved against the deployment base, so they keep working when the
 * site is served from a subpath such as GitHub Pages.
 */
const ASSET_BASE = `${import.meta.env.BASE_URL}assets/`;

export const ARTWORK: Artwork = {
  banner: `${ASSET_BASE}demon-cuts-banner.jpg`,
  character: `${ASSET_BASE}demon-cuts-character.jpg`,
  logo: `${ASSET_BASE}demon-cuts-logo.jpg`,
  emblem: `${ASSET_BASE}demon-cuts-logo.jpg`,
};

export const HERO = {
  eyebrow: 'Archive Entry 00',
  headline: 'DEMON CUTS',
  subtitle: 'THE UNBOUND TRANSCENDENT',
  line: 'Some names are remembered. Others are never meant to be discovered.',
  primaryCta: { label: 'Enter the Archive', href: '#dossier' },
  secondaryCta: { label: 'View the Character', href: '#profile-card' },
};

export const DOSSIER = {
  fileNumber: 'DC-00-TRANSCENDENT',
  clearance: 'Level 5 — Sealed',
  recordStatus: 'Active',
  lastVerified: 'Unverified',
  classification: 'Transcendent',
  cardDescription:
    'Independent operative of unknown origin. No faction, no patron, no recorded allegiance — only a pattern of outcomes that were decided before anyone noticed the game.',
  summary:
    'An independent operative of unknown origin operating under a single codename. No faction, no patron, no recorded allegiance. What is documented is a pattern: he arrives, he observes, and the outcome is decided long before anyone notices the game was being played.',
  fields: [
    { label: 'Codename', value: 'DEMON CUTS' },
    { label: 'True Name', value: 'GU YEFAN', classified: true },
    { label: 'Title', value: 'The Unbound Villain' },
    { label: 'Origin', value: 'Transcendent' },
    { label: 'Affiliation', value: 'Independent' },
    { label: 'Reputation', value: 'Unknown' },
    { label: 'Specialty', value: 'Master Strategist' },
    { label: 'Identity Status', value: 'Classified' },
  ] as DossierField[],
};

export const CLASSIFIED_FILE = {
  heading: 'BEYOND THE CODENAME',
  sealNotice: 'Sealed record — not intended for public access.',
  unlockLabel: 'Decrypt File',
  relockLabel: 'Seal File',
  records: [
    { label: 'True Identity', value: 'GU YEFAN' },
    { label: 'Origin', value: 'UNKNOWN' },
    { label: 'Classification', value: 'TRANSCENDENT' },
    { label: 'Status', value: 'INDEPENDENT' },
  ],
  closing:
    'To the world, he is DEMON CUTS. Behind the codename, there is GU YEFAN. But knowing his true name does not mean knowing who he really is.',
};
