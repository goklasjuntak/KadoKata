import { useState } from 'react';
import { Lock } from 'lucide-react';

export default function CardArtwork({
  card,
  to,
  from,
  footerStyle = 'glass',
  showCredentialOverlay = false,
  isLocked = false,
  className = '',
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className={`relative aspect-[3/4] w-full overflow-hidden rounded-[16px] shadow-[0_16px_40px_rgba(31,36,48,0.16)] ring-1 ring-white/45 select-none ${className}`}
    >
      {!imgFailed ? (
        <img
          src={card.imageSrc}
          alt={card.name}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover"
          draggable={false}
        />
      ) : (
        /* Editorial Tidewell-inspired fallback artwork when user hasn't uploaded PNG yet */
        <div
          className={`relative flex h-full w-full flex-col justify-between bg-gradient-to-br ${card.placeholderBg} p-5`}
          style={{ color: card.accentColor }}
        >
          {/* Painterly soft horizon waves */}
          <svg
            viewBox="0 0 300 400"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
            preserveAspectRatio="none"
          >
            <path
              d="M0 260 Q 75 225, 150 255 T 300 245 L 300 400 L 0 400 Z"
              fill="currentColor"
              opacity="0.14"
            />
            <path
              d="M0 305 Q 90 275, 180 300 T 300 290 L 300 400 L 0 400 Z"
              fill="currentColor"
              opacity="0.22"
            />
            <circle cx="230" cy="82" r="28" fill="currentColor" opacity="0.18" />
          </svg>

          {/* Top meta */}
          <div className="relative z-10 flex items-center justify-between text-[11px] font-semibold tracking-wider uppercase opacity-75">
            <span>Desain {card.number}</span>
            <span
              className="rounded-full px-2 py-0.5 text-[10px] font-bold text-[#1F2430]"
              style={{ backgroundColor: card.tagColor }}
            >
              Natal
            </span>
          </div>

          {/* Center editorial mark */}
          <div className="relative z-10 my-auto py-4">
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase opacity-65">
              KadoKata • Natal 2026
            </p>
            <h4 className="mt-1.5 text-2xl leading-[1.08] font-bold tracking-[-0.03em]">
              {card.name}
            </h4>
            <p className="mt-2 text-xs leading-relaxed opacity-75">
              {card.editionNote}
            </p>
          </div>

          {/* Bottom slot hint (hidden when name overlay is shown so it never collides) */}
          {!showCredentialOverlay ? (
            <div className="relative z-10 flex items-center justify-between border-t border-current/15 pt-2.5 text-[10px] font-medium opacity-65">
              <span>Slot /cards/{card.id}.png</span>
              <span>3:4</span>
            </div>
          ) : (
            <div className="h-12" />
          )}
        </div>
      )}

      {/* Optional lock badge for PRO cards */}
      {isLocked && !showCredentialOverlay && (
        <div className="absolute top-3 right-3 z-20 flex h-7 w-7 items-center justify-center rounded-full bg-[#1F2430]/85 text-[#F1ECEA] backdrop-blur-sm">
          <Lock className="h-3.5 w-3.5" />
        </div>
      )}

      {/* Footer Overlay Styles (4 Options) */}
      {showCredentialOverlay && footerStyle === 'glass' && (
        <div className="absolute inset-x-3.5 bottom-3.5 z-20 rounded-2xl border border-white/45 bg-white/35 px-4 py-3 text-[#1F2430] shadow-[0_8px_30px_rgba(31,36,48,0.12)] backdrop-blur-xl">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              <span className="block text-[9px] font-semibold tracking-[0.16em] text-[#1F2430]/55 uppercase">
                Untuk
              </span>
              <span className="mt-0.5 block truncate text-sm font-semibold tracking-[-0.02em] text-[#1F2430]">
                {to || 'Nama Tujuan'}
              </span>
            </div>
            <span className="px-1 text-[10px] text-[#1F2430]/35">✦</span>
            <div className="min-w-0 flex-1 text-right">
              <span className="block text-[9px] font-semibold tracking-[0.16em] text-[#1F2430]/55 uppercase">
                Dari
              </span>
              <span className="mt-0.5 block truncate text-sm font-semibold tracking-[-0.02em] text-[#1F2430]">
                {from || 'Nama Pembuat'}
              </span>
            </div>
          </div>
        </div>
      )}

      {showCredentialOverlay && footerStyle === 'scrim' && (
        <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#12141B]/80 via-[#12141B]/40 to-transparent px-5 pt-12 pb-5 text-white">
          <div className="flex items-end justify-between gap-3">
            <div className="min-w-0">
              <span className="block text-[9px] font-medium tracking-[0.18em] text-white/65 uppercase">
                Untuk
              </span>
              <span className="mt-0.5 block truncate text-base font-semibold tracking-[-0.02em]">
                {to || 'Nama Tujuan'}
              </span>
            </div>
            <div className="min-w-0 text-right">
              <span className="block text-[9px] font-medium tracking-[0.18em] text-white/65 uppercase">
                Dari
              </span>
              <span className="mt-0.5 block truncate text-base font-semibold tracking-[-0.02em]">
                {from || 'Nama Pembuat'}
              </span>
            </div>
          </div>
        </div>
      )}

      {showCredentialOverlay && footerStyle === 'minimal' && (
        <div className="absolute inset-x-3.5 bottom-3.5 z-20 flex justify-center">
          <div className="inline-flex max-w-full items-center gap-2 rounded-full bg-[#1F2430]/90 px-4 py-2 text-xs text-[#F1ECEA] shadow-lg backdrop-blur-md">
            <span className="truncate font-semibold">
              Untuk {to || 'Tujuan'}
            </span>
            <span className="text-[#DDAD95]">•</span>
            <span className="truncate text-white/80">
              Dari {from || 'Pembuat'}
            </span>
          </div>
        </div>
      )}

      {showCredentialOverlay && footerStyle === 'stamp' && (
        <div className="absolute inset-x-4 bottom-4 z-20 border-t border-white/50 pt-2.5 text-[#1F2430] drop-shadow-sm">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="truncate font-semibold">
              <span className="font-normal opacity-65">Untuk </span>
              {to || 'Nama Tujuan'}
            </span>
            <span className="text-[10px] opacity-50">✦</span>
            <span className="truncate font-semibold">
              <span className="font-normal opacity-65">Dari </span>
              {from || 'Nama Pembuat'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
