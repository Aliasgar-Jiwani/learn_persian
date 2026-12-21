import { useState, useEffect } from 'react';
import { getCachedChapterData, loadChapterData } from '../data/chapters';

export function useChapter(id) {
  const cached = getCachedChapterData(id);
  const [loaded, setLoaded] = useState({ id: null, data: null });

  useEffect(() => {
    if (getCachedChapterData(id)) return;

    let cancelled = false;
    loadChapterData(id).then(data => {
      if (!cancelled) setLoaded({ id, data });
    });

    return () => {
      cancelled = true;
    };
  }, [id]);

  return cached ?? (loaded.id === id ? loaded.data : null);
}
