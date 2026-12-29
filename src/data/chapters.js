export const chapters = [
  {
    id: 'lesson_1',
    chapter: 1,
    topic: 'This and that',
    about: 'Name people and things around you, and ask yes or no questions',
    art: 'student',
    tone: 'sky',
    title: 'Lesson One',
    farsi: 'درس اول',
    transliteration: 'dars-e avval',
    load: () => import('./chapters/chapter1_farsi.json'),
  },
  {
    id: 'lesson_2',
    chapter: 2,
    topic: 'Where things are',
    about: 'On, under, in, and whose it is',
    art: 'boy_at_home',
    tone: 'saffron',
    title: 'Lesson Two',
    farsi: 'درس دوم',
    transliteration: 'dars-e dovvom',
    load: () => import('./chapters/chapter2_farsi.json'),
  },
  {
    id: 'lesson_3',
    chapter: 3,
    topic: 'Jobs and places',
    about: 'Say who you are, what you do and where you work',
    art: 'doctor',
    tone: 'sky',
    title: 'Lesson Three',
    farsi: 'درس سوم',
    transliteration: 'dars-e sevvom',
    load: () => import('./chapters/chapter3_farsi.json'),
  },
  {
    id: 'lesson_4',
    chapter: 4,
    topic: 'Having and counting',
    about: 'I have, you have, numbers to ten, and ages',
    art: 'family',
    tone: 'mint',
    title: 'Lesson Four',
    farsi: 'درس چهارم',
    transliteration: 'dars-e chaharom',
    load: () => import('./chapters/chapter4_farsi.json'),
  },
  {
    id: 'lesson_5',
    chapter: 5,
    topic: 'Faces, colours and clothes',
    about: 'Describe people, and revise lessons one to four',
    art: 'brother',
    tone: 'rose',
    title: 'Lesson Five',
    farsi: 'درس پنجم',
    transliteration: 'dars-e panjom',
    load: () => import('./chapters/chapter5_farsi.json'),
  },
  {
    id: 'lesson_6',
    chapter: 6,
    topic: 'Daily life and the bazaar',
    about: 'Write, go, buy, eat and drink in the present tense',
    art: 'aunt_maternal',
    tone: 'saffron',
    title: 'Lesson Six',
    farsi: 'درس ششم',
    transliteration: 'dars-e sheshom',
    load: () => import('./chapters/chapter6_farsi.json'),
  },
  {
    id: 'lesson_7',
    chapter: 7,
    topic: 'Mornings at home',
    about: 'Say what you do not do, and talk about more than one',
    art: 'homemaker',
    tone: 'mint',
    title: 'Lesson Seven',
    farsi: 'درس هفتم',
    transliteration: 'dars-e haftom',
    load: () => import('./chapters/chapter7_farsi.json'),
  },
  {
    id: 'lesson_8',
    chapter: 8,
    topic: 'Animals, colours and poetry',
    about: 'First to tenth, likes, and the poets Saadi and Hafez',
    art: 'poet',
    tone: 'sky',
    title: 'Lesson Eight',
    farsi: 'درس هشتم',
    transliteration: 'dars-e hashtom',
    load: () => import('./chapters/chapter8_farsi.json'),
  },
  {
    id: 'lesson_9',
    chapter: 9,
    topic: 'Yesterday and family',
    about: 'Was, had, went and came, with a birthday party',
    art: 'grandmother',
    tone: 'rose',
    title: 'Lesson Nine',
    farsi: 'درس نهم',
    transliteration: 'dars-e nohom',
    load: () => import('./chapters/chapter9_farsi.json'),
  },
  {
    id: 'lesson_10',
    chapter: 10,
    topic: 'Days, months and seasons',
    about: 'Tell the date, talk about the weather, and read poems',
    art: 'classmates',
    tone: 'saffron',
    title: 'Lesson Ten',
    farsi: 'درس دهم',
    transliteration: 'dars-e dahom',
    load: () => import('./chapters/chapter10_farsi.json'),
  },
];

const chapterCache = new Map();

export function getChapter(id) {
  return chapters.find(ch => ch.id === id);
}

export function getCachedChapterData(id) {
  return chapterCache.get(id) || null;
}

export async function loadChapterData(id) {
  if (chapterCache.has(id)) return chapterCache.get(id);
  const meta = getChapter(id);
  if (!meta) return null;
  const mod = await meta.load();
  const data = mod.default || mod;
  chapterCache.set(id, data);
  return data;
}

export async function loadPreviousChapterWords(id) {
  const currentIdx = chapters.findIndex(c => c.id === id);
  const words = new Set();
  if (currentIdx <= 0) return words;

  const prevData = await Promise.all(
    chapters.slice(0, currentIdx).map(c => loadChapterData(c.id))
  );

  for (const prevCh of prevData) {
    if (!prevCh) continue;
    if (prevCh.vocabulary) {
      Object.values(prevCh.vocabulary).forEach(group => {
        if (Array.isArray(group)) {
          group.forEach(item => words.add(item.farsi));
        }
      });
    }
    if (prevCh.adjectives) {
      prevCh.adjectives.forEach(item => words.add(item.farsi));
    }
  }
  return words;
}
