export interface PersonalityTrait {
  index: string;
  title: string;
  description: string;
  glyph: 'stillness' | 'lattice' | 'thread' | 'hourglass' | 'lone' | 'veil';
}

export const PERSONALITY = {
  title: 'THE MIND BEHIND THE MASK',
  eyebrow: 'Psychological Profile',
  intro:
    'Six observed characteristics. None of them are performances — they are the instruments he uses, and the walls he keeps.',
  traits: [
    {
      index: '01',
      title: 'Calm & Composed',
      description:
        'Pressure does not move him. Where others react, he waits for the noise to settle and the real picture to surface.',
      glyph: 'stillness',
    },
    {
      index: '02',
      title: 'Highly Calculative',
      description:
        'Every choice is weighed against its alternatives. He does not ask what a move achieves — he asks what it costs, and who pays.',
      glyph: 'lattice',
    },
    {
      index: '03',
      title: 'Manipulative & Charismatic',
      description:
        'He rarely demands. He arranges circumstances until the desired outcome feels like the other person’s own idea.',
      glyph: 'thread',
    },
    {
      index: '04',
      title: 'Patient & Observant',
      description:
        'Time is treated as a resource, not a constraint. He will let a situation develop for as long as it takes to understand it.',
      glyph: 'hourglass',
    },
    {
      index: '05',
      title: 'Independent & Self-Reliant',
      description:
        'No master, no patron, no faction. Every alliance is temporary and every dependency is a liability he intends to remove.',
      glyph: 'lone',
    },
    {
      index: '06',
      title: 'Emotionally Reserved',
      description:
        'What he feels is not offered, and not easily inferred. The mask is not a disguise — it is simply where the record ends.',
      glyph: 'veil',
    },
  ] as PersonalityTrait[],
};
