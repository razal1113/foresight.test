import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import type { StockData } from '@/lib/stocks';
import Sparkline from './Sparkline';

interface StockCardsProps {
  stocks: StockData[];
}

const CountUp = ({ target, suffix = 'p' }: { target: number; suffix?: string }) => {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    if (animated.current) return;
    animated.current = true;
    const duration = 1400;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // power3.out easing
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target]);

  return (
    <span ref={ref}>
      {value.toLocaleString()}{suffix}
    </span>
  );
};

const StockCards = ({ stocks }: StockCardsProps) => {
  const formatTime = (date: Date) =>
    date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'GMT' });

  return (
    <section id="markets" className="pt-[100px]" style={{ background: 'var(--bg)' }}>
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {stocks.map((stock, i) => {
            const positive = stock.change >= 0;
            return (
              <motion.div
                key={stock.symbol}
                className="glass-panel is-revealed p-6 md:p-8"
                style={{
                  boxShadow: positive
                    ? '0 0 80px rgba(107,168,138,0.08), 0 24px 64px rgba(0,0,0,0.5)'
                    : '0 0 80px rgba(194,107,107,0.08), 0 24px 64px rgba(0,0,0,0.5)',
                }}
                initial={{ opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-[0.68rem] tracking-[0.1em]" style={{ color: 'var(--text-2)' }}>
                      {stock.symbol}
                    </span>
                    <span className="font-mono text-[0.60rem] tracking-[0.1em] px-2 py-0.5" style={{
                      color: 'var(--text-3)',
                      border: '1px solid var(--glass-border)',
                      borderRadius: 2,
                    }}>
                      {stock.exchange}
                    </span>
                  </div>

                  <h2 className="font-display italic font-bold mb-6" style={{ color: 'var(--text-2)', fontSize: '0.95rem' }}>
                    {stock.name}
                  </h2>

                  {/* Price */}
                  <div className="font-display font-black mb-2" style={{
                    fontSize: 'clamp(3.2rem, 5.5vw, 5rem)',
                    color: 'var(--text-1)',
                    lineHeight: 1,
                  }}>
                    <CountUp target={stock.price} />
                  </div>

                  {/* Change */}
                  <div className="font-mono text-sm tracking-[0.06em] mb-6" style={{ color: positive ? 'var(--up)' : 'var(--down)' }}>
                    {positive ? '↑' : '↓'} {positive ? '+' : ''}{Math.round(stock.change)}p&nbsp;&nbsp;&nbsp;
                    {positive ? '+' : ''}{stock.changePct.toFixed(2)}%
                  </div>

                  {/* Sparkline */}
                  <div className="mb-6">
                    <Sparkline data={stock.sparkline} positive={positive} />
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4" style={{ borderTop: '1px solid var(--glass-border)' }}>
                    <div className="flex items-center gap-2">
                      <span className="live-pulse" />
                      <span className="font-mono text-[0.60rem] tracking-[0.1em] uppercase" style={{ color: 'var(--text-3)' }}>
                        {stock.marketState === 'REGULAR' ? 'LIVE' : stock.marketState}
                      </span>
                    </div>
                    <span className="font-mono text-[0.60rem]" style={{ color: 'var(--text-3)' }}>
                      Last updated {formatTime(stock.updatedAt)}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StockCards;
