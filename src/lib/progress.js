/**
 * Progress state: pure functions only (no React, no storage), so they can be unit-tested
 * and later mirrored by Django models (words → UserWordProgress, sessions → StudySession, …).
 */
import * as srs from './srs.js';
import { dateKey, lastNDays, computeStreak } from './dates.js';

export const PROGRESS_VERSION = 1;
const MAX_SESSIONS = 200;
const MAX_ACTIVITY_SECONDS_PER_EVENT = 20 * 60;

export function createInitialProgress() {
  return {
    version: PROGRESS_VERSION,
    profile: { name: '' },
    settings: {
      language: 'ru',
      dailyGoalMinutes: 5,
      speechRate: 0.85,
      voiceURI: null,
      showTransliteration: true,
      soundEffects: true,
    },
    words: {},
    lessons: {},
    conversations: {},
    practice: {},
    readingWords: {},
    totals: { quizAnswers: 0, quizCorrect: 0, listeningAnswers: 0, listeningCorrect: 0 },
    activity: {},
    sessions: [],
  };
}

/** Merge stored data onto defaults so older saves gain new fields safely. */
export function normalizeProgress(raw) {
  const base = createInitialProgress();
  if (!raw || typeof raw !== 'object') return base;
  return {
    ...base,
    ...raw,
    version: PROGRESS_VERSION,
    profile: { ...base.profile, ...(raw.profile || {}) },
    settings: { ...base.settings, ...(raw.settings || {}) },
    totals: { ...base.totals, ...(raw.totals || {}) },
    words: raw.words && typeof raw.words === 'object' ? raw.words : {},
    lessons: raw.lessons && typeof raw.lessons === 'object' ? raw.lessons : {},
    conversations: raw.conversations && typeof raw.conversations === 'object' ? raw.conversations : {},
    practice: raw.practice && typeof raw.practice === 'object' ? raw.practice : {},
    readingWords: raw.readingWords && typeof raw.readingWords === 'object' ? raw.readingWords : {},
    activity: raw.activity && typeof raw.activity === 'object' ? raw.activity : {},
    sessions: Array.isArray(raw.sessions) ? raw.sessions : [],
  };
}

function bumpActivity(state, now, changes) {
  const key = dateKey(now);
  const day = { seconds: 0, reviews: 0, answers: 0, correct: 0, sessions: 0, lessons: 0, ...(state.activity[key] || {}) };
  for (const [field, inc] of Object.entries(changes)) day[field] = (day[field] || 0) + inc;
  return { ...state.activity, [key]: day };
}

export function markIntroduced(state, wordIds, now) {
  const words = { ...state.words };
  for (const id of wordIds) words[id] = srs.introduce(words[id], now);
  return { ...state, words };
}

/** Self-assessed review (flashcards): 'good' or 'again'. */
export function recordReview(state, wordId, grade, now) {
  return {
    ...state,
    words: { ...state.words, [wordId]: srs.review(state.words[wordId], grade, now) },
    activity: bumpActivity(state, now, { reviews: 1 }),
  };
}

/** A graded answer. kind: 'quiz' | 'listening'. If wordId is given the word's schedule is updated. */
export function recordAnswer(state, { wordId = null, correct, kind = 'quiz' }, now) {
  const totals = { ...state.totals };
  if (kind === 'listening') {
    totals.listeningAnswers += 1;
    if (correct) totals.listeningCorrect += 1;
  } else {
    totals.quizAnswers += 1;
    if (correct) totals.quizCorrect += 1;
  }
  const words = wordId ? { ...state.words, [wordId]: srs.review(state.words[wordId], correct ? 'good' : 'again', now) } : state.words;
  return { ...state, totals, words, activity: bumpActivity(state, now, { answers: 1, correct: correct ? 1 : 0 }) };
}

export function addStudyTime(state, seconds, now) {
  const s = Math.min(MAX_ACTIVITY_SECONDS_PER_EVENT, Math.max(0, Math.round(seconds)));
  if (!s) return state;
  return { ...state, activity: bumpActivity(state, now, { seconds: s }) };
}

export const LESSON_PASS_RATIO = 0.6;

