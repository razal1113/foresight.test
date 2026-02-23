import { useState, useEffect, useCallback } from 'react';
import { fetchStocks, FALLBACK_STOCKS, type StockData } from '@/lib/stocks';

export function useStockData() {
  const [stocks, setStocks] = useState<StockData[]>(FALLBACK_STOCKS);
  const [loading, setLoading] = useState(true);
  const [isDelayed, setIsDelayed] = useState(false);

  const load = useCallback(async () => {
    try {
      const data = await fetchStocks();
      if (data.length > 0) {
        setStocks(data);
        setIsDelayed(false);
      } else {
        setStocks(FALLBACK_STOCKS);
        setIsDelayed(true);
      }
    } catch {
      setStocks(FALLBACK_STOCKS);
      setIsDelayed(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    const interval = setInterval(load, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, [load]);

  return { stocks, loading, isDelayed };
}
