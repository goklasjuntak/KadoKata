import { useMemo } from 'react';
import { motion } from 'framer-motion';

const BULB_COLORS = ['#F43F5E', '#22C55E', '#FBBF24', '#93C5FD', '#FDBA74'];

export default function ChristmasEffects({ showBurst = true }) {
  const snowflakes = useMemo(
    () =>
      Array.from({ length: 36 }, (_, i) => ({
        id: i,
        left: `${(i * 37) % 100}%`,
        size: 4 + (i % 6),
        duration: 7 + (i % 6),
        delay: -((i * 17) % 9),
        drift: (i % 2 === 0 ? 1 : -1) * (18 + (i % 20)),
        isGold: i % 5 === 0,
      })),
    []
  );

  const burstParticles = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => {
        const angle = (i / 26) * Math.PI * 2;
        const dist = 110 + (i % 4) * 55;
        return {
          id: i,
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist - 40,
          rot: (i * 45) % 360,
          color: BULB_COLORS[i % BULB_COLORS.length],
          size: 7 + (i % 5),
        };
      }),
    []
  );

  const bulbs = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        color: BULB_COLORS[i % BULB_COLORS.length],
        delay: (i % 5) * 0.35,
      })),
    []
  );

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Warm Christmas Ambient Bokeh Glows */}
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-rose-700/20 blur-3xl" />
      <div className="absolute top-1/4 -right-24 h-80 w-80 rounded-full bg-amber-500/15 blur-3xl" />
      <div className="absolute bottom-10 left-1/3 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl" />

      {/* Top Twinkling Christmas Fairy Lights */}
      <div className="absolute inset-x-0 top-0 flex justify-between px-4 sm:px-10">
        {bulbs.map((bulb) => (
          <div key={bulb.id} className="flex flex-col items-center">
            <div className="h-3 w-px bg-white/25" />
            <motion.div
              animate={{
                opacity: [0.45, 1, 0.45],
                scale: [0.9, 1.2, 0.9],
              }}
              transition={{
                duration: 2.1,
                delay: bulb.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                backgroundColor: bulb.color,
                boxShadow: `0 0 14px ${bulb.color}`,
              }}
              className="h-2.5 w-2.5 rounded-full"
            />
          </div>
        ))}
      </div>

      {/* Subtle Snowy Pine Forest Silhouette at Bottom */}
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-28 w-full opacity-35 sm:h-40"
      >
        <path
          d="M0 220 L0 165 Q 240 125 480 160 T 960 155 T 1440 170 L 1440 220 Z"
          fill="#07130E"
        />
        {/* Pine tree silhouettes */}
        <g fill="#0A1B14">
          <polygon points="80,175 110,95 140,175" />
          <polygon points="125,180 160,75 195,180" />
          <polygon points="240,175 265,110 290,175" />
          <polygon points="1160,175 1190,90 1220,175" />
          <polygon points="1210,180 1250,65 1290,180" />
          <polygon points="1285,178 1315,105 1345,178" />
          <polygon points="1350,182 1380,95 1410,182" />
        </g>
      </svg>

      {/* Twinkling background stars */}
      <div className="absolute inset-0">
        {[
          ['12%', '18%'],
          ['26%', '12%'],
          ['78%', '15%'],
          ['88%', '28%'],
          ['15%', '62%'],
          ['84%', '66%'],
          ['32%', '74%'],
          ['68%', '78%'],
        ].map(([left, top], idx) => (
          <motion.span
            key={idx}
            animate={{ opacity: [0.25, 0.9, 0.25], scale: [0.85, 1.2, 0.85] }}
            transition={{
              duration: 2.6 + (idx % 3) * 0.7,
              delay: idx * 0.3,
              repeat: Infinity,
            }}
            style={{ left, top }}
            className="absolute text-xs text-amber-200/80"
          >
            ✦
          </motion.span>
        ))}
      </div>

      {/* One-shot Festive Confetti / Sparkle Burst on Card Open */}
      {showBurst && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          {burstParticles.map((p) => (
            <motion.div
              key={p.id}
              initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
              animate={{
                x: p.x,
                y: p.y + 80,
                scale: [0, 1.2, 0.8],
                opacity: [1, 1, 0],
                rotate: p.rot,
              }}
              transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
              style={{
                position: 'absolute',
                width: p.size,
                height: p.size * 0.65,
                borderRadius: '2px',
                backgroundColor: p.color,
              }}
            />
          ))}
        </div>
      )}

      {/* Falling Snowflakes & Warm Gold Sparkles */}
      {snowflakes.map((flake) => (
        <motion.div
          key={flake.id}
          initial={{ y: -20, x: 0, opacity: 0 }}
          animate={{
            y: ['0vh', '105vh'],
            x: [0, flake.drift, 0],
            opacity: [0, 0.9, 0.9, 0],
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
            backgroundColor: flake.isGold ? '#FCD34D' : '#FFFFFF',
            boxShadow: flake.isGold
              ? '0 0 10px rgba(252,211,77,0.75)'
              : '0 0 8px rgba(255,255,255,0.65)',
          }}
        />
      ))}
    </div>
  );
}
