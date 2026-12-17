/**
 * Dependency-free tests for RusStudy's logic and content.
 * Run with: npm test
 */
import assert from 'node:assert/strict';
import { transliterate, stripStress, speechText } from '../src/lib/transliterate.js';
import * as srs from '../src/lib/srs.js';
import { computeStreak, dateKey, addDaysToKey, DAY_MS, MINUTE_MS } from '../src/lib/dates.js';
import * as P from '../src/lib/progress.js';
import { buildQuiz } from '../src/lib/quiz.js';
import { planSession, createActiveSession, elapsedSeconds, pauseSession, resumeSession } from '../src/lib/session.js';
import { getContent } from '../src/content/index.js';
import { futureForms } from '../src/content/ru/verbs.js';
import { tokenize, glossFor } from '../src/content/ru/reading.js';
import { buildAlphabetQuiz, buildVerbQuiz, buildGrammarQuiz, buildReadingQuiz, ALPHABET_MODES, VERB_MODES } from '../src/lib/exercises.js';

let passed = 0;
const failures = [];
function test(name, fn) {
  try {
    fn();
    passed += 1;
  } catch (err) {
    failures.push({ name, err });
  }
}

/* ---------------- transliteration ---------------- */
test('transliteration matches the spec examples', () => {
  const cases = {
    'Здравствуйте': 'Zdravstvuyte', 'Спасибо': 'Spasibo', 'Пожалуйста': 'Pozhaluysta', 'Извините': 'Izvinite',
    'Где?': 'Gde?', 'Сколько стоит?': 'Skolko stoit?', 'Аэропорт': 'Aeroport', 'Вокзал': 'Vokzal',
    'Билет': 'Bilet', 'Помогите': 'Pomogite', 'самолёт': 'samolyot', 'есть': 'yest', 'щи': 'shchi',
  };
  for (const [ru, lat] of Object.entries(cases)) assert.equal(transliterate(ru), lat, ru);
});
test('stress marks are removed for display and speech', () => {
  assert.equal(stripStress('аэропо́рт'), 'аэропорт');
  assert.equal(speechText('Я заброни́ровал(а) но́мер'), 'Я забронировал номер');
  assert.equal(speechText('Я лечу́ в…'), 'Я лечу в');
});

/* ---------------- spaced repetition ---------------- */
const T0 = new Date(2026, 0, 10, 9, 0).getTime();
test('viewing a word never advances it', () => {
  let c = srs.introduce(undefined, T0);
  c = srs.introduce(c, T0 + 1000);
  assert.equal(c.box, 0);
  assert.equal(srs.cardStatus(c), 'introduced');
});
test('correct answers only advance when due (spacing enforced)', () => {
  let c = srs.review(undefined, 'good', T0);
  assert.equal(c.box, 1);
  c = srs.review(c, 'good', T0 + MINUTE_MS); // too early
  assert.equal(c.box, 1);
  c = srs.review(c, 'good', T0 + 11 * MINUTE_MS); // due
  assert.equal(c.box, 2);
  for (let i = 0; i < 20; i += 1) c = srs.review(c, 'good', T0 + 12 * MINUTE_MS);
  assert.equal(c.box, 2, 'repeated same-day answers must not reach mastery');
  assert.notEqual(srs.cardStatus(c), 'mastered');
});
test('mastery requires recall spread over days', () => {
  let c = srs.review(undefined, 'good', T0);
  let t = T0;
  while (c.box < srs.MASTERED_BOX) {
    t = c.due + 1000;
    c = srs.review(c, 'good', t);
  }
  assert.equal(srs.cardStatus(c), 'mastered');
  assert.ok(t - T0 > 10 * DAY_MS, `mastered after ${(t - T0) / DAY_MS} days`);
});
test('forgetting resets to box 1, counts a lapse and raises weight', () => {
  let c = srs.review(undefined, 'good', T0);
  c = srs.review(c, 'good', c.due + 1);
  const before = srs.practiceWeight(c, c.due - 1);
  c = srs.review(c, 'again', T0 + DAY_MS);
  assert.equal(c.box, 1);
  assert.equal(c.lapses, 1);
  assert.ok(srs.needsRevision(c));
  assert.ok(srs.practiceWeight(c, T0 + DAY_MS) > before);
});

