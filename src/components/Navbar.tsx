import { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [time, setTime] = useState('');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: 'GMT' }) + ' GMT'
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 glass-panel glass-no-hover-ray transition-all duration-300"
      style={{
        height: 56,
        borderRadius: 0,
        borderTop: 'none',
        borderLeft: 'none',
        borderRight: 'none',
        borderBottom: scrolled
          ? '1px solid rgba(255,255,255,0.12)'
          : '1px solid rgba(255,255,255,0.08)',
        background: scrolled ? 'rgba(13,15,17,0.85)' : 'var(--glass)',
        boxShadow: 'none',
      }}
    >
      <div className="max-w-[1400px] mx-auto h-full flex items-center justify-between px-6">
        <img
          src="/logo.png"
          alt="Foresight"
          style={{ height: '40px', objectFit: 'contain' }}
        />

        <div className="hidden md:flex items-center gap-8">
          {['MARKETS', 'INTELLIGENCE', 'ABOUT'].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="font-mono uppercase tracking-[0.22em] transition-colors duration-150 hover:opacity-80"
              style={{ fontSize: '0.62rem', color: 'var(--text-2)' }}
            >
              {link}
            </a>
          ))}
        </div>

        <span
          className="font-mono"
          style={{ fontSize: '0.68rem', color: 'var(--text-2)' }}
        >
          {time}
        </span>
      </div>
    </nav>
  );
};

export default Navbar;
