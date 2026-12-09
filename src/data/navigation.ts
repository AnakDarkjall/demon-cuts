export interface NavItem {
  label: string;
  href: string;
  code: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Dossier', href: '#dossier', code: '01' },
  { label: 'Mind', href: '#mind', code: '02' },
  { label: 'Lore', href: '#transcendence', code: '03' },
  { label: 'Abilities', href: '#calculation', code: '04' },
  { label: 'Flaw', href: '#flaw', code: '05' },
  { label: 'Rise', href: '#rise', code: '06' },
  { label: 'Words', href: '#words', code: '07' },
  { label: 'Clips', href: '#archive', code: '08' },
  { label: 'Truth', href: '#truth', code: '09' },
];
