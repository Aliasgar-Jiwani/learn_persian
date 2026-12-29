import { useState, useCallback } from 'react';

const STORAGE_KEY = 'learnpersian_progress';

export const SECTIONS = ['vocabulary', 'patterns', 'reading', 'exercises', 'summary'];

/** First unfinished section of a lesson, or null when the lesson is complete. */
export function nextSection(chapterProgress) {
  return SECTIONS.find(s => !chapterProgress?.[s]) || null;
}

/** Everything saved so far, plus where the learner should go next. */
export function getJourney(chapters) {
  const all = loadProgress();
  const done = chapters.reduce((n, c) => n + SECTIONS.filter(s => all[c.id]?.[s]).length, 0);
  const inProgress = chapters.filter(c => SECTIONS.some(s => all[c.id]?.[s]) && nextSection(all[c.id]));
  const current = inProgress[0] || chapters.find(c => nextSection(all[c.id])) || null;
  return {
    done,
    total: chapters.length * SECTIONS.length,
    current,
    section: current ? nextSection(all[current.id]) : null,
  };
}

function loadProgress() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Storage full or not available
  }
}

export function useProgress(chapterId) {
  const [progress, setProgress] = useState(() => loadProgress());

  const chapterProgress = progress[chapterId] || {
    vocabulary: false,
    patterns: false,
    reading: false,
    exercises: false,
    summary: false,
    exerciseScores: {},
  };

  const markComplete = useCallback((section) => {
    setProgress(prev => {
      const updated = {
        ...prev,
        [chapterId]: {
          ...prev[chapterId],
          [section]: true,
        },
      };
      saveProgress(updated);
      return updated;
    });
  }, [chapterId]);

  const saveExerciseScore = useCallback((exerciseId, score) => {
    setProgress(prev => {
      const ch = prev[chapterId] || {};
      const updated = {
        ...prev,
        [chapterId]: {
          ...ch,
          exerciseScores: {
            ...(ch.exerciseScores || {}),
            [exerciseId]: score,
          },
        },
      };
      saveProgress(updated);
      return updated;
    });
  }, [chapterId]);

  const getCompletionPercent = useCallback(() => {
    const completed = SECTIONS.filter(s => chapterProgress[s]).length;
    return Math.round((completed / SECTIONS.length) * 100);
  }, [chapterProgress]);

  return {
    progress: chapterProgress,
    markComplete,
    saveExerciseScore,
    getCompletionPercent,
  };
}
