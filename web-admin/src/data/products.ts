export type ProductCategory = 'galon' | 'botol' | 'gelas';

export type VisualVariant =
  | 'galon-refill'
  | 'galon-new'
  | 'botol-600'
  | 'botol-330'
  | 'botol-1500'
  | 'gelas-240';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  volumeSpec: string;
  unitLabel: string;
  retailPrice: number;
  wholesalePrice: number;
  wholesaleMinQty: number;
  shortDesc: string;
  highlights: string[];
  tag?: string;
  visual: VisualVariant;
  imageUrl: string;
  countsTowardFreeDelivery: boolean;
}

export interface DeliveryZone {
  id: string;
  name: string;
  etaMinutes: string;
  minFreeOrder: string;
  baseFee: number;
  coverageDetail: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  quote: string;
  metric: string;
}

export const AGENT_CONTACT = {
  brand: 'APEET Pandeglang',
  phoneDisplay: '0812-8490-2026',
  phoneHref: 'tel:+6281284902026',
  whatsappNumber: '6281284902026',
  address: 'Jl. Raya Labuan KM 3, Kel. Karaton, Kec. Majasari, Kab. Pandeglang, Banten 42211',
  hours: 'Senin – Minggu, 07.00 – 20.00 WIB',
};

export const PRODUCTS: Product[] = [
  {
    id: 'apeet-galon-refill',
    name: 'Galon APEET 19L (Isi Ulang)',
    category: 'galon',
    categoryLabel: 'Kemasan Galon',
    volumeSpec: '19 Liter · Galon dipinjamkan (tidak harus beli)',
    unitLabel: 'Galon',
    retailPrice: 16000,
    wholesalePrice: 16000,
    wholesaleMinQty: 5,
    shortDesc:
      'Air mineral APEET segel asli pabrik dengan penukaran galon kosong bersih. Cocok untuk kebutuhan minum harian keluarga dan kantor.',
    highlights: [
      'Segel tutup & tisu higienis berstandar pabrik AMDK',
      'Proses filtrasi bertahap, UV & ozonisasi teruji',
      'Gratis antar area Pandeglang minimal 2 galon',
    ],
    tag: 'Paling Laris',
    visual: 'galon-refill',
    imageUrl: '/src/assets/images/product_galon_refill_1798589856597.jpg',
    countsTowardFreeDelivery: true,
  },
  {
    id: 'apeet-galon-perdana',
    name: 'Galon APEET 19L (Perdana + Isi)',
    category: 'galon',
    categoryLabel: 'Kemasan Galon',
    volumeSpec: '19 Liter · Galon Baru',
    unitLabel: 'Galon Baru',
    retailPrice: 48000,
    wholesalePrice: 44000,
    wholesaleMinQty: 3,
    shortDesc:
      'Paket perdana berisi air mineral APEET 19 liter lengkap dengan galon polikarbonat food-grade baru untuk pelanggan atau stok awal.',
    highlights: [
      'Galon PC food-grade tebal, tahan benturan & bebas BPA',
      'Siap langsung pakai untuk dispenser rumah maupun kantor',
      'Dapat ditukar isi ulang pada pemesanan berikutnya',
    ],
    visual: 'galon-new',
    imageUrl: '/src/assets/images/product_galon_perdana_1798589857751.jpg',
    countsTowardFreeDelivery: true,
  },
  {
    id: 'apeet-botol-600',
    name: 'APEET Botol 600 ml (1 Dus)',
    category: 'botol',
    categoryLabel: 'Kemasan Botol',
    volumeSpec: '24 Botol × 600 ml',
    unitLabel: 'Dus',
    retailPrice: 35000,
    wholesalePrice: 35000,
    wholesaleMinQty: 5,
    shortDesc:
      'Ukuran botol sedang paling ideal untuk bekal perjalanan, rapat instansi, toko kelontong, dan persediaan kulkas rumah.',
    highlights: [
      'Isi 24 botol per karton tersegel rapat dari pabrik',
      'Botol PET jernih ergonomis mudah digenggam',
      'Margin menarik untuk warung & minimarket Pandeglang',
    ],
    tag: 'Stok Warung',
    visual: 'botol-600',
    imageUrl: '/src/assets/images/product_botol_600_1798589858526.jpg',
    countsTowardFreeDelivery: true,
  },
  {
    id: 'apeet-botol-330',
    name: 'APEET Botol 330 ml (1 Dus)',
    category: 'botol',
    categoryLabel: 'Kemasan Botol',
    volumeSpec: '24 Botol × 330 ml',
    unitLabel: 'Dus',
    retailPrice: 32000,
    wholesalePrice: 32000,
    wholesaleMinQty: 5,
    shortDesc:
      'Kemasan botol mini ringkas untuk jamuan tamu, acara seminar, konsumsi sekolah, dan paket nasi kotak katering.',
    highlights: [
      'Isi 24 botol mini 330 ml tanpa sisa terbuang',
      'Label biru ikonik APEET tampil bersih di meja rapat',
      'Pengiriman cepat untuk kebutuhan acara mendadak',
    ],
    visual: 'botol-330',
    imageUrl: '/src/assets/images/product_botol_330_1798589859216.jpg',
    countsTowardFreeDelivery: true,
  },
  {
    id: 'apeet-botol-1500',
    name: 'APEET Botol 1500 ml (1 Dus)',
    category: 'botol',
    categoryLabel: 'Kemasan Botol',
    volumeSpec: '12 Botol × 1500 ml',
    unitLabel: 'Dus',
    retailPrice: 46000,
    wholesalePrice: 41500,
    wholesaleMinQty: 5,
    shortDesc:
      'Botol besar 1,5 liter untuk kebutuhan hidrasi olahraga, perjalanan jauh, rumah makan, dan stok keluarga tanpa dispenser.',
    highlights: [
      'Isi 12 botol jumbo 1,5 liter per dus',
      'Tutup ulir kedap udara menjaga kesegaran mineral',
      'Hemat per liter untuk konsumsi harian',
    ],
    visual: 'botol-1500',
    imageUrl: '/src/assets/images/product_botol_1500_1798589859871.jpg',
    countsTowardFreeDelivery: true,
  },
  {
    id: 'apeet-gelas-240',
    name: 'APEET Gelas 220 ml (1 Dus)',
    category: 'gelas',
    categoryLabel: 'Kemasan Gelas',
    volumeSpec: '48 Cup × 220 ml',
    unitLabel: 'Dus',
    retailPrice: 17000,
    wholesalePrice: 17000,
    wholesaleMinQty: 10,
    shortDesc:
      'Kemasan cup ekonomis isi 48 gelas × 220 ml berstandar SNI & Halal lengkap dengan sedotan higienis. Pilihan utama hajatan, pengajian, dan toko.',
    highlights: [
      'Isi penuh 48 gelas × 220 ml tertera resmi di dus',
      'Tersedia juga pilihan dus isi 24 × 220 ml untuk acara ringkas',
      'Stok gudang puluhan dus siap kirim di hari yang sama',
    ],
    tag: 'Favorit Acara',
    visual: 'gelas-240',
    imageUrl: '/src/assets/images/product_gelas_240_1798589859047.jpg',
    countsTowardFreeDelivery: true,
  },
];

