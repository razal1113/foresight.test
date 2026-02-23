import { useState } from 'react';
import Preloader from '@/components/Preloader';
import Navbar from '@/components/Navbar';
import StockStrip from '@/components/StockStrip';
import StockCards from '@/components/StockCards';
import Hero from '@/components/Hero';
import NewsFeed from '@/components/NewsFeed';
import Footer from '@/components/Footer';
import { useStockData } from '@/hooks/useStockData';
import { useNewsFeed } from '@/hooks/useNewsFeed';

const Index = () => {
  const { stocks, loading: stocksLoading, isDelayed } = useStockData();
  const { articles, loading: newsLoading } = useNewsFeed();
  const [preloaderDone, setPreloaderDone] = useState(false);

  return (
    <>
      <Preloader
        onComplete={() => setPreloaderDone(true)}
        stocksReady={!stocksLoading}
      />

      {preloaderDone && (
        <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
          <Navbar />
          {stocks.length > 0 && <StockStrip stocks={stocks} isDelayed={isDelayed} />}
          {stocks.length > 0 && <StockCards stocks={stocks} />}
          <Hero />
          <NewsFeed articles={articles} loading={newsLoading} />
          <Footer />
        </div>
      )}
    </>
  );
};

export default Index;
