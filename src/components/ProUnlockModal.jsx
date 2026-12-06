import { useState } from 'react';
import { motion } from 'framer-motion';
import { Crown, KeyRound, X } from 'lucide-react';
import { VALID_PRO_CODES } from '../data/cards';

export default function ProUnlockModal({ onUnlock, onClose }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const normalized = code.trim().toUpperCase();
    if (VALID_PRO_CODES.includes(normalized)) {
      onUnlock();
    } else {
      setError('Kode akses tidak valid. Coba gunakan NATAL2026 untuk demo.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#12141B]/70 p-4 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative w-full max-w-md rounded-3xl border border-[#1F2430]/10 bg-[#F1ECEA] p-6 text-[#1F2430] shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup"
          className="absolute top-4 right-4 cursor-pointer rounded-full p-1.5 text-[#938B90] transition hover:bg-[#1F2430]/10 hover:text-[#1F2430]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-[#DDAD95] px-3 py-1 text-xs font-semibold text-[#1F2430]">
          <Crown className="h-3.5 w-3.5" />
          <span>KadoKata PRO</span>
        </div>

        <h3 className="text-2xl font-semibold tracking-[-0.03em]">
          Buka Semua 5 Desain Kartu
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[#5B5A62]">
          Desain <strong>#03, #04, dan #05</strong> termasuk koleksi PRO.
          Masukkan kode akses untuk menerbitkan link credential dari semua desain.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-3">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#1F2430]">
              Kode Voucher / Akses
            </label>
            <div className="flex items-center gap-2 rounded-xl border border-[#1F2430]/15 bg-white px-3 py-2.5 focus-within:border-[#1F2430]">
              <KeyRound className="h-4 w-4 text-[#938B90]" />
              <input
                type="text"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  setError('');
                }}
                placeholder="Contoh: NATAL2026"
                className="w-full bg-transparent text-sm text-[#1F2430] placeholder:text-[#938B90] focus:outline-none"
              />
            </div>
            {error && <p className="mt-1.5 text-xs text-rose-600">{error}</p>}
          </div>

          <button
            type="submit"
            className="w-full cursor-pointer rounded-xl bg-[#1F2430] py-3 text-sm font-semibold text-[#F1ECEA] transition hover:bg-[#2E3546]"
          >
            Aktifkan Akses PRO
          </button>
        </form>

        <div className="mt-4 rounded-xl border border-[#1F2430]/10 bg-white/70 p-3 text-xs text-[#5B5A62]">
          💡 <strong>Mode Demo:</strong> Gunakan kode{' '}
          <code className="rounded bg-[#1F2430]/10 px-1.5 py-0.5 font-mono font-semibold text-[#1F2430]">
            NATAL2026
          </code>{' '}
          untuk membuka desain PRO.
        </div>
      </motion.div>
    </div>
  );
}
