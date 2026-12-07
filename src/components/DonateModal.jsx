import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Coffee, Heart, QrCode, X } from 'lucide-react';
import qrSaweriaImg from '../../assets/qr_saweria/qr_saweria.png';

const SAWERIA_URL = 'https://saweria.co/kadokata';

export default function DonateModal({ onClose }) {
  const [qrisImgFailed, setQrisImgFailed] = useState(false);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#12141B]/75 p-4 backdrop-blur-md"
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-3xl bg-[#F1ECEA] text-[#1F2430] shadow-2xl ring-1 ring-black/20"
      >
        {/* Top Festive Dark Header */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#0F241C] via-[#1B222C] to-[#36121C] px-6 py-6 text-white">
          <div className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-amber-400/20 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-12 -left-10 h-32 w-32 rounded-full bg-rose-500/20 blur-2xl" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="absolute top-4 right-4 z-30 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="relative z-10 flex items-center gap-3">
            <motion.div
              animate={{ rotate: [-4, 4, -4] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#EFCEBE] to-[#DDAD95] text-[#1F2430] shadow-lg"
            >
              <Coffee className="h-6 w-6" />
            </motion.div>
            <div>
              <div className="text-[11px] font-semibold tracking-wider text-amber-200/90 uppercase">
                Dukung Creator
              </div>
              <h3 className="text-xl font-bold tracking-[-0.02em] text-white">
                Traktir Kopi Natal
              </h3>
            </div>
          </div>

          <p className="relative z-10 mt-3.5 text-[13px] leading-relaxed text-white/75">
            KadoKata gratis &amp; bebas iklan. Dukunganmu membantu biaya server
            serta pengembangan desain kartu baru.
          </p>
        </div>

        {/* Body: QR Saweria + Direct Saweria Link */}
        <div className="p-6">
          <div className="flex flex-col items-center rounded-2xl border border-[#1F2430]/10 bg-white p-5 text-center shadow-sm">
            <span className="text-xs font-semibold text-[#5B5A62]">
              Scan QR Saweria • GoPay, OVO, DANA, LinkAja, QRIS
            </span>

            <div className="my-3.5 flex h-48 w-48 items-center justify-center overflow-hidden rounded-2xl border border-[#1F2430]/10 bg-white p-2">
              {!qrisImgFailed ? (
                <img
                  src={qrSaweriaImg}
                  alt="QRIS Saweria KadoKata"
                  onError={() => setQrisImgFailed(true)}
                  className="h-full w-full object-contain"
                />
              ) : (
                <div className="flex flex-col items-center px-2 text-center">
                  <QrCode className="h-14 w-14 text-[#1F2430]/60" />
                  <span className="mt-2 text-[11px] font-semibold text-[#1F2430]">
                    QR Saweria tidak ditemukan
                  </span>
                </div>
              )}
            </div>

            <p className="text-[11px] text-[#938B90]">
              Tidak perlu daftar atau login untuk berdonasi.
            </p>
          </div>

          <a
            href={SAWERIA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-4 flex items-center justify-between rounded-2xl border border-[#1F2430]/12 bg-white px-4 py-3.5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#1F2430]/35 hover:shadow-md"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-[#1F2430]">
                  Buka Halaman Saweria
                </span>
                <span className="rounded-full bg-[#F59E0B]/15 px-2 py-0.5 text-[10px] font-bold text-[#B45309]">
                  saweria.co/kadokata
                </span>
              </div>
              <span className="mt-0.5 block text-xs text-[#5B5A62]">
                Bisa tulis pesan dukungan untuk creator
              </span>
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F1ECEA] text-[#1F2430] transition group-hover:bg-[#1F2430] group-hover:text-white">
              <ArrowUpRight className="h-4 w-4" />
            </div>
          </a>

          <a
            href="https://www.instagram.com/maydian.gps"
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-2.5 flex items-center justify-between rounded-2xl border border-[#1F2430]/12 bg-white px-4 py-3 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#1F2430]/35 hover:shadow-md"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-[#1F2430]">
                  Follow Instagram Creator
                </span>
                <span className="rounded-full bg-[#7D1827]/10 px-2 py-0.5 text-[10px] font-bold text-[#7D1827]">
                  @maydian.gps
                </span>
              </div>
              <span className="mt-0.5 block text-xs text-[#5B5A62]">
                Ikuti karya &amp; update proyek berikutnya
              </span>
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F1ECEA] text-[#1F2430] transition group-hover:bg-[#7D1827] group-hover:text-white">
              <ArrowUpRight className="h-4 w-4" />
            </div>
          </a>

          <div className="mt-5 flex items-center justify-center gap-1.5 text-center text-xs text-[#5B5A62]">
            <Heart className="h-3.5 w-3.5 text-rose-500" />
            <span>Terima kasih sudah berbagi kehangatan!</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
