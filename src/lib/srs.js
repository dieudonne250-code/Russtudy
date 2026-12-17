/**
 * Spaced repetition: a Leitner-style box system.
 *
 *  box 0  – introduced / not yet recalled
 *  box 1  – recalled once; check again in 10 minutes
 *  box 2+ – review after 1, 3, 7, 16, 35 days
 *
 * Key rules:
 *  - Viewing a word never moves it up a box. Only a successful recall does.
 *  - A word only moves up when it is DUE. Correct answers given early are recorded but
 *    do not advance the box, so mastery needs recall spread over time.
 *  - A failed recall ("again") sends the word to box 1 (review soon) and counts a lapse.
 *  - A word counts as learned only after at least one correct recall.
 *    Words with lapses get extra weight when choosing review and quiz items.
 */
import { MINUTE_MS, DAY_MS } from './dates.js';

export const MAX_BOX = 6;
export const MASTERED_BOX = 5;
const INTERVALS = [0, 10 * MINUTE_MS, 1 * DAY_MS, 3 * DAY_MS, 7 * DAY_MS, 16 * DAY_MS, 35 * DAY_MS];

export function newCard(now) {
  return { box: 0, due: now, reps: 0, lapses: 0, correct: 0, attempts: 0, seen: 0, firstSeen: now, lastReviewed: null };
}

export function introduce(card, now) {
  const c = card || newCard(now);
  return { ...c, seen: (c.seen || 0) + 1 };
}

/** grade: 'good' (recalled) | 'again' (forgot / needs revision) */
export function review(card, grade, now) {
  const c = { ...(card || newCard(now)) };
  c.attempts += 1;
  c.lastReviewed = now;
  if (grade === 'again') {
    c.lapses += 1;
    c.box = 1;
    c.due = now + INTERVALS[1];
    return c;
  }
  c.correct += 1;
  const isDue = c.box === 0 || now >= c.due;
  if (isDue) {
    c.box = Math.min(MAX_BOX, c.box + 1);
    c.reps += 1;
    c.due = now + INTERVALS[c.box];
  }
  return c;
}

export function isLearned(card) {
  return Boolean(card && card.correct > 0 && card.box > 0);
}

export function cardStatus(card) {
  if (!card) return 'new';
  if (!isLearned(card)) return card.seen || card.attempts ? 'introduced' : 'new';
  if (card.box >= MASTERED_BOX) return 'mastered';
  return 'learning';
}

export function isDue(card, now) {
  return Boolean(card && card.box > 0 && card.due <= now);
}

export function needsRevision(card) {
  return Boolean(card && card.box > 0 && card.box <= 2 && card.lapses > 0);
}

/** Higher weight = more likely to be chosen for practice. Struggling words come up more often. */
export function practiceWeight(card, now) {
  if (!card) return 1;
  const lapseBoost = 1 + card.lapses * 1.5;
  const boxFactor = 1 / (card.box + 1);
  const dueBoost = isDue(card, now) ? 2 : 1;
  return lapseBoost * boxFactor * dueBoost;
}
