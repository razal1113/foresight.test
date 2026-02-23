const Footer = () => {
  return (
    <footer className="py-12" style={{ background: 'var(--deep)', borderTop: '1px solid var(--glass-border)' }}>
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3
              className="font-display font-bold tracking-[0.08em] mb-2"
              style={{ fontSize: '1rem', color: 'var(--text-1)' }}
            >
              FORESIGHT<span style={{ color: 'var(--gold)' }}>·</span>
            </h3>
            <p className="font-mono text-[0.60rem] tracking-[0.1em]" style={{ color: 'var(--text-3)' }}>
              Where Georgian capital meets global intelligence.
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2">
            <p className="font-mono text-[0.58rem] tracking-[0.08em]" style={{ color: 'var(--text-3)' }}>
              DATA: Yahoo Finance · Reuters · CNBC · Georgia Today
            </p>
            <p className="font-mono text-[0.58rem] tracking-[0.08em]" style={{ color: 'var(--text-3)' }}>
              Market data may be delayed. Not financial advice.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
