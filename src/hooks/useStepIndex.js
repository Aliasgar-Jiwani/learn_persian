import { useState, useCallback } from 'react';

const STORAGE_KEY = 'learnpersian_position';

function read() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function write(key, index) {
  try {
    const all = read();
    if (index > 0) all[key] = index;
    else delete all[key];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {
    // Storage full or not available
  }
}

/** Like useState for a step number, but it survives leaving the page, so a long word list can be resumed. */
export function useStepIndex(chapterId, section) {
  const key = `${chapterId}:${section}`;
  const [index, setIndexState] = useState(() => read()[key] || 0);

  const setIndex = useCallback((next) => {
    setIndexState(next);
    write(key, next);
  }, [key]);

  const forget = useCallback(() => write(key, 0), [key]);

  return [index, setIndex, forget];
}
