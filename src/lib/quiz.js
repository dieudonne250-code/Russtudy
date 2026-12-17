/**
 * Multiple-choice question generation from vocabulary.
 * Types:
 *   'ru-en'  – read Russian, choose the English meaning
 *   'en-ru'  – read English, choose the Russian expression
 *   'listen' – hear Russian (speech synthesis), choose the Russian text
 */
import { shuffle } from './random.js';

export const QUESTION_TYPES = ['ru-en', 'en-ru', 'listen'];

function pickDistractors(word, pool, field, count, rng) {
  const correctText = word[field];
  const candidates = pool.filter((w) => w.id !== word.id && w[field] !== correctText && w.ru !== word.ru);
  // Prefer same category and same word type: plausible wrong answers teach more.
  const close = candidates.filter((w) => w.category === word.category && w.pos === word.pos);
  const sameCat = candidates.filter((w) => w.category === word.category && w.pos !== word.pos);
  const rest = candidates.filter((w) => w.category !== word.category);
  const ordered = [...shuffle(close, rng), ...shuffle(sameCat, rng), ...shuffle(rest, rng)];
  const chosen = [];
  const texts = new Set([correctText]);
  for (const w of ordered) {
    if (chosen.length >= count) break;
    if (texts.has(w[field])) continue;
    texts.add(w[field]);
    chosen.push(w);
  }
  return chosen;
}

export function buildQuestion(word, pool, type, rng = Math.random) {
  const field = type === 'ru-en' ? 'en' : 'ru';
  const distractors = pickDistractors(word, pool, field, 3, rng);
  const options = shuffle([word, ...distractors], rng).map((w) => ({
    wordId: w.id,
    text: w[field],
    sub: field === 'ru' ? w.translit : null,
  }));
  return {
    id: `${type}:${word.id}`,
    wordId: word.id,
    type,
    prompt: type === 'en-ru' ? word.en : word.ru,
    promptTranslit: type === 'ru-en' ? word.translit : null,
    options,
    correctIndex: options.findIndex((o) => o.wordId === word.id),
  };
}

/** Build up to `count` questions, rotating through the allowed types. */
export function buildQuiz(words, pool, { count = 5, allowAudio = true, rng = Math.random } = {}) {
  const types = allowAudio ? QUESTION_TYPES : QUESTION_TYPES.filter((t) => t !== 'listen');
  const chosen = shuffle(words, rng).slice(0, count);
  return chosen.map((word, i) => buildQuestion(word, pool, types[i % types.length], rng));
}

export function questionInstruction(type) {
  if (type === 'ru-en') return 'What does this mean?';
  if (type === 'en-ru') return 'Choose the Russian expression';
  return 'Listen and choose what you hear';
}
