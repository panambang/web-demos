// Content for the makeup artist (MUA) demo. Laksmi Rias & Busana is a fictional business:
// names, prices, reviews, booked dates and phone numbers are made up.
// Photos come from Unsplash; the people in them are not clients of this business.

export const biz = {
  name: 'Laksmi Rias & Busana',
  short: 'Laksmi',
  since: 2017,
  city: 'Semarang',
  area: 'Semarang, Ungaran, Kendal, Demak',
  rating: '4,9',
  reviews: '173',
  phone: '0812-0000-2017',
  instagram: '@laksmirias.demo',
  studio: 'Banyumanik, Semarang',
};

export const img = {
  hero: 'photo-1788065913600-33e6bffbc338',
  heroAlt: 'photo-1650377509428-11e7fe8614a9',
  process: 'photo-1774814304885-bb5cc796a6c3',
  kit: 'photo-1764269719546-afc8567db7c6',
};

export type Pkg = { id: string; name: string; price: number; note: string; items: string[]; hot?: boolean };
export type Tab = { id: string; label: string; pkgs: Pkg[] };

export const pricelist: Tab[] = [
  {
    id: 'pengantin',
    label: 'Pengantin',
    pkgs: [
      {
        id: 'akad',
        name: 'Akad saja',
        price: 2500000,
        note: '1 look, hijab atau non-hijab',
        items: ['Makeup & hijab do / hairdo pengantin', 'Bulu mata & softlens', 'Melati ronce sederhana', '1× retouch sebelum foto'],
      },
      {
        id: 'akad-resepsi',
        name: 'Akad + Resepsi',
        price: 4500000,
        note: '2 look di hari yang sama',
        hot: true,
        items: ['2 look makeup & hijab do / sanggul', 'Makeup pengantin pria', 'Siger / paes sesuai adat', 'Retouch sampai acara selesai'],
      },
      {
        id: 'lengkap',
        name: 'Paket lengkap + busana',
        price: 8500000,
        note: 'Rias + busana akad & resepsi',
        items: ['Semua isi Akad + Resepsi', 'Busana akad & resepsi (pengantin wanita & pria)', 'Makeup 2 ibu & 2 among tamu', 'Aksesoris lengkap & beskap'],
      },
    ],
  },
  {
    id: 'acara',
    label: 'Lamaran & wisuda',
    pkgs: [
      {
        id: 'lamaran',
        name: 'Lamaran / engagement',
        price: 1200000,
        note: 'Makeup + hijab do',
        items: ['Makeup flawless tahan 10 jam', 'Hijab do / hairdo', 'Bulu mata', 'Konsultasi warna dengan busana'],
      },
      {
        id: 'wisuda',
        name: 'Wisuda',
        price: 450000,
        note: 'Di studio, +Rp100 rb datang ke rumah',
        hot: true,
        items: ['Makeup natural glowing', 'Hijab do / hairdo', 'Bulu mata', 'Jadwal mulai 03.30'],
      },
      {
        id: 'party',
        name: 'Kondangan / party',
        price: 400000,
        note: 'Untuk tamu & bridesmaid',
        items: ['Makeup soft glam', 'Hijab do / hairdo simpel', 'Bulu mata', 'Touch-up kit kecil'],
      },
    ],
  },
  {
    id: 'keluarga',
    label: 'Keluarga',
    pkgs: [
      { id: 'ibu', name: 'Ibu pengantin', price: 500000, note: 'per orang', items: ['Makeup & hijab do / sanggul', 'Bulu mata', 'Datang bersama tim pengantin'] },
      { id: 'among', name: 'Among tamu / bridesmaid', price: 300000, note: 'per orang, min. 3 orang', hot: true, items: ['Makeup seragam satu tema', 'Hijab do simpel', 'Bulu mata'] },
      { id: 'hijab', name: 'Hijab do saja', price: 150000, note: 'per orang', items: ['Hijab do sesuai busana', 'Jarum & ciput disediakan'] },
    ],
  },
];

/** Packages that can be the base of the calculator. */
export const bases = ['akad', 'akad-resepsi', 'lengkap', 'lamaran', 'wisuda'];

export const extras = { ibu: 500000, among: 300000, outOfTown: 300000, dpRate: 0.3 };

export type Attire = { id: string; name: string; color: string; photo: string; price: number; sizes: string };

export const colors = [
  { id: 'putih', label: 'Putih', hex: '#f7f3ec' },
  { id: 'gold', label: 'Krem & gold', hex: '#d7b98a' },
  { id: 'pink', label: 'Pink', hex: '#e7a3a6' },
  { id: 'kuning', label: 'Kuning', hex: '#e9b632' },
  { id: 'navy', label: 'Navy', hex: '#26325c' },
];

