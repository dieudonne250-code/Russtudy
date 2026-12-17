/**
 * Five-minute session planning and timing.
 * The plan (word ids and quiz questions) is fixed when the session starts and saved,
 * so moving between activities, or leaving the page, never reshuffles anything.
 * Time is computed from timestamps, never from a ticking counter, so it cannot reset.
 */
import { getReviewQueue, nextRecommendedLesson } from './progress.js';
import { practiceWeight } from './srs.js';
import { weightedSample, shuffle } from './random.js';
import { buildQuiz } from './quiz.js';

export const SESSION_SECONDS = 300;

export const SESSION_PHASES = [
  { id: 'review', title: 'Review', goal: 'Recall words you have learned before', seconds: 30 },
  { id: 'learn', title: 'Learn', goal: 'Five new Russian expressions', seconds: 120 },
  { id: 'listen', title: 'Listen', goal: 'Hear each expression and say it aloud', seconds: 60 },
  { id: 'quiz', title: 'Quiz', goal: 'Five quick questions', seconds: 60 },
  { id: 'results', title: 'Results', goal: 'See how you did', seconds: 30 },
];

/** Cumulative second at which each phase is suggested to end (30, 150, 210, 270, 300). */
export const PHASE_ENDS = SESSION_PHASES.reduce((acc, p) => [...acc, (acc.at(-1) || 0) + p.seconds], []);

export function pickNewWords(progress, content, count = 5) {
  const byId = new Map(content.vocabulary.map((w) => [w.id, w]));
  const isFresh = (id) => !progress.words[id] || progress.words[id].box === 0;
  const picked = [];
  const recommended = nextRecommendedLesson(progress, content);
  const order = recommended
    ? [recommended.id, ...content.recommendedLessonOrder.filter((id) => id !== recommended.id)]
    : content.recommendedLessonOrder;
  const lessonsById = new Map(content.lessons.map((l) => [l.id, l]));
  for (const lessonId of order) {
    for (const id of lessonsById.get(lessonId).wordIds) {
      if (picked.length >= count) break;
      if (isFresh(id)) picked.push(byId.get(id));
    }
    if (picked.length >= count) break;
  }
  return { words: picked, lesson: recommended };
}

export function planSession(progress, content, { now = Date.now(), allowAudio = true, rng = Math.random } = {}) {
  const pool = content.vocabulary;
  const review = getReviewQueue(progress, pool, now, 5);
  let { words: fresh, lesson } = pickNewWords(progress, content, 5);
  let practiceOnly = false;
  if (fresh.length === 0) {
    // Everything has been introduced: practise the weakest known words instead.
    practiceOnly = true;
    const known = pool.filter((w) => progress.words[w.id]?.box > 0 && !review.includes(w));
    fresh = weightedSample(known, 5, (w) => practiceWeight(progress.words[w.id], now), rng);
  }
  const newSet = fresh.slice(0, 3);
  const reviewSet = weightedSample(review, 2, (w) => practiceWeight(progress.words[w.id], now), rng);
  let quizWords = [...newSet, ...reviewSet];
  const leftovers = shuffle([...fresh, ...review].filter((w) => !quizWords.includes(w)), rng);
  while (quizWords.length < 5 && leftovers.length) quizWords.push(leftovers.shift());
  const questions = buildQuiz(quizWords, pool, { count: 5, allowAudio, rng });
  return {
    reviewIds: review.map((w) => w.id),
    newIds: fresh.map((w) => w.id),
    lessonId: lesson ? lesson.id : null,
    practiceOnly,
    questions,
  };
}

export function createActiveSession(plan, now = Date.now()) {
  return {
    id: `s-${now}`,
    startedAt: now,
    pausedAt: null,
    pausedMs: 0,
    phase: plan.reviewIds.length ? 0 : 1,
    plan,
    reviewGrades: {},
    learnIndex: 0,
    listened: [],
    answers: {},
    finishedAt: null,
    committed: false,
  };
}

export function elapsedSeconds(session, now = Date.now()) {
  if (!session) return 0;
  const end = session.finishedAt || session.pausedAt || now;
  return Math.max(0, (end - session.startedAt - session.pausedMs) / 1000);
}

export function pauseSession(session, now = Date.now()) {
  if (session.pausedAt || session.finishedAt) return session;
  return { ...session, pausedAt: now };
}

export function resumeSession(session, now = Date.now()) {
  if (!session.pausedAt) return session;
  return { ...session, pausedMs: session.pausedMs + (now - session.pausedAt), pausedAt: null };
}

export function quizScore(session) {
  const qs = session.plan.questions;
  const correct = qs.filter((q, i) => session.answers[i] === q.correctIndex).length;
  return { correct, total: qs.length };
}
