import { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';

export default function InteractiveTiltCard({ children, className = '' }) {
  const cardRef = useRef(null);

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacityRaw = useMotionValue(0);

  const springCfg = { stiffness: 260, damping: 22, mass: 0.6 };
  const rotateX = useSpring(rotateXRaw, springCfg);
  const rotateY = useSpring(rotateYRaw, springCfg);
  const glareOpacity = useSpring(glareOpacityRaw, { stiffness: 200, damping: 25 });

  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.12) 35%, transparent 70%)`;

  const updatePointer = (clientX, clientY) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (clientX - rect.left) / rect.width;
    const py = (clientY - rect.top) / rect.height;

    const clampedX = Math.min(Math.max(px, 0), 1);
    const clampedY = Math.min(Math.max(py, 0), 1);

    rotateYRaw.set((clampedX - 0.5) * 18);
    rotateXRaw.set((0.5 - clampedY) * 18);
    glareX.set(clampedX * 100);
    glareY.set(clampedY * 100);
    glareOpacityRaw.set(1);
  };

  const resetPointer = () => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
    glareOpacityRaw.set(0);
  };

  return (
    <div style={{ perspective: 1100 }} className={className}>
      <motion.div
        ref={cardRef}
        onMouseMove={(e) => updatePointer(e.clientX, e.clientY)}
        onMouseLeave={resetPointer}
        onTouchMove={(e) => {
          if (e.touches[0]) {
            updatePointer(e.touches[0].clientX, e.touches[0].clientY);
          }
        }}
        onTouchEnd={resetPointer}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ scale: 1.02 }}
        transition={{ scale: { duration: 0.25 } }}
        className="relative cursor-pointer rounded-[16px]"
      >
        {children}

        {/* Dynamic cursor-following foil glare */}
        <motion.div
          aria-hidden="true"
          style={{
            background: glareBg,
            opacity: glareOpacity,
          }}
          className="pointer-events-none absolute inset-0 z-30 rounded-[16px] mix-blend-overlay"
        />
      </motion.div>
    </div>
  );
}