export const attire: Attire[] = [
  { id: 'a1', name: 'Kebaya akad putih payet', color: 'putih', photo: 'photo-1636565024907-6f105fd5b52e', price: 1500000, sizes: 'S–XL' },
  { id: 'a2', name: 'Set akad putih + melati', color: 'putih', photo: 'photo-1771495307120-dd557e4db001', price: 1800000, sizes: 'S–XXL' },
  { id: 'a3', name: 'Siger Sunda + kebaya putih', color: 'putih', photo: 'photo-1650377509428-11e7fe8614a9', price: 2200000, sizes: 'S–XL' },
  { id: 'a4', name: 'Kebaya akad gold', color: 'gold', photo: 'photo-1788065913600-33e6bffbc338', price: 2000000, sizes: 'M–XXL' },
  { id: 'a5', name: 'Kebaya brokat dusty pink', color: 'pink', photo: 'photo-1614226931943-f31400839ef3', price: 450000, sizes: 'S–L' },
  { id: 'a6', name: 'Kebaya encim kuning', color: 'kuning', photo: 'photo-1711546643604-36ca2fb5918e', price: 350000, sizes: 'M–XL' },
  { id: 'a7', name: 'Kebaya brokat navy', color: 'navy', photo: 'photo-1724985975331-64eb105ff20b', price: 400000, sizes: 'S–XL' },
];

export const gallery = [
  { id: 'photo-1788065913600-33e6bffbc338', alt: 'Pengantin berhijab dengan kebaya gold dan ronce melati', tall: true },
  { id: 'photo-1650377509428-11e7fe8614a9', alt: 'Pengantin dengan siger Sunda dan kebaya putih' },
  { id: 'photo-1774814305111-8298b8cde459', alt: 'Makeup artist memasang bulu mata pengantin' },
  { id: 'photo-1771495307120-dd557e4db001', alt: 'Pengantin dengan kerudung putih dan ronce melati', tall: true },
  { id: 'photo-1788140491149-6cd1f822051d', alt: 'Pengantin berhijab renda dan tiara bercermin' },
  { id: 'photo-1673073180049-9ef7846f28dd', alt: 'Tangan pengantin dengan henna dan melati' },
  { id: 'photo-1692899228578-e0d71683a01b', alt: 'Pengantin berhijab bersama ibunya', tall: true },
  { id: 'photo-1764641697973-1e55796073bf', alt: 'Pengantin tersenyum memegang buket bunga' },
  { id: 'photo-1764269719546-afc8567db7c6', alt: 'Kit makeup lengkap di meja rias' },
];

export const day = [
  { t: '03.30', d: 'Tim datang, cek pencahayaan & set alat' },
  { t: '04.00', d: 'Makeup pengantin wanita' },
  { t: '05.45', d: 'Hijab do, siger / melati, busana' },
  { t: '06.15', d: 'Ibu & among tamu' },
  { t: '07.30', d: 'Akad. Kami standby untuk retouch' },
  { t: '10.00', d: 'Ganti look untuk resepsi' },
];

export const reviews = [
  { name: 'Nadia & Fikri', when: 'Akad + resepsi, Okt 2026', text: 'Makeup-nya awet dari subuh sampai malam, padahal aku keringetan terus. Hasilnya tetap kelihatan aku, bukan orang lain.' },
  { name: 'Salsa R.', when: 'Wisuda, Sep 2026', text: 'Datang jam 4 pagi, tepat waktu banget. Hijab do-nya rapi, nggak geser sampai sore.' },
  { name: 'Bu Yanti', when: 'Ibu pengantin, Agu 2026', text: 'Tim-nya sabar, ibu-ibu dirias semua tanpa telat. Busana akad anak saya juga pas, nggak perlu permak.' },
];

export const faq = [
  { q: 'Berapa DP untuk kunci tanggal?', a: 'DP 30% dari total. Sisa dilunasi paling lambat H-7. Tanggal baru terkunci setelah DP masuk.' },
  { q: 'Bisa trial makeup dulu?', a: 'Bisa, Rp350 rb di studio. Kalau jadi ambil paket pengantin, biaya trial dipotong dari total.' },
  { q: 'Melayani luar kota?', a: 'Ungaran, Kendal, Demak tanpa biaya tambahan. Di luar itu ada biaya transport & menginap tim.' },
  { q: 'Pakai produk apa?', a: 'Produk original yang aman untuk kulit sensitif. Kalau ada alergi, kabari saat konsultasi.' },
];

/**
 * Example availability so the calendar looks real. A client build reads booked
 * dates from the owner's Google Sheet instead.
 */
export function slotsFor(iso: string): 'penuh' | 'sisa' | 'kosong' {
  const d = new Date(iso + 'T00:00:00Z');
  const dow = d.getUTCDay();
  const n = d.getUTCDate() * 7 + d.getUTCMonth() * 13;
  if (dow === 0 || dow === 6) return n % 3 === 0 ? 'penuh' : 'sisa';
  return n % 9 === 0 ? 'sisa' : 'kosong';
}
