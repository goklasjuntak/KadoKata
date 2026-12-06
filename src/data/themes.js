export const THEMES = [
  {
    id: 'cozy-crimson',
    name: 'Cozy Crimson',
    subtitle: 'Merah hangat & sentuhan emas klasik',
    isPro: false,
    badge: 'Gratis',
    previewBg: 'from-rose-950 via-red-900 to-rose-950',
    pageBg: 'bg-gradient-to-br from-[#2a080d] via-[#4a0e17] to-[#1a0508]',
    cardBg: 'bg-gradient-to-b from-[#fffbf5] to-[#f8efe2]',
    cardText: 'text-[#2c1215]',
    accentText: 'text-[#9b1c2c]',
    borderColor: 'border-[#d4af37]/50',
    envelopeBody: 'from-[#8f1d2c] to-[#63101b]',
    envelopeFlap: 'from-[#a82436] to-[#7a1624]',
    sealColor: 'bg-amber-400 text-rose-950',
    snowColor: '#fff5e6',
    ornament: '🎄',
  },
  {
    id: 'evergreen-pine',
    name: 'Evergreen Pine',
    subtitle: 'Hijau cemara tenang & salju lembut',
    isPro: false,
    badge: 'Gratis',
    previewBg: 'from-emerald-950 via-teal-900 to-emerald-950',
    pageBg: 'bg-gradient-to-br from-[#071a14] via-[#0f2e24] to-[#05110d]',
    cardBg: 'bg-gradient-to-b from-[#f6fbf8] to-[#e6f2ec]',
    cardText: 'text-[#0e2920]',
    accentText: 'text-[#14533e]',
    borderColor: 'border-emerald-700/25',
    envelopeBody: 'from-[#164e3b] to-[#0d3326]',
    envelopeFlap: 'from-[#1d634b] to-[#124030]',
    sealColor: 'bg-amber-300 text-emerald-950',
    snowColor: '#e8fff6',
    ornament: '❄️',
  },
  {
    id: 'midnight-starlight',
    name: 'Midnight Starlight',
    subtitle: 'Langit malam berbintang & kilau perak',
    isPro: true,
    badge: 'PRO',
    previewBg: 'from-slate-950 via-indigo-950 to-slate-900',
    pageBg: 'bg-gradient-to-br from-[#070b1e] via-[#131b3a] to-[#050814]',
    cardBg: 'bg-gradient-to-b from-[#131a36] to-[#0b1024]',
    cardText: 'text-slate-100',
    accentText: 'text-amber-300',
    borderColor: 'border-amber-300/35',
    envelopeBody: 'from-[#1c254d] to-[#101633]',
    envelopeFlap: 'from-[#273366] to-[#161e40]',
    sealColor: 'bg-amber-300 text-slate-950',
    snowColor: '#dbeafe',
    ornament: '✨',
  },
  {
    id: 'golden-hearth',
    name: 'Golden Hearth',
    subtitle: 'Nuansa perapian hangat & cokelat kayu',
    isPro: true,
    badge: 'PRO',
    previewBg: 'from-amber-950 via-stone-900 to-amber-950',
    pageBg: 'bg-gradient-to-br from-[#1f1209] via-[#361f0e] to-[#140b05]',
    cardBg: 'bg-gradient-to-b from-[#fdf8f0] to-[#f3e5d0]',
    cardText: 'text-[#2b180a]',
    accentText: 'text-[#b45309]',
    borderColor: 'border-amber-600/35',
    envelopeBody: 'from-[#78350f] to-[#451a03]',
    envelopeFlap: 'from-[#92400e] to-[#592306]',
    sealColor: 'bg-rose-600 text-amber-50',
    snowColor: '#fef3c7',
    ornament: '🕯️',
  },
];

export const MUSIC_OPTIONS = [
  { id: 'wish', label: 'We Wish You a Merry Christmas (Kotak Musik)' },
  { id: 'silent', label: 'Silent Night (Kotak Musik Lembut)' },
  { id: 'none', label: 'Tanpa Musik' },
];

export const PRESET_MESSAGES = [
  {
    label: 'Keluarga',
    text: 'Selamat Natal! Semoga damai, sukacita, dan kehangatan selalu memenuhi rumah kita. Terima kasih sudah menjadi tempat pulang yang paling indah sepanjang tahun ini.',
  },
  {
    label: 'Pasangan',
    text: 'Merry Christmas, sayang. Natal tahun ini terasa jauh lebih berarti karena ada kamu di sisiku. Semoga kita terus bertumbuh bersama dalam kasih dan kebahagiaan.',
  },
  {
    label: 'Sahabat',
    text: 'Selamat Natal! Semoga semua harapan baikmu terwujud, kesehatan selalu menyertai, dan kita tetap punya banyak alasan untuk tertawa bareng di tahun yang baru.',
  },
  {
    label: 'Rekan Kerja',
    text: 'Selamat Hari Natal dan menyambut Tahun Baru! Terima kasih atas kerja sama dan energi positifnya tahun ini. Semoga damai dan kesuksesan menyertai langkah kita ke depan.',
  },
];

// Kode voucher demo untuk membuka tema PRO pada MVP statis
export const VALID_PRO_CODES = ['NATAL2026', 'KADOKATA', 'PRO'];

export function getThemeById(id) {
  return THEMES.find((t) => t.id === id) || THEMES[0];
}
