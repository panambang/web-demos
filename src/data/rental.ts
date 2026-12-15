// Content for the car rental demo. Lajur Rent Car is a fictional business:
// names, prices, reviews, phone numbers and the address are made up.
// Photos come from Unsplash and only illustrate each class of car.

export const biz = {
  name: 'Lajur Rent Car',
  since: 2016,
  city: 'Surabaya',
  area: 'Surabaya · Sidoarjo · Gresik',
  rating: '4,9',
  reviews: '286',
  units: 18,
  phone: '0812-0000-4518',
  instagram: '@lajurrentcar.demo',
  base: 'Rungkut, Surabaya',
};

export const img = {
  hero: 'photo-1748215210939-ad8b6c8c086d',
  airport: 'photo-1772468237159-674f05233185',
  road: 'photo-1787571354001-b2c975845e09',
  tour: 'photo-1765446647632-cf6ee5c9ad7a',
  wedding: 'photo-1675311149330-ff19be4aa6be',
};

export type Cls = 'MPV' | 'SUV' | 'Premium' | 'Minibus';

export type Unit = {
  id: string;
  name: string;
  cls: Cls;
  seats: number;
  trans: string;
  fuel: string;
  year: number;
  photo: string;
  /** Lepas kunci, per 24 jam. null = only with a driver. */
  self: number | null;
  /** Dengan sopir, per 12 jam (BBM, tol, parkir belum termasuk). */
  driver: number;
  stock: number;
  note: string;
};

export const units: Unit[] = [
  {
    id: 'avanza',
    name: 'Toyota Avanza / Daihatsu Xenia',
    cls: 'MPV',
    seats: 7,
    trans: 'Manual / Matic',
    fuel: 'Bensin',
    year: 2024,
    photo: 'photo-1723134324876-b8e8ef1bcd33',
    self: 350000,
    driver: 550000,
    stock: 6,
    note: 'Paling laris untuk keluarga & dinas.',
  },
  {
    id: 'innova',
    name: 'Toyota Innova Reborn',
    cls: 'MPV',
    seats: 7,
    trans: 'Matic',
    fuel: 'Diesel',
    year: 2023,
    photo: 'photo-1748215210939-ad8b6c8c086d',
    self: 600000,
    driver: 750000,
    stock: 4,
    note: 'Kabin lega, irit untuk luar kota.',
  },
  {
    id: 'fortuner',
    name: 'Toyota Fortuner VRZ',
    cls: 'SUV',
    seats: 7,
    trans: 'Matic',
    fuel: 'Diesel',
    year: 2023,
    photo: 'photo-1769430636157-e202a5e65461',
    self: 1100000,
    driver: 1300000,
    stock: 2,
    note: 'Untuk tamu VIP & jalur Bromo.',
  },
  {
    id: 'carnival',
    name: 'Kia Carnival',
    cls: 'Premium',
    seats: 7,
    trans: 'Matic',
    fuel: 'Diesel',
    year: 2024,
    photo: 'photo-1675311401495-6fb9a4564573',
    self: null,
    driver: 2000000,
    stock: 2,
    note: 'Captain seat, pintu geser elektrik.',
  },
  {
    id: 'staria',
    name: 'Hyundai Staria',
    cls: 'Premium',
    seats: 9,
    trans: 'Matic',
    fuel: 'Diesel',
    year: 2024,
    photo: 'photo-1653978681856-ab2f1feb221b',
    self: null,
    driver: 2500000,
    stock: 1,
    note: 'Untuk rombongan kecil yang mau nyaman.',
  },
  {
    id: 'hiace',
    name: 'Toyota Hiace Premio',
    cls: 'Minibus',
    seats: 14,
    trans: 'Manual',
    fuel: 'Diesel',
    year: 2023,
    photo: 'photo-1587813369290-091c9d432daf',
    self: null,
    driver: 1700000,
    stock: 3,
    note: 'Rombongan kantor, ziarah, study tour.',
  },
];

/** Discount by rental length, applied to the per-day price. */
export const durations = [
  { id: 'harian', label: 'Harian', days: 1, off: 0, unit: '/hari' },
  { id: 'mingguan', label: 'Mingguan', days: 7, off: 0.1, unit: '/minggu' },
  { id: 'bulanan', label: 'Bulanan', days: 30, off: 0.25, unit: '/bulan' },
] as const;

