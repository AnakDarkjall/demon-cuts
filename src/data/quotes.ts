export interface Quote {
  id: string;
  text: string;
  context: string;
}

export const QUOTES = {
  title: 'WORDS BEHIND THE MASK',
  eyebrow: 'Recorded Statements',
  intro: 'Five statements attributed to DEMON CUTS. Attribution is unverified. Consistency is not.',
  items: [
    {
      id: 'names',
      text: 'Names are merely masks. Some are simply harder to remove.',
      context: 'On identity',
    },
    {
      id: 'master',
      text: 'I have no master, and no throne to claim.',
      context: 'On independence',
    },
    {
      id: 'strategy',
      text: 'A good move wins a game. A good strategy decides how the game is played.',
      context: 'On strategy',
    },
    {
      id: 'known',
      text: 'You know my name. That does not mean you know me.',
      context: 'On reputation',
    },
    {
      id: 'pages',
      text: 'Let the world write its own story. I shall decide which pages remain.',
      context: 'On the record',
    },
  ] as Quote[],
};
