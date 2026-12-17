/**
 * Builders for the multiple-choice exercises in the alphabet, grammar, conjugation and reading sections.
 * Pure functions (no React). Every option comes from the content data; nothing is generated as Russian text
 * except compound futures (буду + infinitive), which follow a fixed rule.
 * Output shape (consumed by ExerciseRunner):
 *   { prompt, ru?, sub?, speak?, options: [{ text, ru, sub? }], correctIndex, explain? }
 */
import { shuffle } from './random.js';
import { transliterate, stripStress } from './transliterate.js';

const isRussian = (text) => /[А-Яа-яЁё]/.test(text) && !/[A-Za-z]/.test(text);

/** Shuffle options whose first entry is the correct one. Drops duplicates. */
export function withShuffledOptions(texts, rng = Math.random) {
  const unique = texts.filter((t, i) => texts.indexOf(t) === i);
  const options = shuffle(unique.map((text, i) => ({ text, ru: isRussian(text), correct: i === 0 })), rng);
  return { options: options.map(({ correct, ...o }) => o), correctIndex: options.findIndex((o) => o.correct) };
}

function pickOthers(pool, exclude, count, rng) {
  return shuffle(pool.filter((x) => !exclude.includes(x)), rng).slice(0, count);
}

/* ---------------- alphabet ---------------- */

export const ALPHABET_MODES = {
  sound: 'Letter → sound',
  letter: 'Sound → letter',
  read: 'Read real words',
  lookalike: 'False friends',
};

export function buildAlphabetQuiz(alphabet, mode = 'sound', { count = 6, rng = Math.random } = {}) {
  const letters = mode === 'lookalike' ? alphabet.filter((l) => l.lookalike) : alphabet;
  const chosen = shuffle(letters, rng).slice(0, count);
  return chosen.map((l) => {
    if (mode === 'letter') {
      const others = pickOthers(alphabet.filter((x) => x.sound !== l.sound).map((x) => `${x.upper} ${x.lower}`), [`${l.upper} ${l.lower}`], 3, rng);
      return {
        prompt: 'Which letter makes this sound?',
        sub: l.sound,
        ...withShuffledOptions([`${l.upper} ${l.lower}`, ...others], rng),
        explain: `${l.upper} ${l.lower} (${l.name}): ${l.sound}.`,
      };
    }
    if (mode === 'read') {
      const word = stripStress(l.example.stressed);
      const correct = transliterate(word);
      const others = pickOthers(alphabet.map((x) => transliterate(stripStress(x.example.stressed))), [correct], 3, rng);
      return {
        prompt: 'How is this word read?',
        ru: l.example.stressed,
        speak: word,
        ...withShuffledOptions([correct, ...others], rng),
        explain: `${l.example.stressed} = “${l.example.en}”.`,
      };
    }
    if (mode === 'lookalike') {
      const others = pickOthers(alphabet.map((x) => x.sound), [l.sound], 2, rng);
      const latin = `the Latin letter ${l.lookalike}`;
      return {
        prompt: `This letter looks like ${l.lookalike}. What sound does it make?`,
        ru: `${l.upper} ${l.lower}`,
        ...withShuffledOptions([l.sound, `the same as ${latin}`, ...others], rng),
        explain: l.tip,
      };
    }
    const others = pickOthers(alphabet.filter((x) => x.sound !== l.sound).map((x) => x.sound), [l.sound], 3, rng);
    return {
      prompt: 'What sound does this letter make?',
      ru: `${l.upper} ${l.lower}`,
      speak: stripStress(l.example.stressed),
      ...withShuffledOptions([l.sound, ...others], rng),
      explain: `${l.name}. Example: ${l.example.stressed} (“${l.example.en}”).${l.tip ? ` ${l.tip}` : ''}`,
    };
  });
}

/* ---------------- grammar ---------------- */

export function buildGrammarQuiz(lesson, { rng = Math.random } = {}) {
  return shuffle(lesson.exercises, rng).map((ex) => ({
    prompt: ex.prompt,
    ru: ex.ru,
    sub: ex.hint ? `(${ex.hint})` : undefined,
    ...withShuffledOptions(ex.options, rng),
    explain: ex.explain,
    source: ex.source,
  }));
}

/* ---------------- verbs ---------------- */

export const VERB_MODES = {
  present: 'Present tense',
  past: 'Past tense',
  future: 'Future tense',
  aspect: 'Aspect',
  group: 'Conjugation group',
};

