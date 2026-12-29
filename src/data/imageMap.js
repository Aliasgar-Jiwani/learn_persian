/**
 * Pictures for words and sentences.
 *
 * artMap.json      word -> { fig | ico | txt | col | cal, badge? }
 *   fig   an illustration in assets/images (people are always drawn in modest,
 *         Islamic dress: hijab for women, thobe with ghutra or kufi for men)
 *   ico   an object icon from data/icons (Microsoft Fluent Emoji, MIT licence)
 *   txt   a Persian numeral or particle set as large type
 *   col   a colour swatch
 *   cal   a calendar page showing the word itself
 *   badge a small object icon shown in the corner of the picture
 */
import artMap from './artMap.json';
import sceneMap from './sceneMap.json';
import sentenceNouns from './sentenceNouns.json';
import iconPacks from './iconPacks.json';

const files = import.meta.glob('../assets/images/*.webp', { eager: true, query: '?url', import: 'default' });
const figures = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop().replace('.webp', ''), url])
);

export function getFigure(name) {
  return figures[name] || null;
}

/** Art for a single vocabulary word (its English gloss). */
export function getArt(english) {
  if (!english) return null;
  const key = english.toLowerCase();
  return artMap[key] || artMap[key.split(' / ')[0]] || null;
}

const nounPatterns = Object.entries(sentenceNouns)
  .sort((a, b) => b[0].length - a[0].length)
  .map(([noun, key]) => [new RegExp(`\\b${noun.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(e?s)?\\b`, 'i'), key]);

const boys = /\b(kaveh|dara|bahram|behruz|mehran)\b/i;
const girls = /\b(zhale|sara|maryam|manijhe|manizhe|mozhgan|mozhde|shahin|sulmaz)\b/i;

/** Art for a whole example sentence: an exact scene, else the first noun we can draw, else who it is about. */
export function getSentenceArt(english) {
  if (!english) return null;
  const scene = sceneMap[english.toLowerCase()];
  if (scene) return { fig: scene };

  let best = null;
  for (const [pattern, key] of nounPatterns) {
    const at = english.search(pattern);
    if (at >= 0 && (best === null || at < best.at)) best = { at, key };
  }
  const isNegative = /\bnot\b/i.test(english);
  if (best) {
    // "I do not have a key": show the key, crossed out. "No, he is not X. He is Y": no single picture fits.
    if (isNegative && /[.?!]\s+\S/.test(english)) return null;
    return isNegative ? { ...artMap[best.key], badge: 'cross-mark' } : artMap[best.key];
  }
  if (isNegative) return null;
  if (boys.test(english)) return { fig: girls.test(english) ? 'child' : 'boy' };
  if (girls.test(english)) return { fig: 'girl' };
  return null;
}

/** Portrait for a named character in a reading text. */
export function getPortrait(character) {
  const name = (character.name_transliteration || '').toLowerCase();
  if (character.gender === 'female') {
    return figures[/khanom|madar|parvin/.test(name) ? 'av_woman' : 'av_girl'];
  }
  return figures[/aqa|parviz|hafez|sa'di/.test(name) ? 'av_man' : 'av_boy'];
}

/* Icon drawings are split by the lesson that first needs them, and fetched on demand. */
const packLoaders = import.meta.glob('./icons/*.json', { import: 'default' });
const packs = new Map();
const iconCache = new Map();

export function peekIcon(name) {
  return iconCache.get(name) || null;
}

export async function loadIcon(name) {
  if (iconCache.has(name)) return iconCache.get(name);
  const pack = iconPacks[name];
  if (pack === undefined) return null;
  const path = `./icons/${pack === 0 ? 'ui' : `lesson${pack}`}.json`;
  if (!packs.has(path)) packs.set(path, packLoaders[path]());
  const drawings = await packs.get(path);
  for (const [key, svg] of Object.entries(drawings)) {
    if (!iconCache.has(key)) iconCache.set(key, `data:image/svg+xml,${encodeURIComponent(svg)}`);
  }
  return iconCache.get(name) || null;
}
