export const IslamicContent = {
  celebrations: {
    fajr: {
      quote: "Whoever prays Fajr is under the protection of Allah.",
      source: "Muslim",
    },
    default: {
      quote: "The most beloved deeds to Allah are those done consistently, even if small.",
      source: "Bukhari & Muslim",
    },
  },
  unlock: {
    quote: "Whoever treads a path seeking knowledge, Allah will make easy for him the path to Paradise.",
    source: "Muslim",
  },
};

export const PredefinedGoals = [
  {
    id: 'fajr',
    title: 'Pray Fajr on time',
    description: 'Mark when prayed before sunrise',
    difficulty: 'Beginner',
    category: 'Prayer',
  },
  {
    id: 'prayers',
    title: 'Pray all 5 daily prayers',
    description: 'Track each of the 5 fardh prayers',
    difficulty: 'Beginner',
    category: 'Prayer',
  },
  {
    id: 'morning-adhkar',
    title: 'Morning Adhkar',
    description: 'After Fajr remembrances',
    difficulty: 'Beginner',
    category: 'Dhikr',
  },
  {
    id: 'evening-adhkar',
    title: 'Evening Adhkar',
    description: 'Before Maghrib remembrances',
    difficulty: 'Beginner',
    category: 'Dhikr',
  },
  {
    id: 'quran',
    title: 'Read Quran daily',
    description: 'Any amount',
    difficulty: 'Beginner',
    category: 'Quran',
  },
  {
    id: 'tahajjud',
    title: 'Pray Tahajjud',
    description: 'Night prayer before Fajr',
    difficulty: 'Advanced',
    category: 'Prayer',
  },
  {
    id: 'fasting',
    title: 'Fast Mondays & Thursdays',
    description: 'Sunnah fasts',
    difficulty: 'Intermediate',
    category: 'Fasting',
  },
  {
    id: 'sadaqah',
    title: 'Give daily Sadaqah',
    description: 'Any amount',
    difficulty: 'Beginner',
    category: 'Charity',
  },
];