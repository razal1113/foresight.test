import type { StockData } from '@/lib/stocks';

interface StockStripProps {
  stocks: StockData[];
  isDelayed: boolean;
}

const StockStrip = ({ stocks, isDelayed }: StockStripProps) => {
  const formatPrice = (price: number) => Math.round(price).toLocaleString() + 'p';
  const formatTime = (date: Date) =>
    date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'GMT' }) + ' GMT';

  return (
    <div
      className="fixed top-[56px] left-0 right-0 z-40 glass-panel glass-no-hover-ray"
      style={{
        height: 44,
        borderRadius: 0,
        borderTop: 'none',
        borderLeft: 'none',
        borderRight: 'none',
        boxShadow: 'none',
      }}
    >
      <div className="max-w-[1400px] mx-auto h-full flex items-center px-6 gap-6 overflow-hidden">
        <div className="flex items-center gap-2 shrink-0">
          {isDelayed ? (
            <span className="font-mono text-[0.60rem] tracking-[0.1em]" style={{ color: 'var(--down)' }}>⚠ DELAYED</span>
          ) : (
            <>
              <span className="live-pulse" />
              <span className="font-mono text-[0.60rem] tracking-[0.1em] uppercase" style={{ color: 'var(--up)' }}>LIVE</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-6 font-mono text-[0.70rem] tracking-[0.08em] overflow-x-auto" style={{ color: 'var(--text-1)' }}>
          {stocks.map((stock) => (
            <div key={stock.symbol} className="flex items-center gap-2 shrink-0">
              <span style={{ color: 'var(--text-2)' }}>{stock.symbol}</span>
              <span>{formatPrice(stock.price)}</span>
              <span style={{ color: stock.change >= 0 ? 'var(--up)' : 'var(--down)' }}>
                {stock.change >= 0 ? '↑' : '↓'} {stock.changePct >= 0 ? '+' : ''}{stock.changePct.toFixed(2)}%
              </span>
            </div>
          ))}
          <span className="shrink-0" style={{ color: 'var(--text-3)' }}>|</span>
          <span className="shrink-0" style={{ color: 'var(--text-3)' }}>
            Last updated {stocks[0] && formatTime(stocks[0].updatedAt)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default StockStrip;
