import { useState, useEffect } from 'react';
import { fetchWebDevCurriculum } from '../services/curriculumApi';

/** Optional: fetch curriculum metadata from freeCodeCamp to show "Powered by" or sync structure */
export function useCurriculum() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [fetched, setFetched] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetchWebDevCurriculum()
      .then(() => {
        if (!cancelled) setFetched(true);
      })
      .catch((e) => {
        if (!cancelled) setError(e instanceof Error ? e.message : 'Failed to load curriculum');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return { loading, error, fetched };
}