/* ---------------- streaks ---------------- */
test('streak counts consecutive days and survives until end of today', () => {
  const today = dateKey(T0);
  const days = [addDaysToKey(today, -1), addDaysToKey(today, -2), addDaysToKey(today, -3), addDaysToKey(today, -6)];
  assert.deepEqual(computeStreak(days, T0), { current: 3, best: 3, activeToday: false });
  assert.equal(computeStreak([today, ...days], T0).current, 4);
  assert.equal(computeStreak([addDaysToKey(today, -2)], T0).current, 0);
});

/* ---------------- content ---------------- */
const content = getContent('ru');
test('at least 200 vocabulary items in six categories', () => {
  assert.ok(content.vocabulary.length >= 200, `${content.vocabulary.length} items`);
  assert.equal(content.categories.length, 6);
});
test('every vocabulary item has the required fields', () => {
  for (const w of content.vocabulary) {
    for (const f of ['id', 'ru', 'stressed', 'translit', 'en', 'pos', 'category', 'difficulty', 'lessonId']) assert.ok(w[f], `${w.id || w.ru}: missing ${f}`);
    assert.ok(w.example.ru && w.example.en && w.example.translit, `${w.id}: incomplete example`);
    assert.ok(w.provenance && w.provenance.description, `${w.id}: missing provenance`);
    assert.ok(content.meta.statuses[w.verification.status], `${w.id}: bad verification status`);
    assert.ok(w.verification.status !== 'verified' || w.verification.checkedAgainst.length > 0, `${w.id}: "verified" without a reference`);
    if (w.pos === 'noun') assert.ok(w.gender, `${w.id}: noun without gender`);
  }
});
test('ids are unique', () => {
  const ids = content.vocabulary.map((w) => w.id);
  assert.equal(new Set(ids).size, ids.length);
});
test('stress marks: at most one per word, and every polysyllabic word without ё is marked', () => {
  const vowels = /[аеёиоуыэюя]/gi;
  const problems = [];
  for (const w of content.vocabulary) {
    for (const token of w.stressed.split(/[\s—–…?!,.()«»-]+/).filter(Boolean)) {
      const marks = (token.match(/́/g) || []).length;
      const syllables = (stripStress(token).match(vowels) || []).length;
      if (marks > 1) problems.push(`${w.stressed}: "${token}" has ${marks} marks`);
      if (marks === 1 && !/[аеёиоуыэюя]́/i.test(token)) problems.push(`${w.stressed}: mark not on a vowel`);
      if (syllables > 1 && marks === 0 && !/ё/i.test(token)) problems.push(`${w.stressed}: "${token}" is unmarked`);
    }
  }
  // Clitics like "до", "из", "на", "не", "мне" are monosyllabic and need no mark.
  assert.deepEqual(problems, []);
});
test('verb aspects are consistent: no present tense for perfective verbs', () => {
  for (const [key, v] of Object.entries(content.verbs)) {
    assert.ok(['perfective', 'imperfective'].includes(v.aspect), key);
    if (v.aspect === 'perfective') {
      assert.equal(v.present, undefined, `${key}: perfective verb has a present tense`);
      assert.equal(v.future.length, 6, key);
    } else {
      assert.equal(v.present.length, 6, key);
      if (key === 'быть') assert.equal(stripStress(futureForms(v)[0]), 'буду', key);
      else assert.ok(futureForms(v)[0].startsWith('буду '), key);
    }
    assert.ok(v.past.m && v.past.f && v.past.n && v.past.pl, key);
  }
  for (const w of content.vocabulary.filter((x) => x.verb)) assert.ok(content.verbs[w.verb], `${w.id}: unknown verb ${w.verb}`);
});
test('conversations: every choice step has a correct option and feedback', () => {
  for (const c of content.conversations) {
    assert.ok(content.categories.some((cat) => cat.id === c.category), c.id);
    for (const s of c.steps.filter((x) => x.speaker === 'you')) {
      assert.ok(s.options.some((o) => o.correct), `${c.id}: no correct option`);
      assert.ok(s.options.every((o) => o.feedback && o.en && o.ru), `${c.id}: option missing text`);
    }
  }
});
test('listening items have a valid answer index', () => {
  for (const item of content.listening) assert.ok(item.answer >= 0 && item.answer < item.options.length, item.id);
});

