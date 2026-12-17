/**
 * Content registry. Each language module exports the same dataset shape
 * (categories, lessons, vocabulary, verbs, conversations, listening, meta),
 * so new languages can be added by creating a sibling folder and registering it here.
 * When a Django API exists, this module is the single place to swap static data for fetched data.
 */
import russian from './ru/index.js';

const LANGUAGES = { ru: russian };

export const availableLanguages = Object.values(LANGUAGES).map((d) => d.language);

export function getContent(code = 'ru') {
  return LANGUAGES[code] || russian;
}

/** Fast lookup tables, built once per language. */
const indexCache = new Map();
export function getIndex(code = 'ru') {
  if (!indexCache.has(code)) {
    const content = getContent(code);
    indexCache.set(code, {
      wordsById: new Map(content.vocabulary.map((w) => [w.id, w])),
      lessonsById: new Map(content.lessons.map((l) => [l.id, l])),
      categoriesById: new Map(content.categories.map((c) => [c.id, c])),
      conversationsById: new Map(content.conversations.map((c) => [c.id, c])),
    });
  }
  return indexCache.get(code);
}
