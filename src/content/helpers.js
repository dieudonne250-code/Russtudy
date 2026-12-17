/**
 * Builders used by the content data files. Content stays plain data;
 * these helpers only normalise the shape so data files stay compact.
 */

const POS = {
  n: 'noun',
  verb: 'verb',
  phrase: 'phrase',
  adj: 'adjective',
  adv: 'adverb',
  num: 'numeral',
  q: 'question word',
  interj: 'interjection',
  part: 'short participle',
  pron: 'pronoun',
};

/**
 * w(stressedRussian, english, partOfSpeech, exampleRu, exampleEn, extra?)
 * partOfSpeech: 'n.m' | 'n.f' | 'n.n' | 'n.pl' | 'verb' | 'phrase' | 'adj' | 'adv' | 'num' | 'q' | 'interj' | 'part'
 * extra: { literal, note, pron, verb, status, reviewNote }
 *   literal    – word-for-word meaning when the natural translation differs
 *   note       – usage/grammar note
 *   pron       – pronunciation hint where spelling and sound differ
 *   verb       – infinitive key into verbs.js for conjugation tables
 *   status     – overrides the default verification status
 *   reviewNote – why an entry is flagged for review
 */
export function w(stressed, en, pos, exRu, exEn, extra = {}) {
  const [posKey, gender] = pos.split('.');
  if (!POS[posKey]) throw new Error(`Unknown part of speech "${pos}" for ${stressed}`);
  return {
    stressed,
    en,
    pos: POS[posKey],
    gender: gender || null,
    example: { ru: exRu, en: exEn },
    ...extra,
  };
}

export function lesson(slug, title, description, level, words) {
  return { slug, title, description, level, words };
}
