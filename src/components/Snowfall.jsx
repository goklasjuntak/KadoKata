import { useMemo } from 'react';
import { motion } from 'framer-motion';

export default function Snowfall({
  color = '#ffffff',
  count = 28,
  fixed = false,
}) {
  const flakes = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${(i * 37) % 100}%`,
      size: 5 + ((i * 13) % 6),
      duration: 8 + ((i * 19) % 8),
      delay: -((i * 23) % 10),
      drift: (i % 2 === 0 ? 1 : -1) * (15 + (i % 25)),
      opacity: 0.4 + (i % 5) * 0.12,
    }));
  }, [count]);

  return (
    <div
      className={`pointer-events-none inset-0 overflow-hidden ${
        fixed ? 'fixed z-30' : 'absolute'
      }`}
      aria-hidden="true"
    >
      {flakes.map((flake) => (
        <motion.div
          key={flake.id}
          initial={{ y: -20, x: 0, opacity: 0 }}
          animate={{
            y: ['0vh', '105vh'],
            x: [0, flake.drift, 0],
            opacity: [0, flake.opacity, flake.opacity, 0],
          }}
          transition={{
            duration: flake.duration,
            delay: flake.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            left: flake.left,
            width: flake.size,
            height: flake.size,
            borderRadius: '9999px',
            backgroundColor: color,
            border: '1px solid rgba(125, 163, 187, 0.35)',
            boxShadow: `0 2px 6px rgba(31, 36, 48, 0.12), 0 0 8px ${color}`,
          }}
        />
      ))}
    </div>
  );
}
