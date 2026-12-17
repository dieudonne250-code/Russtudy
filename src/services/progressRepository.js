/**
 * Persistence boundary for learner data.
 * Today it uses localStorage. To integrate the Django REST API later, replace these
 * functions with fetch calls (e.g. GET/PUT /api/progress/, POST /api/sessions/) and keep
 * the same return shapes; nothing in the UI needs to change.
 */
import { loadJSON, saveJSON, removeKey } from './storage.js';
import { normalizeProgress, createInitialProgress } from '../lib/progress.js';

const PROGRESS_KEY = 'progress';
const ACTIVE_SESSION_KEY = 'active-session';

export function loadProgress() {
  return normalizeProgress(loadJSON(PROGRESS_KEY));
}

export function saveProgress(progress) {
  return saveJSON(PROGRESS_KEY, progress);
}

export function resetProgress() {
  removeKey(PROGRESS_KEY);
  removeKey(ACTIVE_SESSION_KEY);
  return createInitialProgress();
}

export function loadActiveSession() {
  return loadJSON(ACTIVE_SESSION_KEY);
}

export function saveActiveSession(session) {
  if (session) saveJSON(ACTIVE_SESSION_KEY, session);
  else removeKey(ACTIVE_SESSION_KEY);
}

export function exportProgress(progress) {
  return JSON.stringify({ app: 'RusStudy', exportedAt: new Date().toISOString(), progress }, null, 2);
}

/** Returns normalised progress or throws an Error with a readable message. */
export function parseImport(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('This file is not valid JSON.');
  }
  const progress = data && data.app === 'RusStudy' ? data.progress : null;
  if (!progress || typeof progress !== 'object' || typeof progress.words !== 'object') {
    throw new Error('This file is not a RusStudy progress export.');
  }
  return normalizeProgress(progress);
}
