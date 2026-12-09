export interface GambitStage {
  step: string;
  name: string;
  description: string;
}

export interface Ability {
  index: string;
  name: string;
  classification: string;
  summary: string;
  detail: string;
  limitation: string;
  visual: 'calculation' | 'insight' | 'influence' | 'gambit';
  gambit?: GambitStage[];
}

export const ABILITIES = {
  title: 'THE ART OF CALCULATION',
  eyebrow: 'Capability Record',
  intro:
    'Four documented methods. None of them are supernatural, and none of them are unlimited. Each is a discipline, and each has a boundary.',
  limitationLabel: 'Limitation',
  items: [
    {
      index: '01',
      name: 'Absolute Calculation',
      classification: 'Strategic analysis',
      summary: 'Advanced strategic analysis and scenario planning.',
      detail:
        'He can identify patterns, analyze behavior, evaluate risks, and prepare alternative strategies before a situation resolves. The work is not intuition — it is the systematic reduction of an uncertain situation into a set of prepared responses.',
      limitation:
        'This is not future prediction. Incomplete information and unexpected behavior can invalidate his calculations entirely.',
      visual: 'calculation',
    },
    {
      index: '02',
      name: 'Crimson Insight',
      classification: 'Behavioral perception',
      summary: 'Advanced perception of behavioral patterns, inconsistencies, and relationships between information.',
      detail:
        'Small contradictions register before they are spoken: a hesitation where there should be none, a detail that does not fit, a relationship that has been misreported. What others dismiss as noise, he treats as data.',
      limitation:
        'He cannot read minds, and he cannot automatically detect lies. He observes what is shown — and what is shown can be staged.',
      visual: 'insight',
    },
    {
      index: '03',
      name: 'The Silent Influence',
      classification: 'Indirect leverage',
      summary: 'Indirect influence through negotiation, information, and strategic relationships.',
      detail:
        'He rarely applies force. Instead he positions information, adjusts incentives, and introduces the right person to the right problem at the right time. The result is a decision that feels self-directed to everyone involved.',
      limitation:
        'Influence requires time, interaction, and trust. It cannot be applied to those who will not engage, and it collapses when the underlying relationship is exposed.',
      visual: 'influence',
    },
    {
      index: '04',
      name: 'Crimson Gambit',
      classification: 'Signature method',
      summary: 'A signature strategic method consisting of three stages.',
      detail:
        'The method he is known for. It is deliberately slow at the beginning and irreversible at the end — which is exactly why it is difficult to counter once it has begun.',
      limitation:
        'Every stage depends on the previous one. If observation is rushed or arrangement is exposed, execution has nothing to act on.',
      visual: 'gambit',
      gambit: [
        {
          step: '01',
          name: 'Observation',
          description:
            'Nothing is moved. He watches until the pattern is legible: who decides, who hesitates, and what each party believes they are protecting.',
        },
        {
          step: '02',
          name: 'Arrangement',
          description:
            'Small, deniable adjustments. Information is positioned, timing is altered, and incentives are aligned so that the desired outcome becomes the natural one.',
        },
        {
          step: '03',
          name: 'Execution',
          description:
            'A single committed move. By this point the result has already been shaped, and the visible action is only the final step of a much older plan.',
        },
      ],
    },
  ] as Ability[],
};
