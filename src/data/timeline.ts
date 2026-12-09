export interface TimelinePhase {
  phase: string;
  roman: string;
  name: string;
  status: 'Recorded' | 'In progress' | 'Unwritten';
  summary: string;
  description: string;
  marker: string;
}

export const TIMELINE = {
  title: 'THE RISE OF DEMON CUTS',
  eyebrow: 'Development Record',
  intro:
    'Five stages of a reputation being built in a world that had never heard of him.',
  disclaimer:
    'These are narrative development stages, not power levels. Each one describes what changed in his position — not what he became capable of.',
  phases: [
    {
      phase: 'Phase I',
      roman: 'I',
      name: 'The Unknown',
      status: 'Recorded',
      summary: 'He enters a new world without reputation, connections, or influence.',
      description:
        'No name that carries weight, no one to call, no leverage to spend. The only asset he arrives with is the ability to understand a situation faster than the people inside it.',
      marker: 'No standing',
    },
    {
      phase: 'Phase II',
      roman: 'II',
      name: 'The Observer',
      status: 'Recorded',
      summary: 'He begins understanding the world’s systems, individuals, and organizations.',
      description:
        'He learns the board before touching a piece. Which institutions hold real power, which are merely loud, and which individuals quietly decide what actually happens.',
      marker: 'Systems mapped',
    },
    {
      phase: 'Phase III',
      roman: 'III',
      name: 'The Strategist',
      status: 'Recorded',
      summary: 'He builds relationships, strategic opportunities, and information networks.',
      description:
        'Contacts become arrangements, and arrangements become a network. He is no longer only reading the situation — he is shaping the conditions under which it develops.',
      marker: 'Network established',
    },
    {
      phase: 'Phase IV',
      roman: 'IV',
      name: 'The Unbound',
      status: 'In progress',
      summary: 'He becomes an influential independent individual while preserving his freedom.',
      description:
        'Influence without allegiance. He can move outcomes without owing anyone the reason why — and he has no intention of trading that for a title.',
      marker: 'Independent influence',
    },
    {
      phase: 'Phase V',
      roman: 'V',
      name: 'The Unwritten Legend',
      status: 'Unwritten',
      summary:
        'A potential future state in which his reputation and history are established through actual events.',
      description:
        'Nothing here is promised or predicted. If this stage is reached, it will not be because it was written in advance — it will be because of what he actually does.',
      marker: 'Undetermined',
    },
  ] as TimelinePhase[],
};
