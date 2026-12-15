/**
 * Pricelist for the website service. Prices are "mulai dari" (starting from).
 * Set WA_NUMBER (e.g. '6281234567890', no + or spaces) to send chats to your
 * own WhatsApp; while it's empty the buttons open WhatsApp without a number.
 */
export const WA_NUMBER = '6285117303062';

// Brand address on Cloudflare Email Routing; forwards to the brand Gmail.
export const EMAIL = 'halo@mogacuan.id';
export const mailto = (subject: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

export const waTo = (text: string) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

/** "Free sample site for your business" request, used on the demo index and the pricelist. */
export const freeSample = waTo(
  'Halo Mocu Digital, saya mau minta contoh website gratis untuk usaha saya.\nNama usaha: \nLink TikTok / Instagram / Google Maps: ',
);

export type Paket = {
  name: string;
  /** Omit for quote-only work: the card then shows "Sesuai kebutuhan" instead of a price. */
  price?: number;
  time: string;
  features: string[];
  /** Highlighted card with a "Rekomendasi" badge (not "paling diminati": we don't claim demand we can't show). */
  featured?: boolean;
};

export type Kategori = {
  id: string;
  title: string;
  blurb: string;
  demo?: { href: string; label: string };
  /** Year-2+ running cost, shown under the cards so nobody has to ask "bayar lagi tiap tahun?". */
  renewal: string;
  pakets: Paket[];
};

/**
 * "Harga Klien Perdana" (founding-client price, user decision 2026-12-15): Landing Page Hemat for
 * Rp1 jt instead of Rp1,5 jt, for the first 3 clients only, paid in two halves after the trial.
 * Lower `slotsLeft` when a client takes a slot (also on the home page, public/index.html, and in
 * closing-kit/README.md); at 0 the offer disappears from /harga.
 */
export const perdana = {
  price: 1_000_000,
  normal: 1_500_000,
  slots: 3,
  slotsLeft: 3,
  terms: [
    'Paket Landing Page Hemat, sama persis: domain .com, hosting, perubahan kecil gratis 3 bulan',
    'Tetap coba 7 hari gratis dulu, lalu bayar 2× Rp500 rb: saat lanjut dan saat tayang',
    'Gantinya: testimoni singkat, website boleh kami tampilkan sebagai portofolio, dan kredit kecil "Website oleh Mocu Digital" di bawah halaman',
  ],
};

/** Lowest listed price of a category, for "mulai Rp…" chips. */
export const fromPrice = (k: Kategori) =>
  Math.min(...k.pakets.flatMap((p) => (p.price === undefined ? [] : [p.price])));

export const kategori: Kategori[] = [
  {
    id: 'landing-page',
    title: 'Landing Page',
    blurb: 'Satu halaman untuk promosi produk, iklan Instagram/TikTok, atau acara. Dirancang untuk satu tujuan: mengajak pengunjung menghubungi Anda lewat WhatsApp.',
    demo: { href: 'catering', label: 'Lihat contoh: Dapur Sehari' },
    renewal: 'Tahun ke-2 dan seterusnya cukup ±Rp250.000 per tahun untuk perpanjangan domain. Hosting gratis selama website di kami.',
    pakets: [
      {
        name: 'Hemat',
        price: 1_500_000,
        time: '3–5 hari kerja',
        featured: true,
        features: [
          '1 halaman, hingga 6 bagian',
          'Tombol WhatsApp',
          'Tampilan responsif di HP',
          'Bisa dicoba 7 hari gratis sebelum bayar',
          '1 kali revisi',
        ],
      },
      {
        name: 'Bisnis',
        price: 3_500_000,
        time: '7–10 hari kerja',
        features: [
          'Desain khusus sesuai brand, hingga 10 bagian',
          'Formulir kontak',
          'Pemasangan Meta Pixel dan Google Analytics 4',
          'SEO dasar',
          '2 kali revisi',
        ],
      },
    ],
  },
  {
    id: 'company-profile',
    title: 'Company Profile',
    blurb: 'Website resmi untuk klinik, kantor, sekolah, atau usaha jasa. Membuat bisnis Anda tampil profesional, tepercaya, dan mudah ditemukan di Google.',
    demo: { href: 'klinik', label: 'Lihat contoh: Klinik Gigi Arunika' },
    renewal: 'Tahun ke-2 dan seterusnya ±Rp300.000 per tahun untuk domain dan hosting.',
    pakets: [
      {
        name: 'Starter',
        price: 4_500_000,
        time: 'sekitar 2 minggu',
        featured: true,
        features: [
          '5 halaman',
          'Halaman berita dan galeri yang bisa Anda perbarui sendiri',
          'Peta lokasi Google Maps dan tombol WhatsApp',
          'Pengaturan Google Business Profile',
          '2 kali revisi',
        ],
      },
      {
        name: 'Pro',
        price: 9_000_000,
        time: '3–4 minggu',
        features: [
          '8–12 halaman',
          'Dua bahasa (Indonesia dan Inggris)',
          'Blog',
          'Desain khusus sesuai brand',
          'Optimasi kecepatan dan SEO',
          '3 kali revisi',
        ],
      },
    ],
  },
  {
    id: 'toko-online',
    title: 'Toko Online',
    blurb: 'Berjualan di website sendiri tanpa potongan komisi marketplace. Mulai dari katalog WhatsApp, lalu kembangkan menjadi toko online lengkap.',
    demo: { href: 'toko', label: 'Lihat contoh: Kopi Lereng' },
    renewal: 'Tahun ke-2 dan seterusnya ±Rp300.000 per tahun untuk domain dan hosting.',
    pakets: [
      {
        name: 'Katalog WhatsApp',
        price: 4_000_000,
        time: 'sekitar 2 minggu',
        featured: true,
        features: [
          'Hingga 50 produk',
          'Kategori produk',
          'Keranjang belanja, pesanan langsung terkirim ke WhatsApp',
          '2 kali revisi',
        ],
      },
      {
        name: 'Toko Lengkap & Sistem Khusus',
        time: 'sesuai proyek',
        features: [
          'Pembayaran QRIS, Virtual Account, dan e-wallet (Midtrans/Xendit)',
          'Ongkos kirim otomatis (JNE, SiCepat, J&T, dan lainnya)',
          'Sinkronisasi stok dengan marketplace, ERP, atau sistem internal',
          'Penawaran tertulis setelah kami pahami kebutuhan Anda',
        ],
      },
    ],
  },
];

export const included = [
  { title: 'Domain .com dan hosting 1 tahun', desc: 'Domain didaftarkan atas nama Anda sebagai pemilik.' },
  { title: 'Sertifikat SSL (https)', desc: 'Koneksi aman untuk formulir dan pembayaran, dengan ikon gembok di browser.' },
  { title: 'Cepat diakses dari HP', desc: 'Dioptimalkan untuk HP Android dan jaringan seluler.' },
  { title: 'Garansi perbaikan 30 hari', desc: 'Jika ada kesalahan setelah website tayang, kami perbaiki tanpa biaya.' },
];

export const addons = [
  { name: 'Halaman tambahan', price: 'Rp400.000 / halaman' },
  { name: 'Input produk', price: 'Rp7.500 / produk' },
  { name: 'Revisi di luar paket', price: 'Rp200.000 / jam' },
  { name: 'Penulisan konten (copywriting) dan desain logo', price: 'Sesuai kebutuhan' },
];

export const maintenance = [
  {
    name: 'Basic',
    price: 300_000,
    features: ['Perpanjangan domain dan hosting', 'Pencadangan (backup) rutin', 'Pembaruan keamanan', 'Pemantauan website 24 jam'],
  },
  {
    name: 'Bisnis',
    price: 600_000,
    featured: true,
    features: ['Semua layanan paket Basic', 'Perubahan konten hingga 2 jam per bulan', 'Laporan bulanan'],
  },
  {
    name: 'Toko',
    price: 1_250_000,
    features: [
      'Semua layanan paket Bisnis',
      'Penanganan kendala plugin, pembayaran, dan ongkos kirim',
      'Pembaruan produk skala kecil',
    ],
  },
];

/**
 * How a Landing Page deal runs since 2026-12-09: free sample, free 7-day trial on our subdomain,
 * pay only if they keep it. Keep in line with closing-kit/README.md §1 and the hub's "Cara kerja".
 */
export const steps = [
  {
    title: 'Contoh gratis',
    tag: '1–2 hari',
    desc: 'Kirim nama usaha dan link TikTok, Instagram, atau Google Maps. Kami kirim link contoh website untuk usaha Anda.',
  },
  {
    title: 'Coba 7 hari, gratis',
    tag: 'Rp0',
    desc: 'Website tayang di alamat kami tanpa label contoh, jadi bisa langsung Anda bagikan ke pelanggan. Belum ada pembayaran.',
  },
  {
    title: 'Cocok? Baru bayar 50%',
    tag: '50%',
    desc: 'Setelah itu kami daftarkan domain .com atas nama Anda. Tidak cocok? Tidak perlu bayar apa pun.',
  },
  {
    title: 'Tayang di domain Anda',
    tag: '50%',
    desc: 'Pelunasan saat website sudah aktif di domain Anda. Semua akses diserahkan dan garansi 30 hari berjalan.',
  },
];

/** Shown under the steps: the trial is for Landing Pages; bigger builds keep the deposit flow. */
export const stepsNote =
  'Alur coba gratis ini untuk paket Landing Page. Untuk Company Profile dan Toko Online, setelah contoh gratis kami kirim penawaran tertulis, lalu pengerjaan dimulai setelah uang muka 50%.';

export const faqs = [
  {
    q: 'Apa itu Harga Klien Perdana?',
    a: 'Kami baru membuka jasa ini, jadi 3 klien pertama mendapat paket Landing Page Hemat seharga Rp1.000.000 (normal Rp1.500.000), dibayar 2× Rp500.000 setelah masa coba. Isi paketnya sama. Gantinya, kami minta testimoni singkat, izin menampilkan website Anda sebagai portofolio, dan kredit kecil \"Website oleh Mocu Digital\" di bagian bawah halaman.',
  },
  {
    q: 'Benar bisa dicoba dulu sebelum bayar?',
    a: 'Benar, untuk paket Landing Page. Setelah contoh gratis, website Anda tayang 7 hari di alamat kami tanpa label contoh, dan bisa dibagikan ke pelanggan. Kalau cocok, baru bayar 50% dan kami daftarkan domain .com atas nama Anda. Kalau tidak cocok, cukup kabari kami. Tidak ada biaya apa pun.',
  },
  {
    q: 'Mengapa harga tertulis "mulai dari"?',
    a: 'Harga tersebut berlaku untuk isi standar setiap paket. Jika ada fitur atau halaman tambahan, biayanya kami hitung dan cantumkan dengan jelas di penawaran sebelum pengerjaan dimulai. Tidak ada biaya tersembunyi.',
  },
  {
    q: 'Apa saja yang perlu saya siapkan?',
    a: 'Untuk contoh gratis, tidak perlu menyiapkan apa pun: kami pakai foto dan info dari TikTok, Instagram, atau Google Maps Anda. Untuk website final, sebaiknya ada logo, foto produk atau tempat usaha, serta daftar produk atau layanan dan harganya. Jika belum ada, kami bisa membantu dengan tambahan biaya untuk penulisan konten dan desain logo.',
  },
  {
    q: 'Berapa biaya di tahun kedua?',
    a: 'Untuk landing page sekitar Rp250.000 per tahun, hanya perpanjangan domain. Hosting tetap gratis selama website dikelola oleh kami. Untuk company profile sekitar Rp300.000 per tahun (domain dan hosting). Untuk toko online WooCommerce sekitar Rp1,2 juta per tahun. Tidak ada biaya bulanan wajib: paket perawatan bulanan hanya untuk yang ingin perubahan isi dan keamanan diurus kami.',
  },
  {
    q: 'Apakah saya bisa mengubah isi website sendiri?',
    a: 'Bisa, untuk paket Company Profile dan Toko Online. Anda mendapatkan akses panel admin beserta pelatihan singkat. Untuk landing page, perubahan cukup dikabari lewat WhatsApp dan kami kerjakan, gratis selama 3 bulan pertama untuk 3 klien perdana; setelah itu bayar per perubahan atau lewat paket perawatan bulanan.',
  },
  {
    q: 'Berapa biaya payment gateway?',
    a: 'Tidak ada biaya bulanan, hanya potongan per transaksi dari Midtrans/Xendit, misalnya QRIS 0,7% dan Virtual Account Rp4.000 per transaksi. Dana langsung masuk ke rekening Anda.',
  },
  {
    q: 'Saya sudah berjualan di Shopee/Tokopedia. Apakah masih perlu toko online sendiri?',
    a: 'Toko online sendiri melengkapi marketplace, bukan menggantikannya. Pelanggan setia dapat membeli langsung tanpa potongan komisi, dan Anda memiliki data pelanggan sendiri.',
  },
];
