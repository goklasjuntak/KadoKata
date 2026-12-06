import { useState } from 'react';
import {
  Crown,
  Gift,
  Lock,
  Music,
  Send,
  Sparkles,
  Wand2,
} from 'lucide-react';
import {
  getThemeById,
  MUSIC_OPTIONS,
  PRESET_MESSAGES,
  THEMES,
} from '../data/themes';
import { buildShareUrl } from '../utils/shareUrl';
import GreetingExperience from './GreetingExperience';
import ProUnlockModal from './ProUnlockModal';
import ShareModal from './ShareModal';

export default function CreatorStudio() {
  const [themeId, setThemeId] = useState('cozy-crimson');
  const [to, setTo] = useState('');
  const [from, setFrom] = useState('');
  const [message, setMessage] = useState(PRESET_MESSAGES[0].text);
  const [musicId, setMusicId] = useState('wish');

  const [isProUnlocked, setIsProUnlocked] = useState(() => {
    try {
      return localStorage.getItem('kadokata_pro') === '1';
    } catch {
      return false;
    }
  });

  const [showProModal, setShowProModal] = useState(false);
  const [shareUrl, setShareUrl] = useState('');

  const selectedTheme = getThemeById(themeId);
  const isLockedSelection = selectedTheme.isPro && !isProUnlocked;

  const greetingData = {
    themeId,
    to: to || 'Clarissa',
    from: from || 'Budi',
    message,
    musicId,
  };

  const handleUnlockPro = () => {
    setIsProUnlocked(true);
    try {
      localStorage.setItem('kadokata_pro', '1');
    } catch {
      // Ignore storage errors
    }
    setShowProModal(false);
  };

  const handleGenerate = (e) => {
    e.preventDefault();
    if (isLockedSelection) {
      setShowProModal(true);
      return;
    }
    const url = buildShareUrl({
      themeId,
      to: to.trim() || 'Sahabatku',
      from: from.trim() || 'Seseorang',
      message: message.trim(),
      musicId,
    });
    setShareUrl(url);
  };

  return (
    <div className="min-h-screen bg-[#08120e] text-slate-100">
      {/* Subtle ambient background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-rose-900/20 blur-3xl" />
        <div className="absolute top-1/3 -right-32 h-96 w-96 rounded-full bg-emerald-900/20 blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-white/10 bg-[#08120e]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-rose-600 to-amber-500 text-white shadow-md">
              <Gift className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif-display text-xl font-bold tracking-wide text-white">
                  KadoKata
                </span>
                <span className="rounded-full bg-rose-500/20 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-rose-300 uppercase">
                  Edisi Natal
                </span>
              </div>
              <p className="text-xs text-white/55">
                Kirim kehangatan Natal lewat kado kata-kata
              </p>
            </div>
          </div>

          {isProUnlocked ? (
            <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1.5 text-xs font-semibold text-amber-300">
              <Crown className="h-3.5 w-3.5" />
              <span>PRO Aktif</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setShowProModal(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/10 px-3.5 py-1.5 text-xs font-semibold text-amber-300 transition hover:bg-amber-400/20"
            >
              <Crown className="h-3.5 w-3.5" />
              <span>Buka Tema PRO</span>
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Form Creator */}
          <form
            onSubmit={handleGenerate}
            className="space-y-7 rounded-3xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm sm:p-7 lg:col-span-6"
          >
            <div>
              <h1 className="font-serif-display text-3xl font-bold text-white sm:text-4xl">
                Buat Kartu Ucapan Natal
              </h1>
              <p className="mt-1.5 text-sm text-white/65">
                Pilih tema, tulis pesan personal, lalu bagikan link interaktifnya ke
                orang terkasih.
              </p>
            </div>

            {/* 1. Theme Selector */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <label className="text-xs font-semibold tracking-wider text-white/80 uppercase">
                  1. Pilih Tema Kartu
                </label>
                <span className="text-xs text-white/50">
                  Klik untuk preview langsung
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {THEMES.map((theme) => {
                  const active = theme.id === themeId;
                  const locked = theme.isPro && !isProUnlocked;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => setThemeId(theme.id)}
                      className={`group relative flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                        active
                          ? 'border-amber-400 bg-amber-400/10 ring-1 ring-amber-400/40'
                          : 'border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.05]'
                      }`}
                    >
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${theme.previewBg} text-lg shadow-inner`}
                      >
                        {theme.ornament}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="text-sm font-semibold text-white">
                            {theme.name}
                          </span>
                          <span
                            className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                              theme.isPro
                                ? 'bg-amber-400/20 text-amber-300'
                                : 'bg-emerald-400/15 text-emerald-300'
                            }`}
                          >
                            {locked && <Lock className="h-2.5 w-2.5" />}
                            {theme.badge}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs leading-snug text-white/60">
                          {theme.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Recipient & Sender */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold tracking-wider text-white/80 uppercase">
                  Untuk Siapa
                </label>
                <input
                  type="text"
                  maxLength={40}
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  placeholder="Misal: Mama & Papa, Clarissa"
                  className="w-full rounded-xl border border-white/15 bg-black/30 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-amber-400/60 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold tracking-wider text-white/80 uppercase">
                  Dari Siapa
                </label>
                <input
                  type="text"
                  maxLength={40}
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  placeholder="Misal: Budi"
                  className="w-full rounded-xl border border-white/15 bg-black/30 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-amber-400/60 focus:outline-none"
                />
              </div>
            </div>

            {/* 3. Message & Presets */}
            <div>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs font-semibold tracking-wider text-white/80 uppercase">
                  Pesan Ucapan
                </label>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 text-[11px] text-white/50">
                    <Wand2 className="h-3 w-3" /> Ide cepat:
                  </span>
                  {PRESET_MESSAGES.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setMessage(preset.text)}
                      className="cursor-pointer rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[11px] text-white/80 transition hover:border-amber-400/50 hover:bg-amber-400/10 hover:text-amber-200"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <textarea
                rows={4}
                maxLength={500}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tulis pesan Natal hangatmu di sini..."
                className="w-full resize-none rounded-xl border border-white/15 bg-black/30 px-3.5 py-3 text-sm leading-relaxed text-white placeholder:text-white/35 focus:border-amber-400/60 focus:outline-none"
              />
              <div className="mt-1 text-right text-[11px] text-white/40">
                {message.length}/500 karakter
              </div>
            </div>

            {/* 4. Music Selection */}
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold tracking-wider text-white/80 uppercase">
                <Music className="h-3.5 w-3.5 text-amber-300" />
                <span>Musik Latar</span>
              </label>
              <select
                value={musicId}
                onChange={(e) => setMusicId(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#0e1a15] px-3.5 py-2.5 text-sm text-white focus:border-amber-400/60 focus:outline-none"
              >
                {MUSIC_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Submit CTA */}
            <button
              type="submit"
              className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold shadow-xl transition ${
                isLockedSelection
                  ? 'bg-gradient-to-r from-amber-300 to-amber-500 text-slate-950 hover:brightness-105'
                  : 'bg-gradient-to-r from-rose-600 via-rose-500 to-amber-500 text-white hover:brightness-110'
              }`}
            >
              {isLockedSelection ? (
                <>
                  <Crown className="h-4 w-4" />
                  <span>Buka Tema PRO untuk Bagikan</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>Buat &amp; Bagikan Link Ucapan</span>
                </>
              )}
            </button>
          </form>

          {/* Right Column: Live Interactive Preview */}
          <div className="lg:sticky lg:top-6 lg:col-span-6">
            <div className="mb-3 flex items-center justify-between px-1">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-white/75 uppercase">
                <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                <span>Live Preview (Coba Ketuk Amplopnya!)</span>
              </div>
              {isLockedSelection && (
                <span className="rounded-full bg-amber-400/15 px-2.5 py-0.5 text-[11px] font-medium text-amber-300">
                  Preview Tema PRO
                </span>
              )}
            </div>

            <div className="overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
              <GreetingExperience greeting={greetingData} isPreview />
            </div>
          </div>
        </div>
      </main>

      {shareUrl && (
        <ShareModal
          url={shareUrl}
          to={to || 'Sahabatku'}
          from={from || 'Seseorang'}
          onClose={() => setShareUrl('')}
        />
      )}

      {showProModal && (
        <ProUnlockModal
          onUnlock={handleUnlockPro}
          onClose={() => setShowProModal(false)}
        />
      )}
    </div>
  );
}