const PERSON_LABELS = ['я', 'ты', 'он / она', 'мы', 'вы', 'они'];
const PAST_LABELS = { m: 'он (masculine)', f: 'она (feminine)', n: 'оно (neuter)', pl: 'они (plural)' };
const GROUP_LABELS = { I: 'First conjugation (-ешь, -ут)', II: 'Second conjugation (-ишь, -ат)', mixed: 'Mixed', irregular: 'Irregular' };

export function buildVerbQuiz(verbs, mode = 'present', { count = 6, futureForms, rng = Math.random } = {}) {
  const list = Object.values(verbs);
  if (mode === 'present') {
    const pool = list.filter((v) => v.present && v.present[0] !== v.present[1]); // skips быть (есть in every person)
    return shuffle(pool, rng).slice(0, count).map((v) => {
      const p = Math.floor(rng() * 6);
      return {
        prompt: `Present tense of ${v.infinitive} (${v.en}): which form goes with ${PERSON_LABELS[p]}?`,
        ru: `${PERSON_LABELS[p]} …`,
        ...withShuffledOptions([v.present[p], ...v.present.filter((f, i) => i !== p)].slice(0, 4), rng),
        explain: `${PERSON_LABELS[p]} ${v.present[p]}.`,
      };
    });
  }
  if (mode === 'past') {
    return shuffle(list, rng).slice(0, count).map((v) => {
      const keys = Object.keys(PAST_LABELS);
      const k = keys[Math.floor(rng() * keys.length)];
      return {
        prompt: `Past tense of ${v.infinitive} (${v.en}): which form goes with ${PAST_LABELS[k]}?`,
        ru: `${PAST_LABELS[k].split(' ')[0]} …`,
        ...withShuffledOptions([v.past[k], ...keys.filter((x) => x !== k).map((x) => v.past[x])], rng),
        explain: 'The past tense agrees in gender and number: -л (m), -ла (f), -ло (n), -ли (plural).',
      };
    });
  }
  if (mode === 'future') {
    return shuffle(list, rng).slice(0, count).map((v) => {
      const p = Math.floor(rng() * 6);
      const forms = futureForms(v);
      const perfective = v.aspect === 'perfective';
      const wrong = perfective
        ? [`${['буду', 'будешь', 'будет', 'будем', 'будете', 'будут'][p]} ${stripStress(v.infinitive)}`, forms[(p + 1) % 6], v.past.pl]
        : [stripStress(v.infinitive), v.present ? v.present[p] : forms[(p + 1) % 6], v.past.pl];
      return {
        prompt: `Future tense of ${v.infinitive} (${v.aspect}): which form goes with ${PERSON_LABELS[p]}?`,
        ru: `${PERSON_LABELS[p]} …`,
        ...withShuffledOptions([forms[p], ...wrong], rng),
        explain: perfective
          ? 'Perfective verbs form the future with their personal endings (no буду).'
          : (v.future ? 'быть has its own future: бу́ду, бу́дешь…' : 'Imperfective verbs form the future with буду + infinitive.'),
      };
    });
  }
  if (mode === 'aspect') {
    return shuffle(list, rng).slice(0, count).map((v) => ({
      prompt: `What is the aspect of ${v.infinitive} (${v.en})?`,
      ru: v.infinitive,
      ...withShuffledOptions([v.aspect, v.aspect === 'perfective' ? 'imperfective' : 'perfective'], rng),
      explain: v.pair ? `Its partner is ${v.pair.infinitive} (${v.pair.aspect}).` : (v.aspect === 'perfective' ? 'Perfective: a single completed action.' : 'Imperfective: an ongoing, repeated or general action.'),
    }));
  }
  // group
  const pool = list.filter((v) => v.group === 'I' || v.group === 'II');
  return shuffle(pool, rng).slice(0, count).map((v) => {
    const forms = v.present || v.future;
    return {
      prompt: `Which conjugation group is ${v.infinitive}? (ты ${forms[1]}, они ${forms[5]})`,
      ru: v.infinitive,
      ...withShuffledOptions([GROUP_LABELS[v.group], GROUP_LABELS[v.group === 'I' ? 'II' : 'I']], rng),
      explain: `ты ${forms[1]} → ${v.group === 'I' ? 'first conjugation' : 'second conjugation'}.`,
    };
  });
}

/* ---------------- reading ---------------- */

export function buildReadingQuiz(passage, { rng = Math.random } = {}) {
  return passage.questions.map((item) => ({
    prompt: item.question,
    ...withShuffledOptions(item.options, rng),
    explain: item.explain,
  }));
}
