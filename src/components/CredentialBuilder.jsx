import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CARD_DESIGNS, getCardById } from '../data/cards';
import { buildCredentialUrl, buildShortCredentialUrl, generateCredentialId } from '../utils/shareUrl';
import { saveGreetingToSupabase } from '../utils/supabase';
import CardArtwork from './CardArtwork';
import InteractiveTiltCard from './InteractiveTiltCard';

const FOOTER_STYLES = [
  { id: 'glass', label: 'Frosted Glass' },
  { id: 'scrim', label: 'Tanpa Kotak (Gradient)' },
  { id: 'minimal', label: 'Kapsul Gelap' },
  { id: 'stamp', label: 'Garis Minimalis' },
];

const MUSIC_CHOICES = [
  { id: 'wish', label: 'We Wish You a Merry Christmas' },
  { id: 'silent', label: 'Silent Night (Lembut)' },
  { id: 'none', label: 'Tanpa Musik' },
];

export default function CredentialBuilder({
  selectedCardId,
  onSelectCard,
  onShareReady,
}) {
  const [to, setTo] = useState('');
  const [from, setFrom] = useState('');
  const [message, setMessage] = useState('');
  const [footerStyle, setFooterStyle] = useState('glass');
  const [musicId, setMusicId] = useState('wish');
  const [isPublishing, setIsPublishing] = useState(false);
  const [cardError, setCardError] = useState(false);
  const credId = useMemo(() => generateCredentialId(), []);

  const selectedCard = selectedCardId ? getCardById(selectedCardId) : null;
  const previewCard = selectedCard || CARD_DESIGNS[0];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedCard) {
      setCardError(true);
      return;
    }
    setCardError(false);
    setIsPublishing(true);

    const payload = {
      cardId: selectedCard.id,
      to: to.trim() || 'Orang Terkasih',
      from: from.trim() || 'Seseorang',
      credId,
      issuedAt: 'Desember 2026',
      footerStyle,
      musicId,
      message: message.trim(),
    };

    let url = '';
    try {
      const shortId = await saveGreetingToSupabase(payload);
      if (shortId) {
        url = buildShortCredentialUrl({
          to: payload.to,
          from: payload.from,
          id: shortId,
        });
      }
    } catch {
      // Fallback to URL-encoded link if Supabase is unreachable
    }

    if (!url) {
      url = buildCredentialUrl(payload);
    }

    setIsPublishing(false);
    onShareReady({
      url,
      to: payload.to,
      from: payload.from,
      credId,
      cardName: selectedCard.name,
    });
  };

  return (
    <section
      id="builder"
      className="relative z-10 border-t border-[#1F2430]/10 bg-[#F1ECEA] px-5 py-20 sm:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 max-w-2xl">
          <span className="inline-block rounded-full bg-[#1F2430]/6 px-3 py-1 text-xs font-semibold tracking-wider text-[#938B90] uppercase">
            Penerbitan KadoKata
          </span>
          <h2 className="font-serif-editorial mt-3 text-3xl font-semibold tracking-[-0.02em] text-[#1F2430] sm:text-5xl">
            Isi nama <span className="italic text-[#7D1827]">penerima</span> &amp; pengirim
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5B5A62] sm:text-base">
            Pilih desain favoritmu, tulis nama serta ucapan singkat, lalu
            kirimkan dalam amplop Natal yang berkesan.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-7 rounded-3xl border border-[#1F2430]/10 bg-white/70 p-6 shadow-[0_20px_50px_rgba(31,36,48,0.06)] backdrop-blur-sm sm:p-8 lg:col-span-7"
          >
            {/* 5 Card Slots Selector */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <label className="text-xs font-semibold tracking-wider text-[#1F2430] uppercase">
                  1. Pilih Desain Kartu (5 Edisi)
                </label>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                {CARD_DESIGNS.map((card) => {
                  const active = card.id === selectedCardId;

                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => {
                        onSelectCard(card.id);
                        setCardError(false);
                      }}
                      className={`group relative cursor-pointer rounded-2xl border p-2 text-left transition-all ${
                        active
                          ? 'border-[#1F2430] bg-[#1F2430] text-[#F1ECEA] shadow-md'
                          : 'border-[#1F2430]/10 bg-white/80 text-[#1F2430] hover:border-[#1F2430]/35'
                      }`}
                    >
                      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#1F2430]/5">
                        <img
                          src={card.imageSrc}
                          alt={card.name}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="mt-2 flex items-center justify-between px-0.5">
                        <span className="truncate text-[11px] font-semibold">
                          {card.name}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Credential Fields (Hanya Nama Tujuan & Nama Pembuat) */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold tracking-wider text-[#1F2430] uppercase">
                  2. Nama Penerima
                </label>
                <input
                  type="text"
                  required
                  maxLength={45}
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  placeholder="Contoh: Clarissa"
                  className="w-full rounded-xl border border-[#1F2430]/15 bg-white px-4 py-3 text-sm font-medium text-[#1F2430] placeholder:text-[#938B90] focus:border-[#1F2430] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold tracking-wider text-[#1F2430] uppercase">
                  3. Nama Pengirim
                </label>
                <input
                  type="text"
                  required
                  maxLength={45}
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  placeholder="Contoh: Budi"
                  className="w-full rounded-xl border border-[#1F2430]/15 bg-white px-4 py-3 text-sm font-medium text-[#1F2430] placeholder:text-[#938B90] focus:border-[#1F2430] focus:outline-none"
                />
              </div>
            </div>

            {/* 4. Optional Custom Greeting Message */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-xs font-semibold tracking-wider text-[#1F2430] uppercase">
                  4. Pesan Ucapan (Opsional)
                </label>
                <span className="text-[11px] text-[#938B90]">
                  Tampil di halaman detail penerima
                </span>
              </div>
              <textarea
                rows={3}
                maxLength={350}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Contoh: Selamat Natal Mom! Terima kasih sudah selalu jadi rumah paling hangat untuk kami."
                className="w-full resize-none rounded-xl border border-[#1F2430]/15 bg-white px-4 py-3 text-sm leading-relaxed text-[#1F2430] placeholder:text-[#938B90] focus:border-[#1F2430] focus:outline-none"
              />
              <div className="mt-1 text-right text-[11px] font-medium text-[#938B90]">
                {message.length}/350 karakter
              </div>
            </div>

            {/* 5. Footer Style Options */}
            <div>
              <label className="mb-2 block text-xs font-semibold tracking-wider text-[#1F2430] uppercase">
                5. Gaya Label Nama di Kartu
              </label>
              <div className="flex flex-wrap gap-2">
                {FOOTER_STYLES.map((style) => (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => setFooterStyle(style.id)}
                    className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                      footerStyle === style.id
                        ? 'border-[#1F2430] bg-[#1F2430] text-[#F1ECEA]'
                        : 'border-[#1F2430]/15 bg-white text-[#1F2430] hover:border-[#1F2430]/40'
                    }`}
                  >
                    {style.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 6. Music Choice */}
            <div>
              <label className="mb-2 block text-xs font-semibold tracking-wider text-[#1F2430] uppercase">
                6. Musik Latar Amplop
              </label>
              <div className="flex flex-wrap gap-2">
                {MUSIC_CHOICES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMusicId(m.id)}
                    className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                      musicId === m.id
                        ? 'border-[#7D1827] bg-[#7D1827] text-[#F1ECEA]'
                        : 'border-[#1F2430]/15 bg-white text-[#1F2430] hover:border-[#1F2430]/40'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Credential Meta Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#F1ECEA] px-4 py-3 text-xs text-[#5B5A62]">
              <span>
                Kartu Terpilih:{' '}
                <strong className="text-[#1F2430]">
                  {selectedCard ? selectedCard.name : 'Belum dipilih'}
                </strong>
              </span>
              <span>Natal 2026</span>
            </div>

            {cardError && (
              <p className="text-xs font-medium text-[#7D1827]">
                Pilih salah satu desain kartu di atas terlebih dahulu ya.
              </p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isPublishing}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-[14px] bg-[#1F2430] px-6 py-4 text-sm font-semibold text-[#F1ECEA] transition-all hover:bg-[#2E3546] disabled:opacity-60"
            >
              <span>
                {isPublishing ? 'Menerbitkan Link...' : 'Terbitkan Link KadoKata'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Right: Live Credential Preview */}
          <div className="flex flex-col items-center lg:col-span-5">
            <div className="mb-3 flex w-full max-w-[340px] items-center justify-between text-xs font-semibold tracking-wider text-[#938B90] uppercase">
              <span>Live Preview Credential</span>
              <span>3:4</span>
            </div>

            <InteractiveTiltCard className="w-full max-w-[340px]">
              <CardArtwork
                card={previewCard}
                to={to || 'Clarissa'}
                from={from || 'Budi'}
                footerStyle={footerStyle}
                showCredentialOverlay
              />
            </InteractiveTiltCard>

            <p className="mt-4 max-w-[340px] text-center text-xs text-[#938B90]">
              Tampilan kartu yang akan diterima oleh{' '}
              <strong className="text-[#1F2430]">{to || 'penerima'}</strong>{' '}
              saat membuka link credential.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
