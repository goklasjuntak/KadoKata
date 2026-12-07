import { motion } from 'framer-motion';
import christmasTreeImg from '../assets/christmas-tree.png';
import logoWhiteImg from '../assets/kadokata-logo-white.png';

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
            <span className="text-[#6E7180]">kado nyata,</span> bukan sekadar{' '}
            <span className="inline-block rotate-2 rounded-[10px] bg-[#B0AEC6] px-3 py-0.5 align-middle text-[0.45em] font-semibold text-[#1F2430]">
              pesan singkat
            </span>{' '}
            yang tenggelam di chat.
          </h2>

          {/* Studio-grade Footer */}
          <footer className="mt-20 border-t border-white/10 pt-14">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
              <div className="md:col-span-5">
                <div className="inline-flex items-center">
                  <img
                    src={logoWhiteImg}
                    alt="KadoKata"
                    className="h-8 w-auto object-contain"
                  />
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
              <span>
                © 2026 KadoKata. Dibuat oleh{' '}
                <a
                  href="https://www.instagram.com/maydian.gps"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-white/85 transition hover:text-[#EFCEBE]"
                >
                  @maydian.gps
                </a>
              </span>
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

      {/* Winter Footer Scene: Snowbanks, Custom Christmas Trees & Snowman */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative mt-10 h-44 w-full overflow-hidden sm:h-52 lg:h-60"
      >
        {/* Back Snow Hill */}
        <svg
          viewBox="0 0 1440 240"
          preserveAspectRatio="xMidYMax slice"
          className="absolute inset-0 h-full w-full"
        >
          <path
            d="M0 240 L0 165 Q 320 115 680 165 T 1440 150 L 1440 240 Z"
            fill="#CBD5E1"
            opacity="0.22"
          />
        </svg>

        {/* Left Christmas Trees */}
        <img
          src={christmasTreeImg}
          alt=""
          className="absolute bottom-4 left-[4%] h-36 w-auto object-contain drop-shadow-lg sm:bottom-5 sm:left-[7%] sm:h-48"
        />
        <img
          src={christmasTreeImg}
          alt=""
          className="absolute bottom-5 left-[15%] hidden h-28 w-auto object-contain opacity-90 drop-shadow-md md:block"
        />

        {/* Right Christmas Tree */}
        <img
          src={christmasTreeImg}
          alt=""
          className="absolute right-[5%] bottom-4 h-36 w-auto object-contain drop-shadow-lg sm:right-[7%] sm:bottom-5 sm:h-48"
        />

        {/* Snowman + Foreground Snowbanks */}
        <svg
          viewBox="0 0 1440 240"
          preserveAspectRatio="xMidYMax slice"
          className="relative z-10 block h-full w-full"
        >
          {/* Cute Snowman on the Right-Center */}
          <g transform="translate(1060, 74)">
            <path d="M18 78 L-10 58 M-4 62 L-12 50" stroke="#5C3A21" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M62 78 L90 58 M84 62 L92 50" stroke="#5C3A21" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="40" cy="106" r="30" fill="#F8FAFC" />
            <circle cx="40" cy="68" r="22" fill="#FFFFFF" />
            <circle cx="40" cy="36" r="16" fill="#FFFFFF" />
            <rect x="24" y="48" width="32" height="8" rx="4" fill="#7D1827" />
            <rect x="44" y="52" width="8" height="20" rx="4" fill="#7D1827" />
            <rect x="22" y="20" width="36" height="5" rx="2.5" fill="#1F2430" />
            <rect x="28" y="4" width="24" height="17" rx="3" fill="#1F2430" />
            <rect x="28" y="16" width="24" height="3.5" fill="#7D1827" />
            <circle cx="34" cy="33" r="2.2" fill="#1F2430" />
            <circle cx="46" cy="33" r="2.2" fill="#1F2430" />
            <polygon points="40,36 53,39 40,41" fill="#F97316" />
            <circle cx="40" cy="68" r="2.5" fill="#1F2430" />
            <circle cx="40" cy="80" r="2.5" fill="#1F2430" />
          </g>

          {/* Foreground Snowbanks (Tumpukan Salju) */}
          <path
            d="M0 240 L0 185 Q 180 155 380 190 T 760 182 T 1140 175 T 1440 188 L 1440 240 Z"
            fill="#E2E8F0"
          />
          <path
            d="M0 240 L0 202 Q 260 178 520 204 T 1040 194 T 1440 206 L 1440 240 Z"
            fill="#F1ECEA"
          />
        </svg>
      </div>
    </section>
  );
}
