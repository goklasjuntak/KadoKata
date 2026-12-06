import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  MessageCircle,
  QrCode,
  ShieldCheck,
  X,
} from 'lucide-react';
import QRCode from 'qrcode';

export default function ShareModal({ shareData, onClose }) {
  const [copied, setCopied] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState('');
  const { url, to, from, credId, cardName } = shareData;

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(url, {
      width: 480,
      margin: 2,
      color: {
        dark: '#1F2430',
        light: '#FFFFFF',
      },
    })
      .then((dataUrl) => {
        if (active) setQrDataUrl(dataUrl);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [url]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const input = document.createElement('input');
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleDownloadQr = () => {
    if (!qrDataUrl) return;
    const a = document.createElement('a');
    const safeName = (to || 'natal').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    a.href = qrDataUrl;
    a.download = `KadoKata-QR-${safeName}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const whatsappText = encodeURIComponent(
    `Hai ${to}! 🎄✨\nAku kirimkan KadoKata Natal (${cardName}) khusus buat kamu dari ${from}.\n\nBuka kartu ucapanmu di sini:\n${url}`
  );
  const whatsappUrl = `https://wa.me/?text=${whatsappText}`;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#12141B]/70 p-4 backdrop-blur-sm"
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-3xl border border-[#1F2430]/10 bg-[#F1ECEA] p-6 text-[#1F2430] shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup"
          className="absolute top-4 right-4 z-30 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#938B90] transition hover:bg-[#1F2430]/10 hover:text-[#1F2430]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#EFCEBE] px-3 py-1 text-xs font-semibold text-[#1F2430]">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
          <span>Credential &amp; QR Siap Dikirim</span>
        </div>

        <h3 className="text-2xl font-semibold tracking-[-0.03em]">
          Link untuk {to}
        </h3>
        <p className="mt-1 text-sm text-[#5B5A62]">
          Edisi <strong className="text-[#1F2430]">{cardName}</strong> • Dari{' '}
          <strong className="text-[#1F2430]">{from}</strong>
        </p>

        {/* QR Code Card (WishQR style) */}
        <div className="mt-4 flex items-center gap-4 rounded-2xl border border-[#1F2430]/10 bg-white p-3.5 shadow-sm">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#1F2430]/10 bg-white p-1">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt={`QR Code untuk ${to}`}
                className="h-full w-full object-contain"
              />
            ) : (
              <QrCode className="h-8 w-8 text-[#938B90]" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-[#1F2430]">
              QR Code KadoKata
            </p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-[#5B5A62]">
              Cetak atau tempel di hampers/kado fisik agar penerima bisa scan
              langsung dari kamera HP.
            </p>
            <button
              type="button"
              onClick={handleDownloadQr}
              disabled={!qrDataUrl}
              className="mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#1F2430]/8 px-3 py-1.5 text-xs font-semibold text-[#1F2430] transition hover:bg-[#1F2430]/15 disabled:opacity-50"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download QR (PNG)</span>
            </button>
          </div>
        </div>

        {/* Copy Link */}
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#1F2430]/15 bg-white p-2">
          <input
            type="text"
            readOnly
            value={url}
            className="w-full truncate bg-transparent px-2 text-xs text-[#1F2430] focus:outline-none"
          />
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-[#1F2430] px-3 py-2 text-xs font-semibold text-[#F1ECEA] transition hover:bg-[#2E3546]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span>Tersalin</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Salin</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Kirim WhatsApp</span>
          </a>

          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#1F2430]/15 bg-white px-4 py-3 text-sm font-semibold text-[#1F2430] transition hover:bg-white/70"
          >
            <ExternalLink className="h-4 w-4" />
            <span>Lihat Kado</span>
          </a>
        </div>
      </motion.div>
    </div>
  );
}
