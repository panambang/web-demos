// Content for the wedding decoration demo. Kembang Gading Dekorasi is a fictional business:
// names, prices, reviews, booked dates and phone numbers are made up.
// Photos come from Unsplash and illustrate each style; they are not this business's work.

export const biz = {
  name: 'Kembang Gading Dekorasi',
  short: 'Kembang Gading',
  since: 2014,
  city: 'Pekanbaru',
  area: 'Pekanbaru, Kampar, Siak, Pelalawan',
  rating: '4,8',
  reviews: '219',
  events: '600+',
  phone: '0812-0000-2014',
  instagram: '@kembanggading.demo',
  workshop: 'Tampan, Pekanbaru',
};

export const img = {
  hero: 'photo-1745573673583-a51f665ae48e',
  heroSide: 'photo-1769812344099-8e52466aea8e',
};

export type Theme = { id: string; name: string; photo: string; text: string; swatch: string[]; items: string[]; from: number };

export const themes: Theme[] = [
  {
    id: 'klasik',
    name: 'Klasik emas',
    photo: 'photo-1745573673583-a51f665ae48e',
    text: 'Pelaminan megah dengan drapery krem, bunga merah-putih dan lampu hangat. Cocok untuk resepsi gedung dan adat Melayu.',
    swatch: ['#7a1d1d', '#d6b26a', '#f3e7cf', '#2f4a2c'],
    items: ['Pelaminan 8 m + kursi pengantin', 'Drapery & backdrop bunga segar', 'Standing flower 6 titik', 'Karpet jalan pengantin'],
    from: 25000000,
  },
  {
    id: 'putih',
    name: 'Putih modern',
    photo: 'photo-1738225734899-30852be7e396',
    text: 'Lengkung putih, bunga putih dan rumput sintetis. Bersih, terang, bagus di foto dan video.',
    swatch: ['#ffffff', '#e8e4da', '#9fb59a', '#3d4a3a'],
    items: ['Panggung lengkung modern 6 m', 'Rangkaian bunga putih', 'Lorong rumput sintetis', 'Lighting putih hangat'],
    from: 18000000,
  },
  {
    id: 'garden',
    name: 'Garden outdoor',
    photo: 'photo-1757589227072-0dd17af42433',
    text: 'Gerbang bunga, kursi tamu putih dan lorong taman. Untuk akad pagi di halaman, villa atau resort.',
    swatch: ['#c9a6b4', '#a5b9c9', '#f4efe6', '#5c6b4e'],
    items: ['Gerbang bunga akad', 'Kursi tiffany 100 pcs', 'Lorong bunga 12 m', 'Meja akad & kain'],
    from: 12000000,
  },
  {
    id: 'pink',
    name: 'Floral pink',
    photo: 'photo-1633443682042-17462ad4ad76',
    text: 'Dinding bunga pink-ungu dan sofa beludru. Romantis, cocok untuk lamaran, siraman dan resepsi intim.',
    swatch: ['#e7a1c4', '#b98ad0', '#fbe9ef', '#6f3b5b'],
    items: ['Flower wall 4 m', 'Sofa pengantin beludru', 'Lighting pink', 'Meja kue & photobooth mini'],
    from: 9500000,
  },
  {
    id: 'tenda',
    name: 'Tenda rumah',
    photo: 'photo-1714004941173-0054629146c2',
    text: 'Tenda dekorasi plafon kain, lampu gantung dan pelaminan. Halaman rumah terasa seperti gedung.',
    swatch: ['#f6f1e6', '#d9c3a0', '#7b6a55', '#2b2b2b'],
    items: ['Tenda dekor plafon kain', 'Lampu gantung & string light', 'Pelaminan 6 m', 'Meja prasmanan berkain'],
    from: 18000000,
  },
];

export type Pkg = { id: string; name: string; price: number; tag: string; items: string[]; hot?: boolean };

export const packages: Pkg[] = [
  {
    id: 'akad',
    name: 'Akad di rumah',
    price: 8500000,
    tag: 'Untuk ±100 tamu',
    items: ['Backdrop akad 4 m + meja akad', 'Standing flower 2 titik', 'Kursi tiffany 50 pcs', 'Karpet & lighting'],
  },
  {
    id: 'rumah',
    name: 'Rumah + tenda',
    price: 18000000,
    tag: 'Untuk ±400 tamu',
    hot: true,
    items: ['Tenda dekor 10 × 20 m', 'Pelaminan 6 m + kursi pengantin', 'Gerbang janur / welcome gate', 'Kursi tamu 300 pcs + cover', 'Meja prasmanan 4 set'],
  },
  {
    id: 'gedung',
    name: 'Resepsi gedung',
    price: 25000000,
    tag: 'Untuk ±800 tamu',
    items: ['Pelaminan 8 m bunga segar', 'Jalan pengantin + standing flower 6 titik', 'Photobooth & meja penerima tamu', 'Lighting panggung', 'Tim 12 orang, pasang H-1'],
  },
];

