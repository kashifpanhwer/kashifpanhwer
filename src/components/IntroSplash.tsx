import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface IntroSplashProps {
  onComplete?: () => void;
}

export const IntroSplash: React.FC<IntroSplashProps> = ({ onComplete }) => {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Smooth progress counter
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    const timer = setTimeout(() => {
      setLoading(false);
      if (onComplete) onComplete();
    }, 2200);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="intro-splash"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            y: '-100%',
            transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } 
          }}
          className="fixed inset-0 z-[9999] bg-[#e4e5e1] text-neutral-900 flex flex-col justify-between items-center py-12 px-6 select-none overflow-hidden"
        >
          {/* Top subtle badge */}
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[10px] tracking-[0.3em] font-mono text-neutral-500 uppercase"
          >
            Portfolio / 2026
          </motion.div>

          {/* Center Monogram Logo Block - Identical to reference design */}
          <div className="flex items-center justify-center gap-5 sm:gap-8 my-auto">
            {/* Vertical text: KASHIF VISUAL */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex items-center justify-center"
            >
              <span 
                className="font-sansbody text-[10px] sm:text-xs tracking-[0.4em] font-medium text-neutral-800 uppercase"
                style={{
                  writingMode: 'vertical-rl',
                  transform: 'rotate(180deg)'
                }}
              >
                KASHIF VISUAL
              </span>
            </motion.div>

            {/* Vertical Divider line */}
            <motion.div 
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="w-[1px] h-24 sm:h-32 bg-neutral-400/80 origin-center"
            />

            {/* Big KV Monogram with Official Logo */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.4 }}
              className="relative w-24 sm:w-32 h-24 sm:h-32 flex items-center justify-center"
            >
              <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-3xl overflow-hidden shadow-2xl border-2 border-neutral-800 bg-black flex items-center justify-center p-2">
                <img 
                  src="https://i.ibb.co/wNJNftSz/file-000000002b408208bb76d1750b10204c.png" 
                  alt="Kashif Logo" 
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </div>

          {/* Bottom Loading Progress Footer */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col items-center gap-3"
          >
            <div className="flex items-center gap-3 text-neutral-500 text-[10px] sm:text-xs tracking-[0.35em] font-serifheading uppercase">
              <span className="w-6 h-[1px] bg-neutral-400 inline-block"></span>
              <span>LOADING EXPERIENCE</span>
              <span className="w-6 h-[1px] bg-neutral-400 inline-block"></span>
            </div>

            {/* Minimal Progress Bar */}
            <div className="w-36 sm:w-48 h-[2px] bg-neutral-300/80 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-neutral-900 rounded-full"
                style={{ width: `${progress}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
