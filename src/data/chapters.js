import chapter1 from './chapters/chapter1_farsi.json';
import chapter2 from './chapters/chapter2_farsi.json';
import chapter3 from './chapters/chapter3_farsi.json';
import chapter4 from './chapters/chapter4_farsi.json';
import chapter5 from './chapters/chapter5_farsi.json';
import chapter6 from './chapters/chapter6_farsi.json';
import chapter7 from './chapters/chapter7_farsi.json';
import chapter8 from './chapters/chapter8_farsi.json';
import chapter9 from './chapters/chapter9_farsi.json';
import chapter10 from './chapters/chapter10_farsi.json';

export const chapters = [
  {
    id: 'lesson_1',
    chapter: 1,
    title: 'Lesson One',
    farsi: 'درس اول',
    transliteration: 'dars-e avval',
    data: chapter1
  },
  {
    id: 'lesson_2',
    chapter: 2,
    title: 'Lesson Two',
    farsi: 'درس دوم',
    transliteration: 'dars-e dovvom',
    data: chapter2
  },
  {
    id: 'lesson_3',
    chapter: 3,
    title: 'Lesson Three',
    farsi: 'درس سوم',
    transliteration: 'dars-e sevvom',
    data: chapter3
  },
  {
    id: 'lesson_4',
    chapter: 4,
    title: 'Lesson Four',
    farsi: 'درس چهارم',
    transliteration: 'dars-e chaharom',
    data: chapter4
  },
  {
    id: 'lesson_5',
    chapter: 5,
    title: 'Lesson Five',
    farsi: 'درس پنجم',
    transliteration: 'dars-e panjom',
    data: chapter5
  },
  {
    id: 'lesson_6',
    chapter: 6,
    title: 'Lesson Six',
    farsi: 'درس ششم',
    transliteration: 'dars-e sheshom',
    data: chapter6
  },
  {
    id: 'lesson_7',
    chapter: 7,
    title: 'Lesson Seven',
    farsi: 'درس هفتم',
    transliteration: 'dars-e haftom',
    data: chapter7
  },
  {
    id: 'lesson_8',
    chapter: 8,
    title: 'Lesson Eight',
    farsi: 'درس هشتم',
    transliteration: 'dars-e hashtom',
    data: chapter8
  },
  {
    id: 'lesson_9',
    chapter: 9,
    title: 'Lesson Nine',
    farsi: 'درس نهم',
    transliteration: 'dars-e nohom',
    data: chapter9
  },
  {
    id: 'lesson_10',
    chapter: 10,
    title: 'Lesson Ten',
    farsi: 'درس دهم',
    transliteration: 'dars-e dahom',
    data: chapter10
  }
];

export function getChapter(id) {
  return chapters.find(ch => ch.id === id);
}
