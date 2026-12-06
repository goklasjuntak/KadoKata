import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';

const FAQS = [
  {
    num: '01',
    q: 'Apakah KadoKata gratis digunakan?',
    a: 'Ya, 100% gratis dan bebas iklan untuk siapa saja. Jika merasa terbantu, kamu bisa mendukung creator lewat menu Dukung Creator di bagian atas.',
  },
  {
    num: '02',
    q: 'Apakah link ucapannya permanen?',
    a: 'Ya, seluruh data ucapan tersimpan langsung di dalam URL secara terkompresi sehingga link tidak akan pernah expired atau terhapus.',
  },
  {
    num: '03',
    q: 'Apakah penerima harus install aplikasi?',
    a: 'Tidak perlu sama sekali. Link maupun QR Code langsung terbuka di browser HP atau laptop lengkap dengan animasi amplop 3D dan musik Natal.',
  },
  {
    num: '04',
    q: 'Apakah harus login atau buat akun?',
    a: 'Tidak perlu! Baik pengirim maupun penerima bisa langsung membuat, membagikan, dan membuka ucapan tanpa perlu daftar atau login.',
  },
  {
    num: '05',
    q: 'Bisa dicetak untuk tempelan kado atau hampers?',
    a: 'Bisa! Setiap kali menerbitkan link, otomatis tersedia tombol Download QR (PNG) yang siap dicetak pada kartu ucapan atau stiker hampers.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="border-t border-[#1F2430]/10 bg-[#F1ECEA] px-5 py-20 sm:px-10 lg:py-28"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left Sticky Editorial Intro */}
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <span className="inline-block rounded-full bg-[#1F2430]/6 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#938B90] uppercase">
            Tanya Jawab
          </span>
          <h2 className="font-serif-editorial mt-3 text-3xl leading-[1.1] font-semibold tracking-[-0.02em] text-[#1F2430] sm:text-5xl">
            Hal yang sering{' '}
            <span className="italic text-[#7D1827]">ditanyakan</span>
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#5B5A62] sm:text-base">
            Semua yang perlu kamu tahu sebelum mengirim amplop KadoKata pertamamu.
          </p>

          <a
            href="#builder"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1F2430] px-5 py-2.5 text-xs font-semibold text-[#F1ECEA] transition hover:bg-[#2E3546]"
          >
            <span>Langsung Buat KadoKata</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Right Interactive Accordion */}
        <div className="space-y-3 lg:col-span-7">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.num}
                className={`overflow-hidden rounded-2xl border transition-colors duration-200 ${
                  isOpen
                    ? 'border-[#1F2430]/25 bg-white shadow-[0_12px_32px_rgba(31,36,48,0.06)]'
                    : 'border-[#1F2430]/10 bg-white/55 hover:border-[#1F2430]/20 hover:bg-white/80'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4.5 text-left sm:px-6 sm:py-5"
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs font-semibold text-[#938B90]">
                      {item.num}
                    </span>
                    <span className="text-sm font-semibold text-[#1F2430] sm:text-base">
                      {item.q}
                    </span>
                  </div>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${
                      isOpen
                        ? 'bg-[#7D1827] text-white'
                        : 'bg-[#1F2430]/8 text-[#1F2430]'
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="border-t border-[#1F2430]/8 px-5 pt-3 pb-5 pl-14 text-sm leading-relaxed text-[#5B5A62] sm:px-6 sm:pl-16">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