/* ---------------- quiz & session ---------------- */
test('quiz questions have 4 distinct options including the correct one', () => {
  const words = content.vocabulary.slice(0, 20);
  const quiz = buildQuiz(words, content.vocabulary, { count: 5 });
  assert.equal(quiz.length, 5);
  for (const q of quiz) {
    assert.equal(q.options.length, 4);
    assert.equal(new Set(q.options.map((o) => o.text)).size, 4);
    assert.equal(q.options[q.correctIndex].wordId, q.wordId);
  }
});
test('a first session picks 5 new words from the recommended lesson and 5 questions', () => {
  const state = P.createInitialProgress();
  const plan = planSession(state, content, { now: T0 });
  assert.equal(plan.newIds.length, 5);
  assert.equal(plan.reviewIds.length, 0);
  assert.equal(plan.lessonId, content.recommendedLessonOrder[0]);
  assert.equal(plan.questions.length, 5);
});
test('due words are reviewed, struggling ones first', () => {
  let state = P.createInitialProgress();
  const [a, b] = content.vocabulary;
  state = P.recordAnswer(state, { wordId: a.id, correct: true }, T0);
  state = P.recordAnswer(state, { wordId: b.id, correct: true }, T0);
  state = P.recordAnswer(state, { wordId: b.id, correct: true }, T0 + 11 * MINUTE_MS); // b → box 2
  state = P.recordAnswer(state, { wordId: b.id, correct: false }, T0 + 2 * DAY_MS); // b lapses
  const queue = P.getReviewQueue(state, content.vocabulary, T0 + 3 * DAY_MS);
  assert.deepEqual(queue.map((w) => w.id), [b.id, a.id]);
});
test('session timer is timestamp-based and pause excludes paused time', () => {
  const plan = planSession(P.createInitialProgress(), content, { now: T0 });
  let s = createActiveSession(plan, T0);
  assert.equal(elapsedSeconds(s, T0 + 30000), 30);
  s = pauseSession(s, T0 + 30000);
  assert.equal(elapsedSeconds(s, T0 + 600000), 30);
  s = resumeSession(s, T0 + 600000);
  assert.equal(elapsedSeconds(s, T0 + 610000), 40);
});
test('stats reflect real interactions only', () => {
  let state = P.createInitialProgress();
  let stats = P.getStats(state, content, T0);
  assert.equal(stats.counts.learned, 0);
  assert.equal(stats.quizAccuracy, null);
  assert.equal(stats.streak.current, 0);
  state = P.markIntroduced(state, [content.vocabulary[0].id], T0);
  assert.equal(P.getStats(state, content, T0).counts.learned, 0, 'introduced words are not "learned"');
  state = P.recordAnswer(state, { wordId: content.vocabulary[0].id, correct: true }, T0);
  state = P.recordAnswer(state, { wordId: content.vocabulary[1].id, correct: false }, T0);
  state = P.recordSession(state, { id: 'x', durationSeconds: 290, score: 1, total: 2, newWords: 5, reviewed: 0 }, T0);
  stats = P.getStats(state, content, T0);
  assert.equal(stats.counts.learned, 1, 'a word answered wrong is not learned');
  assert.equal(stats.counts.revision, 1, 'a word answered wrong needs revision');
  assert.equal(stats.quizAccuracy, 0.5);
  assert.equal(stats.streak.current, 1);
  assert.equal(stats.sessionsCompleted, 1);
  assert.equal(stats.week.at(-1).minutes, 4.8);
});
test('lesson completion requires a passing score', () => {
  let state = P.createInitialProgress();
  state = P.recordLesson(state, 'social-greetings', { score: 2, total: 5, seconds: 100 }, T0);
  assert.equal(P.isLessonComplete(state, 'social-greetings'), false);
  state = P.recordLesson(state, 'social-greetings', { score: 4, total: 5, seconds: 100 }, T0);
  assert.equal(P.isLessonComplete(state, 'social-greetings'), true);
  assert.equal(P.nextRecommendedLesson(state, content).id, content.recommendedLessonOrder[1]);
});
test('older saved data is normalised safely', () => {
  const n = P.normalizeProgress({ words: { x: { box: 1 } }, settings: { dailyGoalMinutes: 10 } });
  assert.equal(n.settings.dailyGoalMinutes, 10);
  assert.equal(n.settings.showTransliteration, true);
  assert.deepEqual(n.sessions, []);
  assert.deepEqual(P.normalizeProgress('garbage'), P.createInitialProgress());
});


