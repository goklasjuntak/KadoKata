import { ArrowRight, Coffee } from 'lucide-react';

export default function Navbar({ isDark = false, onOpenDonate }) {
  return (
    <header
      className={`pointer-events-none fixed inset-x-0 top-0 z-50 flex h-[78px] items-center justify-between px-5 backdrop-blur-md transition-colors duration-300 sm:px-10 ${
        isDark
          ? 'border-b border-white/10 bg-[#12141B]/80'
          : 'border-b border-[#1F2430]/5 bg-[#F1ECEA]/80'
      }`}
    >
      {/* Logo */}
      <a
        href="#top"
        aria-label="KadoKata beranda"
        className={`pointer-events-auto flex items-center gap-2.5 transition-colors duration-300 ${
          isDark ? 'text-white' : 'text-[#1F2430]'
        }`}
      >
        <svg
          viewBox="0 0 48 48"
          className="h-10 w-10 sm:h-11 sm:w-11"
          fill="none"
        >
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
        <span className="text-lg font-bold tracking-[-0.03em]">KadoKata</span>
      </a>

      {/* Center Links */}
      <nav
        className={`pointer-events-auto hidden items-center gap-7 text-[15px] font-normal tracking-[-0.005em] transition-colors duration-300 md:flex ${
          isDark ? 'text-[#8C8F9A]' : 'text-[#938B90]'
        }`}
      >
        <a
          href="#top"
          className={`transition-colors ${
            isDark ? 'text-white hover:text-white' : 'text-[#1F2430] hover:text-[#1F2430]'
          }`}
        >
          Beranda
        </a>
        <a
          href="#showcase"
          className={`transition-colors ${
            isDark ? 'hover:text-white' : 'hover:text-[#1F2430]'
          }`}
        >
          5 Desain
        </a>
        <a
          href="#builder"
          className={`transition-colors ${
            isDark ? 'hover:text-white' : 'hover:text-[#1F2430]'
          }`}
        >
          Buat Kado
        </a>
        <a
          href="#manifesto"
          className={`transition-colors ${
            isDark ? 'hover:text-white' : 'hover:text-[#1F2430]'
          }`}
        >
          Filosofi
        </a>
        <button
          type="button"
          onClick={onOpenDonate}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold shadow-sm transition ${
            isDark
              ? 'bg-[#962032] text-white hover:bg-[#AD283C]'
              : 'bg-[#7D1827] text-[#F1ECEA] hover:bg-[#962032]'
          }`}
        >
          <Coffee className="h-3.5 w-3.5" />
          <span>Dukung Creator</span>
        </button>
      </nav>

      {/* Right CTA Pill */}
      <a
        href="#builder"
        className={`pointer-events-auto inline-flex h-[42px] items-center gap-2 rounded-[12px] px-4 pl-5 text-[15px] font-medium transition-all duration-200 ${
          isDark
            ? 'bg-white text-[#1F2430] hover:bg-[#EFCEBE]'
            : 'bg-[#1F2430] text-[#F1ECEA] hover:bg-[#2E3546]'
        }`}
      >
        <span>Buat Ucapan</span>
        <ArrowRight className="h-4 w-4" />
      </a>
    </header>
  );
}