export function recordLesson(state, lessonId, { score, total, seconds }, now) {
  const prev = state.lessons[lessonId] || { attempts: 0, bestScore: 0, completedAt: null };
  const passed = total > 0 && score / total >= LESSON_PASS_RATIO;
  const next = {
    ...prev,
    attempts: prev.attempts + 1,
    lastScore: score,
    total,
    bestScore: Math.max(prev.bestScore, score),
    completedAt: prev.completedAt || (passed ? now : null),
    lastAttemptAt: now,
    lastPassed: passed,
  };
  const withTime = addStudyTime(state, seconds, now);
  return { ...withTime, lessons: { ...state.lessons, [lessonId]: next }, activity: bumpActivity(withTime, now, { lessons: 1 }) };
}

export function recordConversation(state, id, { score, total, seconds }, now) {
  const prev = state.conversations[id] || { attempts: 0, bestScore: 0, completedAt: null };
  const next = { attempts: prev.attempts + 1, lastScore: score, total, bestScore: Math.max(prev.bestScore, score), completedAt: prev.completedAt || now, lastAttemptAt: now };
  const withTime = addStudyTime(state, seconds, now);
  return { ...withTime, conversations: { ...state.conversations, [id]: next } };
}

/**
 * Result of an exercise set in the alphabet, grammar, conjugation or reading sections.
 * key examples: 'alphabet:sounds', 'grammar:case-genitive', 'verbs:present', 'reading:a1-about-me'.
 */
export function recordPractice(state, key, { score, total, seconds }, now) {
  const prev = state.practice[key] || { attempts: 0, bestScore: 0, completedAt: null };
  const passed = total > 0 && score / total >= LESSON_PASS_RATIO;
  const next = {
    attempts: prev.attempts + 1,
    lastScore: score,
    total,
    bestScore: Math.max(prev.bestScore, score),
    completedAt: prev.completedAt || (passed ? now : null),
    lastAttemptAt: now,
  };
  const withTime = addStudyTime(state, seconds, now);
  return { ...withTime, practice: { ...state.practice, [key]: next } };
}

/** Marks a word looked up in a reading passage (keyed by passage id + token key). */
export function recordReadingLookup(state, passageId, tokenKey, now) {
  const forPassage = { ...(state.readingWords[passageId] || {}) };
  if (forPassage[tokenKey]) return state;
  forPassage[tokenKey] = now;
  return { ...state, readingWords: { ...state.readingWords, [passageId]: forPassage } };
}

export function isPracticeComplete(state, key) {
  return Boolean(state.practice[key]?.completedAt);
}

export function recordSession(state, summary, now) {
  const entry = { ...summary, endedAt: now };
  const withTime = addStudyTime(state, summary.durationSeconds, now);
  return {
    ...withTime,
    sessions: [entry, ...state.sessions].slice(0, MAX_SESSIONS),
    activity: bumpActivity(withTime, now, { sessions: 1 }),
  };
}

/* ---------- selectors ---------- */

export function isActiveDay(day) {
  return Boolean(day && (day.reviews > 0 || day.answers > 0 || day.sessions > 0 || day.seconds >= 60));
}

const LEVELS = [
  { min: 0, name: 'Starter' },
  { min: 20, name: 'Beginner I' },
  { min: 60, name: 'Beginner II' },
  { min: 120, name: 'Elementary' },
  { min: 200, name: 'Confident traveller' },
];

export function levelFor(learned) {
  let index = 0;
  LEVELS.forEach((l, i) => { if (learned >= l.min) index = i; });
  const next = LEVELS[index + 1] || null;
  const current = LEVELS[index];
  const progress = next ? (learned - current.min) / (next.min - current.min) : 1;
  return { name: current.name, next: next ? next.name : null, toNext: next ? next.min - learned : 0, progress };
}

export function wordCounts(state, vocabulary, now = Date.now()) {
  const counts = { total: vocabulary.length, new: 0, introduced: 0, learning: 0, mastered: 0, due: 0, revision: 0 };
  for (const w of vocabulary) {
    const card = state.words[w.id];
    counts[srs.cardStatus(card)] += 1;
    if (srs.isDue(card, now)) counts.due += 1;
    if (srs.needsRevision(card)) counts.revision += 1;
  }
  counts.learned = counts.learning + counts.mastered;
  return counts;
}

/** Due words first (most lapses, then most overdue), then struggling words that are not yet due. */
export function getReviewQueue(state, vocabulary, now = Date.now(), limit = 20) {
  const learned = vocabulary.filter((w) => state.words[w.id]?.box > 0);
  const due = learned
    .filter((w) => srs.isDue(state.words[w.id], now))
    .sort((a, b) => {
      const ca = state.words[a.id];
      const cb = state.words[b.id];
      return cb.lapses - ca.lapses || ca.due - cb.due;
    });
  return due.slice(0, limit);
}