/* ---------------- alphabet, grammar, verbs, reading ---------------- */
test('alphabet has all 33 letters in order, each with a real example', () => {
  const order = 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя';
  assert.equal(content.alphabet.length, 33);
  assert.equal(content.alphabet.map((l) => l.lower).join(''), order);
  for (const l of content.alphabet) {
    assert.equal(l.upper.toLowerCase(), l.lower, l.upper);
    for (const f of ['name', 'sound', 'ipa', 'type']) assert.ok(l[f], `${l.lower}: missing ${f}`);
    assert.ok(content.letterTypes[l.type], l.lower);
    const word = stripStress(l.example.stressed).toLowerCase();
    if (['ъ', 'ы', 'ь'].includes(l.lower)) assert.ok(word.includes(l.lower), `${l.lower}: example must contain the letter`);
    else assert.ok(word.startsWith(l.lower), `${l.lower}: example must start with the letter`);
  }
});
test('every Tatoeba sentence is attributed and every reference resolves', () => {
  for (const s of content.sentences) {
    assert.ok(s.id && s.owner && s.enId && s.enOwner && s.license === 'CC BY 2.0 FR', `sentence ${s.id}: incomplete attribution`);
    assert.ok(/[А-Яа-яЁё]/.test(s.ru) && s.en, `sentence ${s.id}: text missing`);
  }
  const used = [
    ...content.grammar.lessons.flatMap((l) => [...l.sections.flatMap((s) => s.examples || []), ...l.exercises.map((e) => e.source).filter(Boolean)]),
    ...content.reading.passages.flatMap((p) => p.sentenceIds),
    ...Object.values(content.verbs).flatMap((v) => v.tatoeba || []),
  ];
  for (const id of used) assert.ok(content.sentencesById.has(id), `unknown sentence ${id}`);
});
test('grammar exercises: the answer matches the Tatoeba sentence it is based on', () => {
  for (const l of content.grammar.lessons) {
    assert.ok(l.exercises.length >= 3, l.id);
    for (const ex of l.exercises) {
      assert.ok(ex.options.length >= 2 && ex.options.every(Boolean), `${l.id}: bad options in "${ex.prompt}"`);
      assert.equal(new Set(ex.options).size, ex.options.length, `${l.id}: duplicate options in "${ex.prompt}"`);
      if (ex.ru && ex.ru.includes('___') && ex.source) {
        const filled = stripStress(ex.ru.replace('___', ex.options[0])).toLowerCase();
        const original = content.sentencesById.get(ex.source).ru.toLowerCase();
        assert.equal(filled, original, `${l.id}: "${ex.ru}" + "${ex.options[0]}" does not match Tatoeba #${ex.source}`);
      }
    }
  }
});
test('declension tables are complete', () => {
  const { nouns, adjectives } = content.declensions;
  for (const [w, n] of Object.entries(nouns)) {
    for (const c of ['nom', 'gen', 'dat', 'acc', 'ins', 'pre']) {
      assert.ok(n.singular[c], `${w}: missing singular ${c}`);
      if (n.plural) assert.ok(n.plural[c], `${w}: missing plural ${c}`);
    }
  }
  for (const [w, a] of Object.entries(adjectives)) for (const g of ['m', 'f', 'n', 'pl']) for (const c of ['nom', 'gen', 'dat', 'acc', 'ins', 'pre']) assert.ok(a[g][c], `${w}: missing ${g} ${c}`);
});
test('verb data: groups match the ты ending and every verb links to a source', () => {
  for (const [key, v] of Object.entries(content.verbs)) {
    const forms = v.present && v.present[0] !== v.present[1] ? v.present : v.future;
    const ty = stripStress(forms[1]);
    if (v.group === 'I') assert.ok(/[её]шь$/.test(ty), `${key}: group I but ты ${ty}`);
    if (v.group === 'II') assert.ok(/ишь$/.test(ty), `${key}: group II but ты ${ty}`);
    assert.ok(v.examples?.length || v.tatoeba?.length, `${key}: no example`);
  }
});
test('reading: every word in every passage has a gloss', () => {
  for (const p of content.reading.passages) {
    for (const id of p.sentenceIds) {
      for (const t of tokenize(content.sentencesById.get(id).ru).filter((x) => x.word)) {
        const gl = glossFor(t.key, id);
        assert.ok(gl && gl.lemma && gl.en && gl.pos && gl.form, `${p.id}: no gloss for "${t.text}" in #${id}`);
      }
    }
    for (const k of p.vocab) assert.ok(glossFor(k), `${p.id}: vocab "${k}" has no gloss`);
    assert.ok(p.questions.length >= 3, p.id);
  }
  for (const level of ['A1', 'A2', 'B1']) assert.ok(content.reading.passages.some((p) => p.level === level), level);
});
test('exercise builders return valid multiple-choice questions', () => {
  const check = (qs, label) => {
    assert.ok(qs.length > 0, label);
    for (const q of qs) {
      assert.ok(q.options.length >= 2, `${label}: too few options`);
      assert.equal(new Set(q.options.map((o) => o.text)).size, q.options.length, `${label}: duplicate options`);
      assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length, `${label}: bad correctIndex`);
    }
  };
  for (const mode of Object.keys(ALPHABET_MODES)) for (let i = 0; i < 5; i += 1) check(buildAlphabetQuiz(content.alphabet, mode), `alphabet:${mode}`);
  for (const mode of Object.keys(VERB_MODES)) for (let i = 0; i < 5; i += 1) check(buildVerbQuiz(content.verbs, mode, { futureForms }), `verbs:${mode}`);
  for (const l of content.grammar.lessons) {
    const qs = buildGrammarQuiz(l);
    check(qs, `grammar:${l.id}`);
    qs.forEach((q, i) => assert.ok(l.exercises.some((ex) => ex.options[0] === q.options[q.correctIndex].text), `grammar:${l.id} q${i}: wrong answer key`));
  }
  for (const p of content.reading.passages) {
    const qs = buildReadingQuiz(p);
    check(qs, `reading:${p.id}`);
    qs.forEach((q, i) => assert.equal(q.options[q.correctIndex].text, p.questions[i].options[0], `reading:${p.id}: wrong answer key`));
  }
});
test('practice results are saved, need a passing score, and survive normalisation', () => {
  let state = P.createInitialProgress();
  assert.equal(state.settings.soundEffects, true);
  state = P.recordPractice(state, 'grammar:case-pre', { score: 2, total: 5, seconds: 60 }, T0);
  assert.equal(P.isPracticeComplete(state, 'grammar:case-pre'), false);
  state = P.recordPractice(state, 'grammar:case-pre', { score: 5, total: 5, seconds: 60 }, T0);
  assert.equal(P.isPracticeComplete(state, 'grammar:case-pre'), true);
  assert.equal(state.practice['grammar:case-pre'].bestScore, 5);
  state = P.recordReadingLookup(state, 'a1-about-me', 'зовут', T0);
  const again = P.recordReadingLookup(state, 'a1-about-me', 'зовут', T0 + 1);
  assert.equal(again, state, 'repeat lookups do not change state');
  const restored = P.normalizeProgress(JSON.parse(JSON.stringify(state)));
  assert.equal(restored.practice['grammar:case-pre'].bestScore, 5);
  assert.ok(restored.readingWords['a1-about-me'].зовут);
  const old = P.normalizeProgress({ words: {}, settings: { dailyGoalMinutes: 10 } });
  assert.deepEqual(old.practice, {});
  assert.equal(old.settings.soundEffects, true, 'older saves get the sound setting');
  const f = P.foundationStats(restored, content);
  assert.equal(f.find((x) => x.id === 'grammar').done, 1);
});

/* ---------------- report ---------------- */
for (const { name, err } of failures) console.error(`✗ ${name}\n  ${err.message}\n`);
console.log(`${passed} passed, ${failures.length} failed`);
console.log(`Content: ${content.vocabulary.length} words, ${content.lessons.length} lessons, ${Object.keys(content.verbs).length} verbs, ${content.conversations.length} conversations, ${content.listening.length} listening items, ${content.alphabet.length} letters, ${content.grammar.lessons.length} grammar lessons, ${content.reading.passages.length} reading texts, ${content.sentences.length} Tatoeba sentences`);
process.exit(failures.length ? 1 : 0);
