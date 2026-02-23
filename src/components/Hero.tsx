import { motion } from 'framer-motion';
import { SpiralAnimation } from '@/components/ui/spiral-animation';

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative overflow-hidden min-h-[90vh] flex items-center"
      style={{ background: 'var(--bg)', paddingTop: 80, paddingBottom: 120 }}
    >
      {/* Dynamic Spiral animation background */}
      <SpiralAnimation />

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        {/* Eyebrow */}
        <motion.p
          className="font-mono uppercase tracking-[0.22em] mb-6"
          style={{ fontSize: '0.70rem', color: 'var(--gold)' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          Financial Intelligence Dashboard
        </motion.p>

        {/* Headline */}
        <motion.h1
          className="font-display font-black leading-[0.95] mb-8"
          style={{ fontSize: 'clamp(4rem, 9vw, 8.5rem)', color: 'var(--text-1)' }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          Georgian &amp; Global<br />
          <span className="italic">Markets.</span><br />
          One Surface.
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="font-body font-light max-w-lg mb-16"
          style={{ fontSize: '1.1rem', color: 'var(--text-2)', lineHeight: 1.7 }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          Where Georgian capital meets global intelligence. Real-time data, curated news, one obsessively precise surface.
        </motion.p>

        {/* Scroll indicator */}
        <motion.div
          className="flex flex-col items-start gap-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <span className="font-mono text-[0.60rem] tracking-[0.2em] uppercase" style={{ color: 'var(--text-3)' }}>
            Scroll
          </span>
          <div className="scroll-indicator-line" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
