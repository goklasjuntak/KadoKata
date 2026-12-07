import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { CARD_DESIGNS } from '../data/cards';
import CardArtwork from './CardArtwork';

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function clamp(v, min, max) {
  return Math.min(Math.max(v, min), max);
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function computeTargetPose(i, progress, W, H) {
  const isMobile = W < 820 && W < H * 1.1;
  const cw = isMobile
    ? Math.min(W * 0.26, H * 0.19)
    : Math.min(W / 1440, H / 780) * 208;

  // 1. Fan pose (5 cards centered symmetrically)
  const R_fan = isMobile ? W * 1.15 : (1150 * W) / 1440;
  const fanSpacing = isMobile ? 0.72 : 1.06;
  const stepFan = 2 * Math.asin(Math.min(0.95, (fanSpacing * cw) / (2 * R_fan)));
  const thetaFan = (i - 2) * stepFan;
  const fanX = W * 0.5 + R_fan * Math.sin(thetaFan);
  const fanY = H * (isMobile ? 0.68 : 0.74) + R_fan - R_fan * Math.cos(thetaFan);
  const fanRot = (thetaFan * 180) / Math.PI;

  // 2. Scatter pose (clear of nav & center process headline)
  const scatterDesktop = [
    [0.11, 0.44, -18],
    [0.2, 0.82, -10],
    [0.88, 0.42, 16],
    [0.8, 0.82, 12],
    [0.5, 0.9, -4],
  ];
  const scatterMobile = [
    [0.14, 0.54, -16],
    [0.86, 0.54, 15],
    [0.22, 0.84, -10],
    [0.78, 0.84, 10],
    [0.5, 0.92, 0],
  ];
  const [sx, sy, srot] = (isMobile ? scatterMobile : scatterDesktop)[i];
  const scatterX = W * sx;
  const scatterY = H * sy;

  // 3. Wheel / Arc pose at bottom for selection
  const R_wheel = isMobile ? W * 1.25 : (960 * W) / 1440;
  const stepWheel = 2 * Math.asin(Math.min(0.95, (1.12 * cw) / (2 * R_wheel)));
  const thetaWheel = (i - 2) * stepWheel;
  const wheelX = W * 0.5 + R_wheel * Math.sin(thetaWheel);
  const wheelY =
    H * (isMobile ? 0.62 : 0.58) + R_wheel - R_wheel * Math.cos(thetaWheel);
  const wheelRot = (thetaWheel * 180) / Math.PI;

  if (progress < 0.35) {
    const t = easeInOutCubic(clamp(progress / 0.28, 0, 1));
    return {
      cw,
      x: lerp(fanX, scatterX, t),
      y: lerp(fanY, scatterY, t),
      rot: lerp(fanRot, srot, t),
      scale: lerp(1, 0.94, t),
    };
  }

  const t = easeInOutCubic(clamp((progress - 0.52) / 0.28, 0, 1));
  return {
    cw,
    x: lerp(scatterX, wheelX, t),
    y: lerp(scatterY, wheelY, t),
    rot: lerp(srot, wheelRot, t),
    scale: lerp(0.94, 1.04, t),
  };
}

export default function ScrollShowcase({ selectedCardId, onSelectCard }) {
  const containerRef = useRef(null);
  const cardRefs = useRef([]);
  const targetProgressRef = useRef(0);
  const currentPosesRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      targetProgressRef.current = v;
    });
  }, [scrollYProgress]);

  // 60/120fps requestAnimationFrame loop with per-card staggered inertia (zero React re-renders!)
  useEffect(() => {
    let rafId;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;

      const W = window.innerWidth;
      const H = window.innerHeight;
      const p = targetProgressRef.current;

      if (!currentPosesRef.current) {
        currentPosesRef.current = CARD_DESIGNS.map((_, i) =>
          computeTargetPose(i, p, W, H)
        );
      }

      CARD_DESIGNS.forEach((_, i) => {
        const el = cardRefs.current[i];
        if (!el) return;

        const target = computeTargetPose(i, p, W, H);
        const cur = currentPosesRef.current[i];

        // Staggered per-card inertia (Tidewell-style)
        const w = 0.075 + (i % 4) * 0.012;
        const k = p < 0.002 ? 1 : 1 - Math.pow(1 - w, dt / 16.67);

        cur.x = lerp(cur.x, target.x, k);
        cur.y = lerp(cur.y, target.y, k);
        cur.rot = lerp(cur.rot, target.rot, k);
        cur.scale = lerp(cur.scale, target.scale, k);
        cur.cw = target.cw;

        el.style.width = `${cur.cw}px`;
        el.style.marginLeft = `${-cur.cw * 0.5}px`;
        el.style.marginTop = `${-cur.cw * 0.66}px`;
        el.style.transform = `translate3d(${cur.x.toFixed(2)}px, ${cur.y.toFixed(
          2
        )}px, 0) rotate(${cur.rot.toFixed(2)}deg) scale(${cur.scale.toFixed(
          4
        )})`;
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const heroOpacity = useTransform(scrollYProgress, [0, 0.16], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.16], [0, -60]);
  const processOpacity = useTransform(
    scrollYProgress,
    [0.14, 0.26, 0.62, 0.75],
    [0, 1, 1, 0]
  );
  const wheelTitleOpacity = useTransform(scrollYProgress, [0.68, 0.82], [0, 1]);

  const handleCardClick = (cardId) => {
    onSelectCard(cardId);
    const el = document.getElementById('builder');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="showcase"
      ref={containerRef}
      className="relative h-[260vh] bg-[#F1ECEA]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Hero Headline (Phase 1) */}
        <motion.div
          style={{ opacity: heroOpacity, y: heroY }}
          className="pointer-events-none absolute inset-x-0 top-[13vh] z-20 flex flex-col items-center px-4 text-center sm:top-[14vh]"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#1F2430]/6 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#938B90] uppercase"
          >
            <span>Edisi Natal 2026 • 5 Desain Pilihan</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="font-serif-editorial max-w-4xl text-[clamp(46px,8vw,108px)] leading-[1.02] font-semibold tracking-[-0.02em] text-[#1F2430]"
          >
            Kata yang Jadi <span className="italic text-[#7D1827]">Kado</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-4 max-w-2xl text-sm leading-relaxed text-[#5B5A62] sm:text-base"
          >
            Pilih desain kartu, tulis nama, dan kirimkan dalam amplop Natal
            interaktif.
          </motion.p>

          <motion.a
            href="#builder"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="pointer-events-auto mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#1F2430]/8 px-4 py-2 text-xs font-semibold text-[#1F2430] backdrop-blur-sm transition hover:bg-[#1F2430]/15"
          >
            <span>Scroll untuk animasi atau langsung Buat Kado</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </motion.a>
        </motion.div>

        {/* Process Headline (Phase 2) */}
        <motion.div
          style={{ opacity: processOpacity }}
          className="pointer-events-none absolute inset-x-0 top-[28vh] z-20 flex flex-col items-center px-4 text-center"
        >
          <h2 className="max-w-4xl text-[clamp(32px,5vw,64px)] leading-[1.1] font-medium tracking-[-0.03em] text-[#1F2430]">
            <span className="text-[#938B90]">Dari</span> kata{' '}
            <span className="text-[#938B90]">sederhana,</span>
            <br />
            sampai <span className="text-[#938B90]">hangat</span> ke hati
          </h2>
          <p className="mt-5 max-w-lg text-sm text-[#5B5A62] sm:text-base">
            Pilih desainnya, tulis nama penerima &amp; pengirim, lalu kirimkan
            dalam amplop Natal interaktif.
          </p>
        </motion.div>

        {/* Wheel Selection Title (Phase 3) */}
        <motion.div
          style={{ opacity: wheelTitleOpacity }}
          className="pointer-events-none absolute inset-x-0 top-[16vh] z-20 flex flex-col items-center px-4 text-center"
        >
          <span className="text-xs font-semibold tracking-[0.18em] text-[#938B90] uppercase">
            Koleksi KadoKata
          </span>
          <h2 className="mt-2 text-[clamp(28px,3.8vw,46px)] leading-[1.1] font-semibold tracking-[-0.03em] text-[#1F2430]">
            Ketuk salah satu dari 5 desain
          </h2>
          <p className="mt-2 text-sm text-[#5B5A62]">
            Klik kartu di bawah untuk langsung mengisi nama tujuan &amp; pembuat.
          </p>
        </motion.div>

        {/* The 5 GPU-Accelerated Animated Cards */}
        <div className="absolute inset-0 z-10">
          {CARD_DESIGNS.map((card, i) => {
            const isSelected = card.id === selectedCardId;

            return (
              <div
                key={card.id}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  zIndex: isSelected ? 25 : 10 + i,
                  willChange: 'transform',
                  backfaceVisibility: 'hidden',
                }}
                className="hover:!z-40"
              >
                <motion.button
                  type="button"
                  onClick={() => handleCardClick(card.id)}
                  initial={{ y: 110, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.12 + i * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`group w-full cursor-pointer rounded-[16px] text-left transition-shadow duration-300 focus:outline-none ${
                    isSelected
                      ? 'ring-2 ring-[#1F2430] ring-offset-4 ring-offset-[#F1ECEA]'
                      : ''
                  }`}
                >
                  <div className="rounded-[16px] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-7 group-hover:scale-[1.09] group-hover:shadow-[0_28px_60px_rgba(31,36,48,0.26)]">
                    <CardArtwork card={card} />
                  </div>
                </motion.button>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