export function isLessonComplete(state, lessonId) {
  return Boolean(state.lessons[lessonId]?.completedAt);
}

export function nextRecommendedLesson(state, content) {
  const byId = new Map(content.lessons.map((l) => [l.id, l]));
  for (const id of content.recommendedLessonOrder) {
    if (!isLessonComplete(state, id)) return byId.get(id);
  }
  return null;
}

export function minutesOn(state, key) {
  return Math.round((state.activity[key]?.seconds || 0) / 60);
}

export function getStats(state, content, now = Date.now()) {
  const counts = wordCounts(state, content.vocabulary, now);
  const activeKeys = Object.entries(state.activity).filter(([, d]) => isActiveDay(d)).map(([k]) => k);
  const streak = computeStreak(activeKeys, now);
  const week = lastNDays(7, now).map((key) => ({
    key,
    minutes: Math.round(((state.activity[key]?.seconds || 0) / 60) * 10) / 10,
    answers: state.activity[key]?.answers || 0,
    reviews: state.activity[key]?.reviews || 0,
  }));
  const todayKey = dateKey(now);
  const todaySeconds = state.activity[todayKey]?.seconds || 0;
  const lessonsCompleted = content.lessons.filter((l) => isLessonComplete(state, l.id)).length;
  const categories = content.categories.map((c) => {
    const words = content.vocabulary.filter((w) => w.category === c.id);
    const learned = words.filter((w) => srs.isLearned(state.words[w.id])).length;
    const mastered = words.filter((w) => (state.words[w.id]?.box || 0) >= srs.MASTERED_BOX).length;
    const lessonsDone = c.lessonIds.filter((id) => isLessonComplete(state, id)).length;
    return { ...c, total: words.length, learned, mastered, lessonsDone, lessonsTotal: c.lessonIds.length, complete: lessonsDone === c.lessonIds.length };
  });
  const totalSeconds = Object.values(state.activity).reduce((s, d) => s + (d.seconds || 0), 0);
  const { quizAnswers, quizCorrect, listeningAnswers, listeningCorrect } = state.totals;
  return {
    counts,
    level: levelFor(counts.learned),
    streak,
    week,
    todayMinutes: Math.round((todaySeconds / 60) * 10) / 10,
    goalMinutes: state.settings.dailyGoalMinutes,
    goalProgress: Math.min(1, todaySeconds / 60 / state.settings.dailyGoalMinutes),
    lessonsCompleted,
    lessonsTotal: content.lessons.length,
    categories,
    categoriesCompleted: categories.filter((c) => c.complete).length,
    quizAccuracy: quizAnswers ? quizCorrect / quizAnswers : null,
    quizAnswers,
    listeningAccuracy: listeningAnswers ? listeningCorrect / listeningAnswers : null,
    listeningAnswers,
    totalMinutes: Math.round(totalSeconds / 60),
    sessionsCompleted: state.sessions.length,
  };
}

/** Completion of the alphabet, grammar, verb and reading sections (practice results). */
export const ALPHABET_PRACTICE_MODES = ['sound', 'letter', 'read', 'lookalike'];
export const VERB_PRACTICE_MODES = ['present', 'past', 'future', 'aspect', 'group'];

export function foundationStats(state, content) {
  const count = (keys) => keys.filter((k) => isPracticeComplete(state, k)).length;
  const sections = [
    { id: 'alphabet', title: 'Alphabet', to: '/alphabet', keys: ALPHABET_PRACTICE_MODES.map((m) => `alphabet:${m}`), unit: 'exercise types', detail: `${content.alphabet.length} letters` },
    { id: 'grammar', title: 'Grammar', to: '/grammar', keys: content.grammar.lessons.map((l) => `grammar:${l.id}`), unit: 'lessons', detail: 'cases, nouns, pronouns, adjectives, prepositions' },
    { id: 'verbs', title: 'Verbs', to: '/verbs', keys: VERB_PRACTICE_MODES.map((m) => `verbs:${m}`), unit: 'exercise types', detail: `${Object.keys(content.verbs).length} verbs with full tables` },
    { id: 'reading', title: 'Reading', to: '/reading', keys: content.reading.passages.map((p) => `reading:${p.id}`), unit: 'texts', detail: 'A1, A2 and B1 texts' },
  ];
  return sections.map(({ keys, ...s }) => ({ ...s, done: count(keys), total: keys.length }));
}
