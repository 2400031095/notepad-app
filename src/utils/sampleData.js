export const DEFAULT_CATEGORIES = [
  { id: 'study', name: 'Study', icon: '📚', builtin: true },
  { id: 'ideas', name: 'Ideas', icon: '💡', builtin: true },
  { id: 'personal', name: 'Personal', icon: '❤️', builtin: true },
  { id: 'todo', name: 'To Do', icon: '🎀', builtin: true },
  { id: 'important', name: 'Important', icon: '⭐', builtin: true },
];

export const MOTIVATIONAL_LINES = [
  "Take it one thought at a time ✨",
  "You don't have to remember everything. Write it down ♡",
  "Small notes, big ideas 🌷",
  "Your thoughts deserve a little space.",
  "Every idea starts as a tiny scribble.",
  "Be gentle with your mind today 🍵",
  "A messy page is still a page you showed up for.",
  "Let today's thoughts rest here, safely.",
  "Some of your best ideas are still unwritten.",
  "Breathe. Then write.",
];

const daysAgo = (n) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
};

export function buildSampleNotes() {
  return [
    {
      id: 'note-1',
      title: 'Welcome to your little notebook',
      content:
        "This is your cozy corner of the internet ♡\n\nEverything you write here stays only on this device — no accounts, no cloud, just your thoughts and this soft little app.\n\nTap the + New Note button anytime a thought wanders in.",
      category: 'important',
      color: 'pink',
      favorite: true,
      pinned: true,
      createdAt: daysAgo(6),
      updatedAt: daysAgo(6),
    },
    {
      id: 'note-2',
      title: 'Study plan — Biology ch. 4',
      content:
        'Review cell membrane structure, phospholipid bilayer, and active vs passive transport. Make flashcards for the vocab list before Thursday quiz. Practice past exam questions 1–12.',
      category: 'study',
      color: 'blue',
      favorite: false,
      pinned: true,
      createdAt: daysAgo(4),
      updatedAt: daysAgo(2),
    },
    {
      id: 'note-3',
      title: 'App idea: mood-based playlist maker',
      content:
        'What if the app asked how you feel in three taps and generated a playlist from your own saved songs, not just recommendations? Could use a simple color wheel for mood input.',
      category: 'ideas',
      color: 'lavender',
      favorite: true,
      pinned: false,
      createdAt: daysAgo(3),
      updatedAt: daysAgo(3),
    },
    {
      id: 'note-4',
      title: 'Sunday grocery list',
      content:
        'Oat milk, strawberries, sourdough, basil, cherry tomatoes, dark chocolate, chamomile tea, candles (vanilla), new notebook because obviously.',
      category: 'todo',
      color: 'green',
      favorite: false,
      pinned: false,
      createdAt: daysAgo(2),
      updatedAt: daysAgo(2),
    },
    {
      id: 'note-5',
      title: 'Little wins this week',
      content:
        'Finished the reading I kept postponing. Called grandma. Took a walk without my phone. Cooked something new and it actually turned out great.',
      category: 'personal',
      color: 'peach',
      favorite: true,
      pinned: false,
      createdAt: daysAgo(1),
      updatedAt: daysAgo(1),
    },
    {
      id: 'note-6',
      title: 'Quote I want to remember',
      content:
        '"You are allowed to be a masterpiece and a work in progress simultaneously." Keep this somewhere I will actually see it.',
      category: 'personal',
      color: 'cream',
      favorite: false,
      pinned: false,
      createdAt: daysAgo(0),
      updatedAt: daysAgo(0),
    },
    {
      id: 'note-7',
      title: 'Meeting notes — project kickoff',
      content:
        'Team agreed on soft pastel branding direction. Next milestone: wireframes by Friday. Ask design team about icon set licensing before we commit.',
      category: 'important',
      color: 'blue',
      favorite: false,
      pinned: false,
      createdAt: daysAgo(0),
      updatedAt: daysAgo(0),
    },
  ];
}
