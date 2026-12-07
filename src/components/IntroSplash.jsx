import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import logoImg from '../assets/kadokata-logo.png';

const FULL_TEXT = 'Untuk yang belum sempat terucap...';
const HIGHLIGHT_START = 'Untuk yang belum sempat '.length;
const HIGHLIGHT_END = 'Untuk yang belum sempat terucap'.length;

export default function IntroSplash() {
  const [phase, setPhase] = useState(() => {
    if (typeof window !== 'undefined') {
      const reduced = window.matchMedia?.(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      if (reduced) return 'done';
    }
    return 'quote'; // 'quote' -> 'logo' -> 'done'
  });

  const [charCount, setCharCount] = useState(0);

  useEffect(() => {
    if (phase === 'done') return;

    const typingInterval = setInterval(() => {
      setCharCount((prev) => {
        if (prev >= FULL_TEXT.length) {
          clearInterval(typingInterval);
          return prev;
        }
        return prev + 1;
      });
    }, 52);

    // 34 chars * 52ms ≈ 1768ms typing + ~1000ms hold = 2800ms
    const t1 = setTimeout(() => setPhase('logo'), 2800);
    const t2 = setTimeout(() => setPhase('done'), 4000);

    return () => {
      clearInterval(typingInterval);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  const typed = FULL_TEXT.slice(0, charCount);
  const beforeHighlight = typed.slice(0, HIGHLIGHT_START);
  const highlightPart = typed.slice(HIGHLIGHT_START, HIGHLIGHT_END);
  const afterHighlight = typed.slice(HIGHLIGHT_END);

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="intro-splash"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F1ECEA] px-6 text-center"
        >
          <AnimatePresence mode="wait">
            {phase === 'quote' ? (
              <motion.p
                key="story-quote"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="font-serif-editorial text-2xl font-semibold tracking-[-0.01em] text-[#1F2430] italic sm:text-3xl"
              >
                {beforeHighlight}
                <span className="text-[#7D1827]">{highlightPart}</span>
                {afterHighlight}
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.75, repeat: Infinity }}
                  className="ml-0.5 inline-block font-normal not-italic text-[#7D1827]"
                >
                  |
                </motion.span>
              </motion.p>
            ) : (
              <motion.div
                key="story-logo"
                initial={{ opacity: 0, scale: 0.92, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center"
              >
                <img
                  src={logoImg}
                  alt="KadoKata"
                  className="h-12 w-auto object-contain sm:h-14"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
