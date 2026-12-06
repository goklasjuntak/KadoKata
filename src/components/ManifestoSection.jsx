import { motion } from 'framer-motion';

export default function ManifestoSection() {
  return (
    <section
      id="manifesto"
      className="relative overflow-hidden bg-[#12141B] px-5 pt-28 pb-0 text-white sm:px-10 sm:pt-36"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-8"
        >
          {/* Floating Tidewell-style pastel sticker row */}
          <div className="flex flex-wrap items-center gap-3">
            <motion.span
              initial={{ scale: 0, rotate: -14 }}
              whileInView={{ scale: 1, rotate: -6 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 220, delay: 0.08 }}
              className="inline-block rounded-[8px] bg-[#EFCEBE] px-3 py-1.5 text-xs font-semibold text-[#1F2430] shadow-lg"
            >
              credential natal
            </motion.span>
            <motion.span
              initial={{ scale: 0, rotate: -10 }}
              whileInView={{ scale: 1, rotate: 4 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 220, delay: 0.16 }}
              className="inline-block rounded-[8px] bg-[#EBC9AE] px-3 py-1.5 text-xs font-semibold text-[#1F2430] shadow-lg"
            >
              5 desain terkurasi
            </motion.span>
            <motion.span
              initial={{ scale: 0, rotate: 10 }}
              whileInView={{ scale: 1, rotate: -3 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 220, delay: 0.24 }}
              className="inline-block rounded-[8px] bg-[#BAD9E6] px-3 py-1.5 text-xs font-semibold text-[#1F2430] shadow-lg"
            >
              link personal instan
            </motion.span>
          </div>

          <h2 className="max-w-5xl text-[clamp(32px,5.2vw,68px)] leading-[1.08] font-medium tracking-[-0.03em]">
            <span className="text-[#6E7180]">Merancang</span> ucapan{' '}
            <span className="inline-block -rotate-3 rounded-[10px] bg-[#DDAD95] px-3 py-0.5 align-middle text-[0.45em] font-semibold text-[#1F2430]">
              hangat
            </span>{' '}
            yang terasa seperti{' '}
            <span className="text-[#6E7180]">kado nyata —</span> bukan sekadar{' '}
            <span className="inline-block rotate-2 rounded-[10px] bg-[#B0AEC6] px-3 py-0.5 align-middle text-[0.45em] font-semibold text-[#1F2430]">
              pesan singkat
            </span>{' '}
            yang tenggelam di chat.
          </h2>

          {/* Studio-grade Footer */}
          <footer className="mt-20 border-t border-white/10 pt-14">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
              <div className="md:col-span-5">
                <div className="flex items-center gap-2.5 text-white">
                  <svg viewBox="0 0 48 48" className="h-8 w-8" fill="none">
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
                  <span className="text-xl font-bold tracking-[-0.03em]">
                    KadoKata
                  </span>
                </div>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#8C8F9A]">
                  Untuk mereka yang belum berani mengucapkannya secara langsung,
                  jadikan kata-kata sebagai kado kecil yang sampai dengan
                  hangat.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3 md:col-span-7">
                <div>
                  <span className="block text-xs font-semibold tracking-wider text-white/45 uppercase">
                    Navigasi
                  </span>
                  <ul className="mt-3 space-y-2.5 text-[#8C8F9A]">
                    <li>
                      <a href="#top" className="transition hover:text-white">
                        Beranda
                      </a>
                    </li>
                    <li>
                      <a href="#showcase" className="transition hover:text-white">
                        5 Desain Kartu
                      </a>
                    </li>
                    <li>
                      <a href="#builder" className="transition hover:text-white">
                        Buat KadoKata
                      </a>
                    </li>
                  </ul>
                </div>

                <div>
                  <span className="block text-xs font-semibold tracking-wider text-white/45 uppercase">
                    Fitur
                  </span>
                  <ul className="mt-3 space-y-2.5 text-[#8C8F9A]">
                    <li>Amplop 3D Interaktif</li>
                    <li>Link &amp; QR Code Instan</li>
                    <li>Export Kartu PNG 3:4</li>
                  </ul>
                </div>

                <div>
                  <span className="block text-xs font-semibold tracking-wider text-white/45 uppercase">
                    Edisi &amp; Sosial
                  </span>
                  <ul className="mt-3 space-y-2.5 text-[#8C8F9A]">
                    <li>Natal 2026</li>
                    <li className="text-[#EFCEBE]">Gratis untuk Semua</li>
                    <li>
                      {/* Ganti username Instagram di bawah jika akun sudah dibuat */}
                      <a
                        href="https://instagram.com/kadokata.id"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-white/80 transition hover:text-[#EFCEBE]"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="h-3.5 w-3.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                        </svg>
                        <span>@kadokata.id</span>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#6E7180] sm:flex-row sm:items-center">
              <span>© 2026 KadoKata. Semua kartu dibuat untuk dibagikan dengan hangat.</span>
              <a
                href="#builder"
                className="font-semibold text-white transition hover:text-[#EFCEBE]"
              >
                Mulai buat ucapan →
              </a>
            </div>
          </footer>
        </motion.div>
      </div>

      {/* Subtle Giant Editorial Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none mt-8 overflow-hidden text-center text-[18vw] leading-[0.82] font-bold tracking-[-0.05em] text-white/[0.03] select-none"
      >
        KadoKata
      </div>
    </section>
  );
}
