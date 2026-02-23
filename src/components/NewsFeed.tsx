import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Article } from '@/lib/news';

interface NewsFeedProps {
  articles: Article[];
  loading: boolean;
}

const FILTERS = ['ALL', 'LOCAL', 'GLOBAL', 'BANKING', 'MACRO', 'EQUITIES', 'CRYPTO'] as const;
type Filter = typeof FILTERS[number];

const sectorTagClass: Record<string, string> = {
  banking: 'tag-banking',
  macro: 'tag-macro',
  equities: 'tag-equities',
  crypto: 'tag-crypto',
  general: 'tag-general',
};

function timeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

const NewsFeed = ({ articles, loading }: NewsFeedProps) => {
  const [activeFilter, setActiveFilter] = useState<Filter>('ALL');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    let result = articles;
    if (activeFilter !== 'ALL') {
      const lower = activeFilter.toLowerCase();
      if (lower === 'local' || lower === 'global') {
        result = result.filter(a => a.region === lower);
      } else {
        result = result.filter(a => a.sector === lower);
      }
    }
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(a => a.title.toLowerCase().includes(q) || a.description.toLowerCase().includes(q));
    }
    return result;
  }, [articles, activeFilter, search]);

  if (loading) {
    return (
      <section id="intelligence" className="py-20" style={{ background: 'var(--bg2)' }}>
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="glass-panel h-48 animate-pulse" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="intelligence" className="py-20" style={{ background: 'var(--bg2)' }}>
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        {/* Section title */}
        <motion.h2
          className="font-display font-bold italic mb-10"
          style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.8rem)', color: 'var(--text-1)' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Intelligence Feed
        </motion.h2>

        {/* Filter bar */}
        <div className="glass-panel glass-no-hover-ray p-3 mb-8 flex flex-wrap items-center gap-2" style={{ boxShadow: 'none' }}>
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className="font-mono uppercase tracking-[0.2em] px-3 py-1.5 transition-all duration-150"
              style={{
                fontSize: '0.62rem',
                borderRadius: 2,
                border: activeFilter === f ? '1px solid var(--gold)' : '1px solid transparent',
                color: activeFilter === f ? 'var(--gold)' : 'var(--text-2)',
                background: activeFilter === f ? 'rgba(201,170,113,0.08)' : 'transparent',
              }}
            >
              {f}
            </button>
          ))}
          <div className="ml-auto">
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="font-mono text-[0.68rem] px-3 py-1.5 outline-none"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid var(--glass-border)',
                borderRadius: 2,
                color: 'var(--text-1)',
                width: 160,
              }}
            />
          </div>
        </div>

        {/* News grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((article, i) => (
              <motion.a
                key={article.id}
                href={article.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`glass-panel group overflow-hidden flex flex-col ${article.isFeatured ? 'md:col-span-2 md:row-span-1' : ''}`}
                style={{ textDecoration: 'none' }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                layout
              >
                {/* Image */}
                <div className="relative w-full aspect-video overflow-hidden" style={{ borderTopLeftRadius: 'inherit', borderTopRightRadius: 'inherit' }}>
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(13,15,17,0.7)] to-transparent" />

                  {/* Top row tags placed over the image */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span
                      className={`font-mono text-[0.58rem] uppercase tracking-[0.15em] px-2 py-0.5 border bg-black/40 backdrop-blur-md ${sectorTagClass[article.sector]}`}
                      style={{ borderRadius: 2 }}
                    >
                      {article.sector}
                    </span>
                    <span className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-white/80 bg-black/40 backdrop-blur-md px-2 py-0.5 rounded-[2px]" style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
                      {article.region}
                    </span>
                  </div>
                </div>

                <div className="p-5 flex flex-col justify-between flex-grow">
                  <div className="relative z-10">
                    {/* Source */}
                    <p className="font-mono text-[0.62rem] uppercase tracking-[0.1em] mb-2" style={{ color: 'var(--text-3)' }}>
                      {article.source}
                    </p>

                    {/* Headline */}
                    <h3
                      className="font-display font-bold leading-tight mb-3 transition-colors duration-300 group-hover:text-white"
                      style={{
                        fontSize: article.isFeatured ? 'clamp(1.4rem, 2.6vw, 2rem)' : 'clamp(1.05rem, 1.5vw, 1.2rem)',
                        color: 'var(--text-1)',
                      }}
                    >
                      {article.title}
                    </h3>

                    {/* Description */}
                    <p
                      className="font-body font-light leading-relaxed"
                      style={{
                        fontSize: '0.88rem',
                        color: 'var(--text-2)',
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {article.description}
                    </p>
                  </div>

                  {/* Footer */}
                  <div className="relative z-10 mt-6 pt-3" style={{ borderTop: '1px solid var(--glass-border)' }}>
                    <span className="font-mono text-[0.60rem]" style={{ color: 'var(--text-3)' }}>
                      {timeAgo(article.date)}
                    </span>
                  </div>
                </div>

                {/* Featured bg stat */}
                {article.isFeatured && (
                  <div
                    className="absolute bottom-6 right-6 font-display font-black select-none pointer-events-none"
                    style={{ fontSize: '8rem', color: 'var(--text-1)', opacity: 0.03, lineHeight: 1, zIndex: 0 }}
                  >
                    $
                  </div>
                )}
              </motion.a>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="font-mono text-[0.72rem]" style={{ color: 'var(--text-3)' }}>
              No articles match your criteria.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default NewsFeed;
