import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Gift,
  MailOpen,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { getCardById } from '../data/cards';
import { downloadCredentialPng, downloadStoryPng } from '../utils/downloadCard';
import { musicBox } from '../utils/musicBox';
import CardArtwork from './CardArtwork';
import ChristmasEffects from './ChristmasEffects';
import InteractiveTiltCard from './InteractiveTiltCard';

export default function RecipientCredentialView({ credential, onCreateOwn }) {
  const card = getCardById(credential.cardId);
  // stage: 'closed' | 'opening' | 'opened'
  const [stage, setStage] = useState('closed');
  const [isMuted, setIsMuted] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isDownloadingStory, setIsDownloadingStory] = useState(false);

  const isOpened = stage === 'opened';
  const hasMusic = credential.musicId !== 'none';

  useEffect(() => {
    return () => {
      musicBox.stop();
    };
  }, []);

  const handleOpenEnvelope = () => {
    if (stage !== 'closed') return;
    setStage('opening');
    if (!isMuted && hasMusic) {
      musicBox.start(credential.musicId || 'wish');
    }
    setTimeout(() => {
      setStage('opened');
    }, 1050);
  };

  const handleCloseCard = () => {
    setStage('closed');
    musicBox.stop();
  };

  const handleToggleMusic = () => {
    if (!hasMusic) return;
    if (isMuted) {
      setIsMuted(false);
      musicBox.start(credential.musicId || 'wish');
    } else {
      setIsMuted(true);
      musicBox.stop();
    }
  };

  const handleDownloadStory = async () => {
    setIsDownloadingStory(true);
    try {
      await downloadStoryPng({
        card,
        to: credential.to,
        from: credential.from,
        message: credential.message,
      });
    } finally {
      setIsDownloadingStory(false);
    }
  };

  const handleDownloadCard = async () => {
    setIsDownloading(true);
    try {
      await downloadCredentialPng({
        card,
        to: credential.to,
        from: credential.from,
        credId: credential.credId,
      });
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#0B1D16] via-[#132A21] to-[#231015] text-[#F8F5F2]">
      {/* Always-on Christmas atmosphere (fairy lights, stars, pine silhouettes, snow), burst triggers on open */}
      <ChristmasEffects showBurst={stage !== 'closed'} />

      {/* Minimal Header */}
      <header className="relative z-20 mx-auto flex max-w-5xl items-center justify-between px-5 py-6 sm:px-10">
        <button
          type="button"
          onClick={onCreateOwn}
          className="flex cursor-pointer items-center gap-2 text-white transition hover:opacity-80"
        >
          <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none">
            <circle cx="24" cy="12.5" r="8.5" fill="currentColor" />
            <path
              d="M6 27c6-5 13-5 18 0s12 5 18 0v6c-6 5-13 5-18 0S12 28 6 33z"
              fill="currentColor"
            />
            <path
              d="M10 39c5-3.6 10-3.6 14 0s9 3.6 14 0"
              stroke="currentColor"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
          </svg>
          <span className="text-base font-bold tracking-[-0.03em]">
            KadoKata
          </span>
        </button>

        <div className="flex items-center gap-2">
          {isOpened && (
            <>
              <button
                type="button"
                onClick={handleCloseCard}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white/12 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Tutup Amplop</span>
              </button>
              {hasMusic && (
                <button
                  type="button"
                  onClick={handleToggleMusic}
                  aria-label={isMuted ? 'Putar musik' : 'Bisukan musik'}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/12 text-white backdrop-blur-md transition hover:bg-white/20"
                >
                  {isMuted ? (
                    <VolumeX className="h-4 w-4 text-white/60" />
                  ) : (
                    <Volume2 className="h-4 w-4 text-amber-300" />
                  )}
                </button>
              )}
            </>
          )}
        </div>
      </header>

      {/* Main Interactive Stage */}
      <main className="relative z-20 mx-auto flex min-h-[calc(100vh-88px)] max-w-5xl flex-col items-center justify-center px-5 py-4 sm:px-10">
        <AnimatePresence mode="wait">
          {!isOpened ? (
            /* CLOSED & OPENING ENVELOPE STAGE (Card slides out from inside!) */
            <motion.div
              key="envelope-stage"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
              className="-mt-10 flex w-full max-w-lg flex-col items-center text-center sm:-mt-16"
            >
              <p className="mb-2 text-xs font-medium tracking-[0.22em] text-amber-200/80 uppercase">
                Kiriman Natal dari {credential.from}
              </p>
              <h1 className="font-serif-editorial mb-8 text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl">
                Untuk <span className="italic text-[#EFCEBE]">{credential.to}</span>
              </h1>

              {/* 3D Interactive Envelope */}
              <div
                onClick={handleOpenEnvelope}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') handleOpenEnvelope();
                }}
                style={{ perspective: 1200 }}
                className="group relative w-full max-w-[380px] cursor-pointer select-none focus:outline-none sm:max-w-[420px]"
              >
                {/* Warm ambient glow behind envelope */}
                <div className="absolute -inset-4 rounded-3xl bg-amber-400/20 opacity-65 blur-2xl transition duration-500 group-hover:opacity-95" />

                <div className="relative aspect-[4/3] w-full">
                  {/* Envelope Back Inner */}
                  <div className="absolute inset-0 rounded-2xl bg-[#5A121C] shadow-2xl" />

                  {/* Clipped Pocket Wrapper: hides card below envelope bottom while allowing upward slide-out */}
                  <div
                    className="pointer-events-none absolute inset-0 z-10"
                    style={{ clipPath: 'inset(-280px -24px 0px -24px round 16px)' }}
                  >
                    <motion.div
                      initial={{ y: 180, scale: 0.72, opacity: 0 }}
                      animate={
                        stage === 'opening'
                          ? { y: -110, scale: 0.86, opacity: 1 }
                          : { y: 180, scale: 0.72, opacity: 0 }
                      }
                      transition={{
                        duration: 0.8,
                        delay: stage === 'opening' ? 0.2 : 0,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="mx-auto w-[72%] overflow-hidden rounded-2xl shadow-2xl"
                    >
                      <CardArtwork card={card} />
                    </motion.div>
                  </div>

                  {/* Envelope Front Pocket */}
                  <div
                    className="absolute inset-0 z-20 overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#8B1D2C] via-[#741522] to-[#540D17] shadow-xl"
                    style={{
                      clipPath:
                        'polygon(0 0, 50% 48%, 100% 0, 100% 100%, 0 100%)',
                    }}
                  >
                    <div className="absolute inset-x-0 bottom-4 text-center">
                      <span className="text-[11px] font-medium tracking-[0.14em] text-amber-100/80 uppercase">
                        Natal 2026
                      </span>
                    </div>
                  </div>

                  {/* Top Animated Flap */}
                  <motion.div
                    initial={{ rotateX: 0 }}
                    animate={{ rotateX: stage === 'opening' ? 180 : 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      transformOrigin: 'top center',
                      transformStyle: 'preserve-3d',
                      clipPath: 'polygon(0 0, 100% 0, 50% 56%)',
                      zIndex: stage === 'opening' ? 5 : 30,
                    }}
                    className="absolute inset-0 rounded-t-2xl bg-gradient-to-b from-[#A32638] to-[#7D1827] shadow-lg"
                  />

                  {/* Wax Seal */}
                  <motion.div
                    animate={
                      stage === 'opening'
                        ? { scale: 0, opacity: 0 }
                        : { scale: [1, 1.07, 1], opacity: 1 }
                    }
                    transition={
                      stage === 'opening'
                        ? { duration: 0.2 }
                        : { duration: 2.2, repeat: Infinity }
                    }
                    className="absolute top-[46%] left-1/2 z-40 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-amber-500 text-[#4A0D16] shadow-xl ring-4 ring-amber-200/30"
                  >
                    <Gift className="h-7 w-7" />
                  </motion.div>
                </div>
              </div>

              <motion.button
                type="button"
                onClick={handleOpenEnvelope}
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1.8, repeat: Infinity }}
                className="mt-9 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F1ECEA] px-5 py-2.5 text-xs font-semibold text-[#1F2430] shadow-lg transition hover:bg-white"
              >
                <MailOpen className="h-3.5 w-3.5 text-rose-700" />
                <span>
                  {stage === 'opening'
                    ? 'Membuka amplop...'
                    : 'Ketuk amplop untuk membuka ucapan'}
                </span>
              </motion.button>
            </motion.div>
          ) : (
            /* OPENED CARD + DETAILS STAGE */
            <motion.div
              key="opened-card"
              initial={{ opacity: 0, y: 24, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="-mt-6 flex w-full flex-col items-center sm:-mt-12 lg:flex-row lg:items-center lg:gap-14"
            >
              {/* Left: 3:4 Card with 3D Interactive Tilt & Selected Footer Style */}
              <InteractiveTiltCard className="w-full max-w-[340px] shrink-0">
                <CardArtwork
                  card={card}
                  to={credential.to}
                  from={credential.from}
                  footerStyle={credential.footerStyle}
                  showCredentialOverlay
                />
              </InteractiveTiltCard>

              {/* Right: Certificate Details + Download PNG */}
              <div className="mt-10 w-full min-w-0 flex-1 lg:mt-0">
                <span className="inline-block rounded-[8px] bg-[#EFCEBE] px-3 py-1 text-xs font-semibold text-[#1F2430]">
                  Kado Ucapan Natal Resmi
                </span>

                <h1 className="font-serif-editorial mt-4 text-3xl leading-[1.12] font-semibold tracking-[-0.02em] text-white sm:text-5xl">
                  Diberikan khusus untuk{' '}
                  <span className="italic text-[#EFCEBE]">{credential.to}</span>
                </h1>

                <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/75 sm:text-base">
                  Kartu ucapan digital edisi{' '}
                  <strong className="text-white">{card.name}</strong> ini
                  diterbitkan secara personal oleh{' '}
                  <strong className="text-white">{credential.from}</strong>{' '}
                  sebagai tanda kasih di momen Natal.
                </p>

                {credential.message && (
                  <blockquote className="mt-5 overflow-hidden rounded-2xl border-l-4 border-[#DDAD95] bg-[#F1ECEA]/95 px-5 py-4 text-[#1F2430] shadow-lg">
                    <span className="mb-1.5 block text-[11px] font-semibold tracking-wider text-[#938B90] uppercase">
                      Ucapan:
                    </span>
                    <p className="text-sm leading-relaxed break-words whitespace-pre-line [overflow-wrap:anywhere] sm:text-base">
                      “{credential.message}”
                    </p>
                  </blockquote>
                )}

                {/* Metadata Grid */}
                <div className="mt-7 grid grid-cols-2 gap-4 rounded-2xl border border-white/15 bg-[#F1ECEA]/95 p-5 text-[#1F2430] shadow-lg">
                  <div>
                    <span className="block text-[11px] font-semibold tracking-wider text-[#938B90] uppercase">
                      Nama Tujuan
                    </span>
                    <span className="mt-1 block text-base font-bold text-[#1F2430]">
                      {credential.to}
                    </span>
                  </div>

                  <div>
                    <span className="block text-[11px] font-semibold tracking-wider text-[#938B90] uppercase">
                      Nama Pembuat
                    </span>
                    <span className="mt-1 block text-base font-bold text-[#1F2430]">
                      {credential.from}
                    </span>
                  </div>

                  <div>
                    <span className="block text-[11px] font-semibold tracking-wider text-[#938B90] uppercase">
                      Edisi Kartu
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-[#1F2430]">
                      {card.name}
                    </span>
                  </div>

                  <div>
                    <span className="block text-[11px] font-semibold tracking-wider text-[#938B90] uppercase">
                      Diterbitkan
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-[#1F2430]">
                      {credential.issuedAt}
                    </span>
                  </div>
                </div>

                {/* Download PNG 3:4 + IG Story 9:16 + Create Own CTA */}
                <div className="mt-7 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                  <button
                    type="button"
                    onClick={handleDownloadCard}
                    disabled={isDownloading}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-[12px] bg-[#F1ECEA] px-3 py-3 text-xs font-semibold whitespace-nowrap text-[#1F2430] shadow-lg transition hover:bg-white disabled:opacity-60 sm:gap-2 sm:px-4 sm:py-3.5 sm:text-sm"
                  >
                    <Download className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                    <span>
                      {isDownloading ? 'Menyiapkan...' : 'Kartu (3:4)'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadStory}
                    disabled={isDownloadingStory}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-[12px] bg-[#EFCEBE] px-3 py-3 text-xs font-semibold whitespace-nowrap text-[#1F2430] shadow-lg transition hover:bg-[#DDAD95] disabled:opacity-60 sm:gap-2 sm:px-4 sm:py-3.5 sm:text-sm"
                  >
                    <Download className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                    <span>
                      {isDownloadingStory ? 'Menyiapkan...' : 'IG Story (9:16)'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={onCreateOwn}
                    className="col-span-2 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-[12px] border border-white/20 bg-white/10 px-4 py-3 text-xs font-semibold whitespace-nowrap text-white backdrop-blur-md transition hover:bg-white/20 sm:col-span-1 sm:gap-2 sm:px-5 sm:py-3.5 sm:text-sm"
                  >
                    <span>Buat KadoKata</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Sleek Floating Pill Footer */}
      <footer className="relative z-20 mx-auto flex max-w-5xl justify-center px-5 pb-8 sm:px-10">
        <div className="inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-full border border-white/15 bg-black/25 px-5 py-2.5 text-xs text-white/75 shadow-lg backdrop-blur-md">
          <span className="font-semibold text-white">KadoKata</span>
          <span className="text-white/25">•</span>
          <span>Natal 2026</span>
          <span className="text-white/25">•</span>
          <button
            type="button"
            onClick={onCreateOwn}
            className="cursor-pointer font-semibold text-[#EFCEBE] transition hover:text-white"
          >
            Buat ucapanmu sendiri →
          </button>
        </div>
      </footer>
    </div>
  );
}
