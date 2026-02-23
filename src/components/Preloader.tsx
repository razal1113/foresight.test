import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
  stocksReady: boolean;
}

const Preloader = ({ onComplete, stocksReady }: PreloaderProps) => {
  const [visible, setVisible] = useState(true);
  const [dots, setDots] = useState('.');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '.' : prev + '.');
    }, 400);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setVisible(false);
    }, 2000);

    if (stocksReady) {
      // Give a brief moment after stocks resolve for polish
      setTimeout(() => setVisible(false), 600);
    }

    return () => clearTimeout(timeout);
  }, [stocksReady]);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
          style={{ background: 'var(--bg)' }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.img
            src="/logo.png"
            alt="Foresight"
            className="mb-8"
            style={{ height: 'clamp(3rem, 6vw, 5rem)', objectFit: 'contain' }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
          />

          <motion.div
            className="relative w-60 h-[1px] mb-6 overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.06)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.2 }}
          >
            <div className="preloader-beam" />
          </motion.div>

          <motion.p
            className="font-mono text-xs tracking-[0.06em]"
            style={{ color: 'var(--text-2)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, letterSpacing: '0.16em' }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            Aggregating Financial Intelligence{dots}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