/** Package builder prices. */
export const builder = {
  venues: [
    { id: 'rumah', label: 'Rumah', base: 6000000 },
    { id: 'gedung', label: 'Gedung', base: 9000000 },
    { id: 'outdoor', label: 'Outdoor', base: 7500000 },
  ],
  stages: [
    { id: '6', label: '6 m', price: 4000000 },
    { id: '8', label: '8 m', price: 7000000 },
    { id: '10', label: '10 m', price: 11000000 },
  ],
  tent: 4500000,
  chair: 9000,
  addons: [
    { id: 'gate', label: 'Gerbang janur / welcome gate', price: 1500000 },
    { id: 'photobooth', label: 'Photobooth', price: 2000000 },
    { id: 'aisle', label: 'Jalan pengantin + standing flower', price: 2500000 },
    { id: 'light', label: 'Chandelier & lighting', price: 3000000 },
  ],
  dpRate: 0.3,
};

export const gallery = [
  { id: 'photo-1745573673583-a51f665ae48e', cat: 'Pelaminan', alt: 'Pelaminan klasik dengan drapery krem dan bunga merah' },
  { id: 'photo-1762709118823-7fe9c9afa8ff', cat: 'Pelaminan', alt: 'Panggung pengantin dengan sofa krem dan bunga warna-warni' },
  { id: 'photo-1745573673043-43a4f3b91466', cat: 'Pelaminan', alt: 'Gerbang bunga putih di ruang resepsi berlampu' },
  { id: 'photo-1633443682042-17462ad4ad76', cat: 'Pelaminan', alt: 'Dinding bunga pink dan sofa beludru' },
  { id: 'photo-1757589227072-0dd17af42433', cat: 'Outdoor', alt: 'Gerbang bunga dan kursi putih untuk akad outdoor' },
  { id: 'photo-1469371670807-013ccf25f16a', cat: 'Outdoor', alt: 'Lorong bunga pink dan putih di taman' },
  { id: 'photo-1523438885200-e635ba2c371e', cat: 'Outdoor', alt: 'Gazebo putih dengan rangkaian bunga' },
  { id: 'photo-1529636798458-92182e662485', cat: 'Outdoor', alt: 'Buket bunga digantung di gerbang kayu' },
  { id: 'photo-1769812344099-8e52466aea8e', cat: 'Meja & detail', alt: 'Meja tamu dengan bunga putih dan lilin' },
  { id: 'photo-1769812343353-ae6ca1250bc2', cat: 'Meja & detail', alt: 'Meja dengan centerpiece bunga dan tempat lilin tinggi' },
  { id: 'photo-1561593367-66c79c2294e6', cat: 'Meja & detail', alt: 'Meja panjang dengan rangkaian bunga dan gelas' },
  { id: 'photo-1560117531-02eeab8e3593', cat: 'Meja & detail', alt: 'Kue pengantin lima tingkat dikelilingi bunga dan kristal' },
];

export const steps = [
  { t: 'Konsultasi & survei', d: 'Gratis. Kami lihat lokasi, ukur panggung, catat warna busana.' },
  { t: 'Konsep & moodboard', d: 'Sketsa pelaminan + palet warna dikirim lewat WA, revisi sampai cocok.' },
  { t: 'DP 30%', d: 'Tanggal dikunci. Sisa dilunasi H-7.' },
  { t: 'Pasang H-1', d: 'Tim datang sore sebelum acara, semua siap sebelum tamu datang.' },
  { t: 'Bongkar H+1', d: 'Lokasi dikembalikan bersih. Kamu tinggal istirahat.' },
];

export const reviews = [
  { name: 'Putri & Arif', when: 'Resepsi gedung, Nov 2026', text: 'Pelaminannya persis seperti sketsa, malah lebih bagus. Bunganya segar sampai acara selesai malam.' },
  { name: 'Bu Rahmah', when: 'Rumah + tenda, Okt 2026', text: 'Halaman rumah kami jadi seperti gedung. Tim pasang rapi, bongkarnya juga bersih.' },
  { name: 'Dinda S.', when: 'Akad outdoor, Sep 2026', text: 'Konsultasinya sabar, warnanya dicocokkan dengan kebaya saya. Hasil foto bagus semua.' },
];

export const faq = [
  { q: 'Berapa lama sebelum acara sebaiknya booking?', a: 'Untuk Sabtu-Minggu di musim nikah, 3–6 bulan sebelumnya. Hari biasa sering masih bisa 1 bulan sebelumnya.' },
  { q: 'Bisa pakai bunga segar semua?', a: 'Bisa. Paket standar memakai campuran bunga segar dan artificial premium; full bunga segar ada tambahan biaya sesuai musim.' },
  { q: 'Melayani luar Pekanbaru?', a: 'Kampar, Siak dan Pelalawan tanpa biaya tambahan. Di luar itu ada biaya transport dan menginap tim.' },
  { q: 'Bisa custom tema adat?', a: 'Bisa: Melayu Riau, Minang, Jawa dan Batak. Kirim referensi, kami buatkan sketsa dulu.' },
];

/**
 * Example availability so the calendar looks real. A client build reads booked
 * dates from the owner's Google Sheet instead.
 */
export function slotsFor(iso: string): 'penuh' | 'sisa' | 'kosong' {
  const d = new Date(iso + 'T00:00:00Z');
  const dow = d.getUTCDay();
  const n = d.getUTCDate() * 5 + d.getUTCMonth() * 11;
  if (dow === 0 || dow === 6) return n % 4 === 0 ? 'sisa' : 'penuh';
  return n % 7 === 0 ? 'sisa' : 'kosong';
}
