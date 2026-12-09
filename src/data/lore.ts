export interface LoreChapter {
  number: string;
  roman: string;
  title: string;
  tag: string;
  paragraphs: string[];
  /** Short line rendered as a pull-quote between the chapter and the next. */
  echo: string;
}

export const LORE = {
  title: 'THE TRANSCENDENCE',
  eyebrow: 'Origin Record',
  intro:
    'What follows is the only surviving account of how the individual now known as DEMON CUTS came to exist in this world.',
  chapters: [
    {
      number: '01',
      roman: 'I',
      title: 'Before the Fracture',
      tag: 'A world that is no longer reachable',
      paragraphs: [
        'GU YEFAN originated from a world beyond the boundaries of his current reality. Nothing about it is verifiable from here — not its name, not its geography, not the shape of its sky.',
        'That world possessed a complex civilization in which power was determined not only by physical strength, but by knowledge, information, strategy, and influence. Strength opened doors. Information decided which doors were worth opening.',
        'He was an observer and a strategic thinker. He understood the relationships between individuals, factions, and systems — who depended on whom, who resented whom, and which pressure would cause which structure to fail.',
      ],
      echo: 'He did not seek to rule the board. He studied it.',
    },
    {
      number: '02',
      roman: 'II',
      title: 'The Great Fracture',
      tag: 'The event that ended one existence',
      paragraphs: [
        'One mysterious event changed his existence. It has no confirmed cause, no recorded warning, and no surviving witness who understood what they were seeing.',
        'THE GREAT FRACTURE — a phenomenon that tore the boundaries between worlds, space, and dimensions. What had been separate became reachable. What had been stable became negotiable.',
        'Yefan’s consciousness was thrown beyond his original world. There was no passage, no preparation, and no way back.',
      ],
      echo: 'The boundaries did not break. They were torn.',
    },
    {
      number: '03',
      roman: 'III',
      title: 'Beyond Worlds',
      tag: 'Displacement without return',
      paragraphs: [
        'Between one reality and the next there was no landscape, only distance. He carried nothing with him except what he had already learned to do: observe, measure, and wait.',
        'Everything he had built in the old world — standing, context, the quiet certainty of being known — was gone. Understanding alone survived the crossing.',
      ],
      echo: 'Knowledge was the only thing that crossed intact.',
    },
    {
      number: '04',
      roman: 'IV',
      title: 'The Awakening',
      tag: 'An unfamiliar realm',
      paragraphs: [
        'He eventually awakened in an unfamiliar realm. He had no reputation, no connections, no recognized identity, and no established influence.',
        'To the inhabitants of this world, he was no one. To himself, he was a strategist standing in front of an entirely new board with every piece still face down.',
        'He chose independence. Rather than seeking immediate power, he decided to understand the new world first — its systems, its people, and the rules it believed were unbreakable.',
      ],
      echo: 'He did not announce himself. He began reading.',
    },
    {
      number: '05',
      roman: 'V',
      title: 'A New Identity',
      tag: 'The codename',
      paragraphs: [
        'A name is a claim. A codename is a position. He chose the latter.',
        'Eventually, he adopted a new codename: DEMON CUTS. A name that carries menace without explaining itself, and that leaves the one thing that matters — who he actually is — entirely unaddressed.',
        'The public knows this character as DEMON CUTS. The record does not say how many have looked past it.',
      ],
      echo: 'Some names are masks. His is simply harder to remove.',
    },
  ] as LoreChapter[],
};