export const discountFor = (days: number) => (days >= 30 ? 0.25 : days >= 7 ? 0.1 : 0);

export const drop = [
  { id: 'kantor', label: 'Ambil di garasi', fee: 0 },
  { id: 'kota', label: 'Antar ke alamat (dalam kota)', fee: 100000 },
  { id: 'juanda', label: 'Antar ke Bandara Juanda', fee: 150000 },
];

export const services = [
  {
    title: 'Antar-jemput Juanda',
    text: 'Sopir menunggu di pintu kedatangan dengan papan nama. Pesawat delay? Kami pantau jadwalnya.',
    from: 250000,
    photo: img.airport,
  },
  {
    title: 'Dalam & luar kota',
    text: 'Malang, Batu, Madura, Jogja, Bali. Sopir hafal rute, paham jam rawan macet.',
    from: 750000,
    photo: img.road,
  },
  {
    title: 'Wisata Bromo',
    text: 'Paket subuh: jemput 23.00, sunrise di Penanjakan, kembali siang. Jeep dipesankan sekalian.',
    from: 1300000,
    photo: img.tour,
  },
  {
    title: 'Mobil pengantin & acara',
    text: 'Unit premium bersih dan wangi, sopir berseragam, pita dekorasi bisa request.',
    from: 2000000,
    photo: img.wedding,
  },
];

export const rules = {
  self: [
    'E-KTP asli penyewa (dititipkan selama sewa)',
    'SIM A aktif atas nama yang sama',
    'Kartu Keluarga atau ID kantor / kartu mahasiswa',
    'Akun media sosial aktif (untuk verifikasi)',
    'Deposit Rp1.000.000, kembali utuh saat unit kembali',
  ],
  driver: ['Cukup foto KTP pemesan', 'DP 30% untuk mengunci tanggal', 'Titik jemput & rute dikirim lewat WA'],
  terms: [
    'Lewat jam kembali dihitung 10% per jam.',
    'BBM dikembalikan setara saat ambil.',
    'Keluar Jawa Timur wajib lapor dulu.',
    'Dilarang merokok & membawa hewan di kabin.',
  ],
};

export const steps = [
  { t: 'Pilih unit & tanggal', d: 'Pakai kalkulator di atas, harga langsung kelihatan.' },
  { t: 'Kirim data lewat WA', d: 'Pesan otomatis terisi. Tinggal tambah foto KTP & SIM.' },
  { t: 'Bayar DP', d: 'Transfer 30%, tanggal dikunci, nota dikirim.' },
  { t: 'Unit siap jalan', d: 'Ambil di garasi atau diantar. Cek kondisi bareng, foto 4 sisi.' },
];

export const reviews = [
  {
    name: 'Rizky P.',
    when: '2 minggu lalu',
    text: 'Sewa Innova lepas kunci 3 hari ke Malang. Unit bersih, AC dingin, serah terimanya cepat. Harga sama persis dengan yang di website.',
  },
  {
    name: 'Bu Lestari',
    when: '1 bulan lalu',
    text: 'Pakai Hiace untuk ziarah Wali 5. Sopirnya sabar, tahu jalan, dan nggak ada biaya tambahan aneh-aneh.',
  },
  {
    name: 'Andre W.',
    when: '3 bulan lalu',
    text: 'Dijemput di Juanda jam 1 pagi, pesawat delay 2 jam, sopirnya tetap nunggu. Recommended.',
  },
];

export const faq = [
  {
    q: 'Harga dengan sopir sudah termasuk apa saja?',
    a: 'Mobil + sopir untuk 12 jam. BBM, tol, parkir dan makan sopir ditanggung penyewa, atau pilih paket all-in saat chat.',
  },
  {
    q: 'Bisa sewa lepas kunci untuk luar kota?',
    a: 'Bisa, untuk Jawa Timur cukup kabari tujuan. Ke luar provinsi kami konfirmasi dulu karena ada tambahan asuransi.',
  },
  {
    q: 'Kalau mobil mogok di jalan?',
    a: 'Hubungi nomor darurat 24 jam. Kami kirim unit pengganti atau montir, tanpa biaya untuk kerusakan bukan karena pemakaian.',
  },
  {
    q: 'Pembayaran lewat apa?',
    a: 'Transfer bank, QRIS, atau tunai saat serah terima. DP 30% untuk mengunci tanggal, sisanya saat unit diterima.',
  },
];