export const SIQAYA_PRODUCT: Product = {
  id: 'siqaya-botol-600',
  name: 'SIQAYA Botol 600 ml (1 Dus)',
  category: 'botol',
  categoryLabel: 'Mitra Produk · Botol',
  volumeSpec: '24 Botol × 600 ml',
  unitLabel: 'Dus',
  retailPrice: 40000,
  wholesalePrice: 35500,
  wholesaleMinQty: 5,
  shortDesc:
    'Air mineral segar SIQAYA kemasan botol 600 ml dengan tutup biru muda praktis. Tersedia juga stok dus SIQAYA 330 ml di gudang Agen APEET Pandeglang.',
  highlights: [
    'Tersedia langsung di gudang Agen APEET Pandeglang',
    'Cocok untuk stok toko, perjalanan, dan acara keluarga',
    'Dapat digabung dalam satu pengantaran dengan produk APEET',
  ],
  tag: 'Tersedia',
  visual: 'botol-600',
  imageUrl: '/assets/aistudio/IMG-20261202-WA0024_1__fe86e94a.jpg',
  countsTowardFreeDelivery: true,
};

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: 'pandeglang-kota',
    name: 'Kec. Pandeglang & Majasari',
    etaMinutes: '25 – 45 menit',
    minFreeOrder: 'Min. 2 galon atau 2 dus',
    baseFee: 0,
    coverageDetail: 'Alun-alun Pandeglang, Kabayan, Babakan Kalanganyar, Karaton, Sukaratu, Saruni.',
  },
  {
    id: 'karangtanjung-kaduhejo',
    name: 'Karangtanjung & Kaduhejo',
    etaMinutes: '30 – 50 menit',
    minFreeOrder: 'Min. 2 galon atau 3 dus',
    baseFee: 5000,
    coverageDetail: 'Cigadung, Pagadungan, Juhut, Ciputri, Saninten, Palurahan, Sukasari.',
  },
  {
    id: 'cadasari-koroncong',
    name: 'Cadasari, Koroncong & Banjar',
    etaMinutes: '40 – 60 menit',
    minFreeOrder: 'Min. 3 galon atau 4 dus',
    baseFee: 7000,
    coverageDetail: 'Cadasari, Tapos, Koroncong, Gerendong, Pasirjaksa, Kadubale, Cibodas.',
  },
  {
    id: 'mandalawangi-cimanuk',
    name: 'Cimanuk, Mandalawangi & Saketi',
    etaMinutes: '45 – 75 menit',
    minFreeOrder: 'Min. 5 galon atau 5 dus',
    baseFee: 10000,
    coverageDetail: 'Rocek, Kadudampit, Batubantar, Pari, Sodong, Kadugadung, Mengger.',
  },
  {
    id: 'labuan-menes',
    name: 'Menes, Carita & Labuan (Rute Terjadwal)',
    etaMinutes: 'Jadwal pagi & sore',
    minFreeOrder: 'Min. 10 dus / grosir',
    baseFee: 15000,
    coverageDetail: 'Pengiriman armada box terjadwal pukul 09.00 & 14.30 WIB untuk warung dan agen.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'testi-1',
    name: 'H. Rahmat Hidayat',
    role: 'Pemilik Toko Sembako Berkah',
    location: 'Pasar Badak, Pandeglang',
    quote:
      'Sejak berlangganan stok botol 600 ml dan gelas 240 ml di Agen APEET Pandeglang, kiriman tidak pernah telat. Tinggal telepon pagi, sebelum zuhur armada sudah bongkar di depan toko.',
    metric: 'Rutin 35 dus / minggu',
  },
  {
    id: 'testi-2',
    name: 'Rina Kusumawardani',
    role: 'Koordinator Rumah Tangga Kantor',
    location: 'Jl. Kesehatan, Majasari',
    quote:
      'Untuk kebutuhan dispenser kantor dan tamu rapat, kami pakai galon isi ulang dan botol 330 ml APEET. Rasanya segar, tutupnya selalu tersegel rapi, dan tagihannya jelas.',
    metric: '12 galon / minggu · Antar tepat waktu',
  },
  {
    id: 'testi-3',
    name: 'Ibu Siti Nurjanah',
    role: 'Pelanggan Rumah Tangga & Pengajian',
    location: 'Cigadung, Karangtanjung',
    quote:
      'Waktu acara syukuran keluarga pesan 25 dus APEET Gelas, langsung diantar gratis sampai teras rumah dan bisa bayar di tempat setelah barang dihitung.',
    metric: 'Tiba dalam 35 menit · COD lancar',
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}
