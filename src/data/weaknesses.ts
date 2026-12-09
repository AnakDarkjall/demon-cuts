export interface Weakness {
  index: string;
  title: string;
  description: string;
  severity: 'Structural' | 'Situational' | 'Unresolved';
}

export const WEAKNESSES = {
  title: 'EVEN THE PERFECT PLAN HAS A FLAW.',
  eyebrow: 'Known Vulnerabilities',
  intro:
    'He is intelligent. He is not omniscient, and he is not invincible. These are the variables he cannot fully control — including the ones inside himself.',
  items: [
    {
      index: '01',
      title: 'Incomplete Information',
      description:
        'Every calculation is built on what he has been able to observe. What he has not seen — or has not been permitted to see — remains an open variable.',
      severity: 'Structural',
    },
    {
      index: '02',
      title: 'Overcalculation',
      description:
        'He can prepare for too many possibilities. The search for the optimal answer can delay action until the moment for it has already passed.',
      severity: 'Situational',
    },
    {
      index: '03',
      title: 'Unpredictable People',
      description:
        'Strategy assumes that people behave for reasons. Some act against their own interest, without warning, and no model survives that.',
      severity: 'Structural',
    },
    {
      index: '04',
      title: 'Limited Connections',
      description:
        'Independence is a strength and a ceiling. He cannot call on what he has refused to build, and no single individual can substitute for an institution.',
      severity: 'Structural',
    },
    {
      index: '05',
      title: 'Emotional Blind Spot',
      description:
        'He reads behavior precisely, but treats emotion as noise. The feelings he cannot account for — his own or others’ — are the ones most likely to cost him.',
      severity: 'Unresolved',
    },
    {
      index: '06',
      title: 'Unknown Origin',
      description:
        'He arrived from somewhere that cannot be verified. The absence of a past is not only a protection — it is a question he cannot answer either.',
      severity: 'Unresolved',
    },
  ] as Weakness[],
};
