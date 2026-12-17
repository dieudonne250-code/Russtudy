import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import * as P from '../lib/progress.js';
import { getContent, getIndex } from '../content/index.js';
import { loadProgress, saveProgress, resetProgress as resetStored } from '../services/progressRepository.js';

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState(loadProgress);
  const [saveError, setSaveError] = useState(false);

  useEffect(() => {
    setSaveError(!saveProgress(progress));
  }, [progress]);

  const content = getContent(progress.settings.language);
  const index = getIndex(progress.settings.language);

  const apply = useCallback((fn) => setProgress((prev) => fn(prev, Date.now())), []);

  const actions = useMemo(() => ({
    introduce: (ids) => apply((s, now) => P.markIntroduced(s, ids, now)),
    review: (wordId, grade) => apply((s, now) => P.recordReview(s, wordId, grade, now)),
    answer: (payload) => apply((s, now) => P.recordAnswer(s, payload, now)),
    addStudyTime: (seconds) => apply((s, now) => P.addStudyTime(s, seconds, now)),
    completeLesson: (lessonId, result) => apply((s, now) => P.recordLesson(s, lessonId, result, now)),
    completeConversation: (id, result) => apply((s, now) => P.recordConversation(s, id, result, now)),
    completePractice: (key, result) => apply((s, now) => P.recordPractice(s, key, result, now)),
    lookupReadingWord: (passageId, tokenKey) => apply((s, now) => P.recordReadingLookup(s, passageId, tokenKey, now)),
    completeSession: (summary) => apply((s, now) => P.recordSession(s, summary, now)),
    updateSettings: (patch) => apply((s) => ({ ...s, settings: { ...s.settings, ...patch } })),
    updateProfile: (patch) => apply((s) => ({ ...s, profile: { ...s.profile, ...patch } })),
    replaceAll: (next) => setProgress(P.normalizeProgress(next)),
    resetAll: () => setProgress(resetStored()),
  }), [apply]);

  const value = useMemo(() => ({ progress, content, index, actions, saveError }), [progress, content, index, actions, saveError]);
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside <ProgressProvider>');
  return ctx;
}
