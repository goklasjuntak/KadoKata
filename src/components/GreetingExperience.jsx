import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Gift, Heart, MailOpen, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { getThemeById } from '../data/themes';
import { musicBox } from '../utils/musicBox';
import Snowfall from './Snowfall';

export default function GreetingExperience({
  greeting,
  isPreview = false,
  onCreateOwn,
}) {
  const theme = getThemeById(greeting.themeId);
  const [isOpened, setIsOpened] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Stop music when unmounting or when switching back to envelope in preview
  useEffect(() => {
    return () => {
      musicBox.stop();
    };
  }, []);

  const handleOpenEnvelope = () => {
    setIsOpened(true);
    if (!isMuted && greeting.musicId !== 'none') {
      musicBox.start(greeting.musicId);
    }
  };

  const handleToggleMusic = () => {
    if (greeting.musicId === 'none') return;
    if (isMuted) {
      setIsMuted(false);
      musicBox.start(greeting.musicId);
    } else {
      setIsMuted(true);
      musicBox.stop();
    }
  };

  const handleResetPreview = () => {
    setIsOpened(false);
    musicBox.stop();
  };

  return (
    <div
      className={`relative flex min-h-full w-full flex-col items-center justify-center overflow-hidden px-4 py-10 ${theme.pageBg} ${
        isPreview ? 'min-h-[560px] rounded-2xl' : 'min-h-screen'
      }`}
    >
      <Snowfall color={theme.snowColor} count={isPreview ? 18 : 34} />

      {/* Top controls */}
      <div className="absolute top-4 right-4 left-4 z-20 flex items-center justify-between">
        {!isPreview && onCreateOwn ? (
          <button
            type="button"
            onClick={onCreateOwn}
            className="flex cursor-pointer items-center gap-2 rounded-full bg-black/30 px-3 py-1.5 text-xs font-medium text-white/90 backdrop-blur-md transition hover:bg-black/45"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            <span>KadoKata</span>
          </button>
        ) : (
          <div className="flex items-center gap-2 rounded-full bg-black/25 px-3 py-1.5 text-xs font-medium text-white/85 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            <span>KadoKata</span>
          </div>
        )}

        <div className="flex items-center gap-2">
          {isPreview && isOpened && (
            <button
              type="button"
              onClick={handleResetPreview}
              className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md transition hover:bg-white/25"
            >
              Ulangi Amplop
            </button>
          )}
          {isOpened && greeting.musicId !== 'none' && (
            <button
              type="button"
              onClick={handleToggleMusic}
              aria-label={isMuted ? 'Putar musik' : 'Bisukan musik'}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-md transition hover:bg-black/45"
            >
              {isMuted ? (
                <VolumeX className="h-4 w-4 text-white/70" />
              ) : (
                <Volume2 className="h-4 w-4 text-amber-300" />
              )}
            </button>
          )}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!isOpened ? (
          <motion.div
            key="envelope"
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.08, y: -24 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="relative z-10 flex w-full max-w-sm flex-col items-center text-center"
          >
            <p className="mb-2 text-xs font-semibold tracking-[0.22em] text-amber-200/90 uppercase">
              Ada KadoKata Untukmu
            </p>
            <h2 className="font-serif-display mb-7 text-3xl font-bold text-white sm:text-4xl">
              Untuk {greeting.to || 'Sahabatku'}
            </h2>

            {/* Interactive Envelope */}
            <motion.button
              type="button"
              onClick={handleOpenEnvelope}
              whileHover={{ scale: 1.03, y: -4 }}
              whileTap={{ scale: 0.97 }}
              className="group relative w-full max-w-[300px] cursor-pointer focus:outline-none"
            >
              {/* Glow behind envelope */}
              <div className="absolute -inset-3 rounded-3xl bg-amber-400/20 opacity-60 blur-2xl transition duration-500 group-hover:opacity-90" />

              <div
                className={`relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br ${theme.envelopeBody} shadow-2xl`}
              >
                {/* Top triangular flap illusion */}
                <div
                  className={`absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b ${theme.envelopeFlap} opacity-95 shadow-md`}
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 50% 95%)',
                  }}
                />

                {/* Wax Seal */}
                <motion.div
                  animate={{ scale: [1, 1.06, 1] }}
                  transition={{ duration: 2.2, repeat: Infinity }}
                  className={`absolute top-1/2 left-1/2 z-10 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full shadow-lg ring-4 ring-white/20 ${theme.sealColor}`}
                >
                  <Gift className="h-6 w-6" />
                </motion.div>

                <div className="absolute inset-x-0 bottom-4 text-center">
                  <span className="text-xs font-medium tracking-wide text-white/85">
                    Dari {greeting.from || 'Seseorang'}
                  </span>
                </div>
              </div>
            </motion.button>

            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="mt-6 flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-medium text-white/90 backdrop-blur-sm"
            >
              <MailOpen className="h-3.5 w-3.5 text-amber-300" />
              <span>Ketuk amplop untuk membuka ucapan</span>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="card"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex w-full max-w-md flex-col items-center"
          >
            <div
              className={`relative w-full overflow-hidden rounded-3xl border-2 p-7 shadow-2xl sm:p-9 ${theme.cardBg} ${theme.cardText} ${theme.borderColor}`}
            >
              {/* Decorative corner border */}
              <div className="pointer-events-none absolute inset-3 rounded-2xl border border-current opacity-10" />

              <div className="relative text-center">
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                  className="mb-3 text-4xl"
                >
                  {theme.ornament}
                </motion.div>

                <p
                  className={`text-xs font-bold tracking-[0.22em] uppercase ${theme.accentText}`}
                >
                  Selamat Hari Natal
                </p>

                <h1 className="font-serif-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                  {`Untuk ${greeting.to || 'Sahabatku'},`}
                </h1>

                <div className="mx-auto my-5 h-px w-16 bg-current opacity-20" />

                <p className="text-base leading-relaxed whitespace-pre-line opacity-90 sm:text-[17px]">
                  {greeting.message ||
                    'Selamat Natal! Semoga damai dan sukacita Natal selalu menyertai kamu dan keluarga.'}
                </p>

                <div className="mt-7 flex flex-col items-center gap-1">
                  <span className="text-xs tracking-wider uppercase opacity-60">
                    Dengan penuh kasih,
                  </span>
                  <span
                    className={`font-serif-display text-2xl font-bold italic ${theme.accentText}`}
                  >
                    {greeting.from || 'Seseorang'}
                  </span>
                </div>
              </div>
            </div>

            {/* Viral loop CTA */}
            {!isPreview && onCreateOwn && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="mt-7 flex flex-col items-center gap-2 text-center"
              >
                <button
                  type="button"
                  onClick={onCreateOwn}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-lg transition hover:scale-[1.03] hover:bg-amber-100"
                >
                  <Heart className="h-4 w-4 text-rose-600" />
                  <span>Buat Ucapan Natal di KadoKata</span>
                </button>
                <p className="text-xs text-white/60">
                  Gratis &amp; langsung jadi dalam hitungan detik
                </p>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
