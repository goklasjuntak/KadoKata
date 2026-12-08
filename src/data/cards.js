// 5 Slot Desain Kartu KadoKata (Rasio 3:4)
// Cara mengganti dengan desain sendiri:
// Taruh file gambar kamu di folder `public/cards/` dengan nama:
// card-1.png, card-2.png, card-3.png, card-4.png, card-5.png
// Jika file belum ada, kartu otomatis menampilkan placeholder editorial.

export const CARD_DESIGNS = [
  {
    id: 'card-1',
    number: '01',
    name: 'Dawn Pine',
    subtitle: 'Minimalis hijau sage & salju fajar',
    imageSrc: '/cards/card-1.webp',
    placeholderBg: 'from-[#C0C9D9] via-[#BAD9E6] to-[#EBC9AE]',
    accentColor: '#1F2430',
    tagColor: '#DDAD95',
    editionNote: 'Damai & Kehangatan Natal',
  },
  {
    id: 'card-2',
    number: '02',
    name: 'Blush Noel',
    subtitle: 'Nuansa pastel persik & pita klasik',
    imageSrc: '/cards/card-2.webp',
    placeholderBg: 'from-[#EFCEBE] via-[#DDAD95] to-[#BF9FA5]',
    accentColor: '#1F2430',
    tagColor: '#F1ECEA',
    editionNote: 'Kasih yang Selalu Tinggal',
  },
  {
    id: 'card-3',
    number: '03',
    name: 'Harbour Eve',
    subtitle: 'Biru pelabuhan tenang di malam Natal',
    imageSrc: '/cards/card-3.webp',
    placeholderBg: 'from-[#7DA3BB] via-[#B0AEC6] to-[#EFCEBE]',
    accentColor: '#1F2430',
    tagColor: '#BAD9E6',
    editionNote: 'Harapan Baru di Tahun Mendatang',
  },
  {
    id: 'card-4',
    number: '04',
    name: 'Midnight Slate',
    subtitle: 'Gelap elegan & kilau bintang senja',
    imageSrc: '/cards/card-4.webp',
    placeholderBg: 'from-[#1F2430] via-[#4C6165] to-[#938B90]',
    accentColor: '#F1ECEA',
    tagColor: '#DDAD95',
    editionNote: 'Cahaya di Malam Kudus',
  },
  {
    id: 'card-5',
    number: '05',
    name: 'Golden Sand',
    subtitle: 'Hangat keemasan & kesan timeless',
    imageSrc: '/cards/card-5.webp',
    placeholderBg: 'from-[#EBC9AE] via-[#DDAD95] to-[#C0C9D9]',
    accentColor: '#1F2430',
    tagColor: '#B0AEC6',
    editionNote: 'Sukacita untuk Orang Terkasih',
  },
];

export function getCardById(id) {
  return CARD_DESIGNS.find((c) => c.id === id) || CARD_DESIGNS[0];
}
