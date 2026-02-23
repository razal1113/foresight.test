import { useState, useEffect } from 'react';
import { fetchNews, FALLBACK_NEWS, type Article } from '@/lib/news';

export function useNewsFeed() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await fetchNews();
        if (!cancelled) setArticles(data.length > 0 ? data : FALLBACK_NEWS);
      } catch {
        if (!cancelled) setArticles(FALLBACK_NEWS);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  return { articles, loading };
}
