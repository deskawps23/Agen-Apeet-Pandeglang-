export type ProductCategory = "galon" | "botol" | "gelas";
export type VisualVariant =
  | "galon-refill"
  | "galon-new"
  | "botol-600"
  | "botol-330"
  | "botol-1500"
  | "gelas-240";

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
  loanNote?: string;
  visual: VisualVariant;
  countsTowardFreeDelivery: boolean;
  imageUrl?: string;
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

export const GALLON_LOAN_NOTE =
  "Galon 19 liter dipinjamkan (tidak harus beli / tidak wajib beli galon).";

export const AGENT_CONTACT = {
  brand: "APEET Pandeglang",
  phoneDisplay: "0812-8490-2026",
  phoneHref: "tel:+6281284902026",
  whatsappNumber: "6281284902026",
  address: "Jl. Raya Labuan KM 3, Kel. Karaton, Kec. Majasari, Kab. Pandeglang, Banten 42211",
  hours: "Senin – Minggu, 07.00 – 20.00 WIB",
};

export const PRODUCTS: Product[] = [
  {
    id: "apeet-galon-refill",
    name: "Galon APEET 19L (Isi Ulang)",
    category: "galon",
    categoryLabel: "Kemasan Galon",
    volumeSpec: "19 Liter · Galon Dipinjamkan",
    unitLabel: "Galon",
    retailPrice: 16000,
    wholesalePrice: 14500,
    wholesaleMinQty: 5,
    shortDesc: "Air mineral APEET segel asli pabrik dengan penukaran galon kosong bersih. Cocok untuk kebutuhan minum harian keluarga dan kantor.",
    highlights: [
      "Segel tutup & tisu higienis berstandar pabrik AMDK",
      "Proses filtrasi bertahap, UV & ozonisasi teruji",
      "Gratis antar area Pandeglang minimal 2 galon",
    ],
    tag: "Paling Laris",
    loanNote: GALLON_LOAN_NOTE,
    visual: "galon-refill",
    countsTowardFreeDelivery: true,
  },
  {
    id: "apeet-galon-perdana",
    name: "Galon APEET 19L (Perdana + Isi)",
    category: "galon",
    categoryLabel: "Kemasan Galon",
    volumeSpec: "19 Liter · Galon Baru",
    unitLabel: "Galon Baru",
    retailPrice: 48000,
    wholesalePrice: 44000,
    wholesaleMinQty: 3,
    shortDesc: "Paket perdana berisi air mineral APEET 19 liter lengkap dengan galon polikarbonat food-grade baru untuk pelanggan atau stok awal.",
    highlights: [
      "Galon PC food-grade tebal, tahan benturan & bebas BPA",
      "Siap langsung pakai untuk dispenser rumah maupun kantor",
      "Dapat ditukar isi ulang pada pemesanan berikutnya",
    ],
    visual: "galon-new",
    countsTowardFreeDelivery: true,
  },
  {
    id: "apeet-botol-600",
    name: "Botol 600 ml (1 Dus)",
    category: "botol",
    categoryLabel: "Kemasan Botol",
    volumeSpec: "24 Botol × 600 ml",
    unitLabel: "Dus",
    retailPrice: 35000,
    wholesalePrice: 29000,
    wholesaleMinQty: 5,
    shortDesc: "Ukuran botol sedang paling ideal untuk bekal perjalanan, rapat instansi, toko kelontong, dan persediaan kulkas rumah.",
    highlights: [
      "Isi 24 botol per karton tersegel rapat dari pabrik",
      "Botol PET jernih ergonomis mudah digenggam",
      "Margin menarik untuk warung & minimarket Pandeglang",
    ],
    tag: "Stok Warung",
    visual: "botol-600",
    countsTowardFreeDelivery: true,
  },
  {
    id: "apeet-botol-330",
    name: "Botol 330 ml (1 Dus)",
    category: "botol",
    categoryLabel: "Kemasan Botol",
    volumeSpec: "24 Botol × 330 ml",
    unitLabel: "Dus",
    retailPrice: 32000,
    wholesalePrice: 29000,
    wholesaleMinQty: 5,
    shortDesc: "Kemasan botol mini ringkas untuk jamuan tamu, acara seminar, konsumsi sekolah, dan paket nasi kotak katering.",
    highlights: [
      "Isi 24 botol mini 330 ml tanpa sisa terbuang",
      "Label biru ikonik APEET tampil bersih di meja rapat",
      "Pengiriman cepat untuk kebutuhan acara mendadak",
    ],
    visual: "botol-330",
    countsTowardFreeDelivery: true,
  },
  {
    id: "apeet-botol-1500",
    name: "APEET Botol 1500 ml (1 Dus)",
    category: "botol",
    categoryLabel: "Kemasan Botol",
    volumeSpec: "12 Botol × 1500 ml",
    unitLabel: "Dus",
    retailPrice: 46000,
    wholesalePrice: 41500,
    wholesaleMinQty: 5,
    shortDesc: "Botol besar 1,5 liter untuk kebutuhan hidrasi olahraga, perjalanan jauh, rumah makan, dan stok keluarga tanpa dispenser.",
    highlights: [
      "Isi 12 botol jumbo 1,5 liter per dus",
      "Tutup ulir kedap udara menjaga kesegaran mineral",
      "Hemat per liter untuk konsumsi harian",
    ],
    visual: "botol-1500",
    countsTowardFreeDelivery: true,
  },
  {
    id: "apeet-gelas-240",
    name: "Cup Gelas 200 ml (1 Dus)",
    category: "gelas",
    categoryLabel: "Kemasan Gelas",
    volumeSpec: "48 Cup × 200 ml",
    unitLabel: "Dus",
    retailPrice: 17000,
    wholesalePrice: 15000,
    wholesaleMinQty: 10,
    shortDesc: "Kemasan cup ekonomis isi 48 gelas lengkap dengan sedotan higienis. Pilihan utama hajatan, pengajian, posyandu, dan toko.",
    highlights: [
      "Isi penuh 48 gelas × 240 ml dengan tutup foil rapi",
      "Harga grosir khusus untuk acara hajatan & warung",
      "Tersedia stok puluhan dus siap kirim di hari yang sama",
    ],
    tag: "Favorit Acara",
    visual: "gelas-240",
    countsTowardFreeDelivery: true,
  },
];

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: "pandeglang-kota",
    name: "Kec. Pandeglang & Majasari",
    etaMinutes: "25 – 45 menit",
    minFreeOrder: "Min. 2 galon atau 2 dus",
    baseFee: 0,
    coverageDetail: "Alun-alun Pandeglang, Kabayan, Babakan Kalanganyar, Karaton, Sukaratu, Saruni.",
  },
  {
    id: "karangtanjung-kaduhejo",
    name: "Karangtanjung & Kaduhejo",
    etaMinutes: "30 – 50 menit",
    minFreeOrder: "Min. 2 galon atau 3 dus",
    baseFee: 5000,
    coverageDetail: "Cigadung, Pagadungan, Juhut, Ciputri, Saninten, Palurahan, Sukasari.",
  },
  {
    id: "cadasari-koroncong",
    name: "Cadasari, Koroncong & Banjar",
    etaMinutes: "40 – 60 menit",
    minFreeOrder: "Min. 3 galon atau 4 dus",
    baseFee: 7000,
    coverageDetail: "Cadasari, Tapos, Koroncong, Gerendong, Pasirjaksa, Kadubale, Cibodas.",
  },
  {
    id: "mandalawangi-cimanuk",
    name: "Cimanuk, Mandalawangi & Saketi",
    etaMinutes: "45 – 75 menit",
    minFreeOrder: "Min. 5 galon atau 5 dus",
    baseFee: 10000,
    coverageDetail: "Rocek, Kadudampit, Batubantar, Pari, Sodong, Kadugadung, Mengger.",
  },
  {
    id: "labuan-menes",
    name: "Menes, Carita & Labuan (Rute Terjadwal)",
    etaMinutes: "Jadwal pagi & sore",
    minFreeOrder: "Min. 10 dus / grosir",
    baseFee: 15000,
    coverageDetail: "Pengiriman armada box terjadwal pukul 09.00 & 14.30 WIB untuk warung dan agen.",
  },
  {
    id: "picung-bojong-mekarjaya",
    name: "Picung, Bojong & Mekarjaya",
    etaMinutes: "45 – 75 menit",
    baseFee: 10000,
    minFreeOrder: "Gratis ongkir min. 5 galon atau 5 dus",
    coverageDetail: "Picung, Bojong, Mekarjaya, Kadupandak, Citumenggung, Manggungjaya.",
  },
  {
    id: "jiput-cikedal-pagelaran",
    name: "Jiput, Cikedal & Pagelaran",
    etaMinutes: "Jadwal rute harian",
    baseFee: 12000,
    minFreeOrder: "Gratis ongkir min. 6 galon atau 8 dus",
    coverageDetail: "Jiput, Cikedal, Pagelaran, Sukacai, Babakanlor, Tegal.",
  },
  {
    id: "panimbang-sobang-munjul",
    name: "Panimbang, Sobang & Munjul",
    etaMinutes: "Rute terjadwal pagi/siang",
    baseFee: 15000,
    minFreeOrder: "Gratis ongkir min. 10 dus / grosir",
    coverageDetail: "Panimbang, Sobang, Munjul, Panimbangjaya, Pasanggrahan.",
  },
  {
    id: "pandeglang-selatan-barat-lainnya",
    name: "Kecamatan Lainnya (Angsana, Sindangresmi, Cigeulis, Cibaliung, Cimanggu, Cibitung, Cikeusik & Sumur)",
    etaMinutes: "Konfirmasi jadwal rute",
    baseFee: 20000,
    minFreeOrder: "Gratis ongkir min. 15 dus / pesanan khusus",
    coverageDetail: "Angsana, Sindangresmi, Cigeulis, Cisata, Patia, Sukaresmi, Pulosari, Cipeucang, Cibaliung, Cimanggu, Cibitung, Cikeusik, Sumur.",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "testi-1",
    name: "H. Rahmat Hidayat",
    role: "Pemilik Toko Sembako Berkah",
    location: "Pasar Badak, Pandeglang",
    quote: "Sejak berlangganan stok botol 600 ml dan gelas 240 ml di Agen APEET Pandeglang, kiriman tidak pernah telat. Tinggal telepon pagi, sebelum zuhur armada sudah bongkar di depan toko.",
    metric: "Rutin 35 dus / minggu",
  },
  {
    id: "testi-2",
    name: "Rina Kusumawardani",
    role: "Koordinator Rumah Tangga Kantor",
    location: "Jl. Kesehatan, Majasari",
    quote: "Untuk kebutuhan dispenser kantor dan tamu rapat, kami pakai galon isi ulang dan botol 330 ml APEET. Rasanya segar, tutupnya selalu tersegel rapi, dan tagihannya jelas.",
    metric: "12 galon / minggu · Antar tepat waktu",
  },
  {
    id: "testi-3",
    name: "Ibu Siti Nurjanah",
    role: "Pelanggan Rumah Tangga & Pengajian",
    location: "Cigadung, Karangtanjung",
    quote: "Waktu acara syukuran keluarga pesan 25 dus APEET Gelas, langsung diantar gratis sampai teras rumah dan bisa bayar di tempat setelah barang dihitung.",
    metric: "Tiba dalam 35 menit · COD lancar",
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export const SIQAYA_PRODUCT: Product = {
  id: "siqaya-botol-600",
  name: "SIQAYA Botol 600 ml (1 Dus)",
  category: "botol",
  categoryLabel: "Kemasan Botol",
  volumeSpec: "24 Botol × 600 ml",
  unitLabel: "Dus",
  retailPrice: 40000,
  wholesalePrice: 36000,
  wholesaleMinQty: 5,
  shortDesc: "Air minum kemasan botol 600 ml untuk kebutuhan harian, perjalanan, maupun stok warung di Pandeglang.",
  highlights: ["Isi 24 botol per dus", "Kemasan praktis siap saji", "Tersedia untuk layanan antar Pandeglang"],
  tag: "Tersedia",
  visual: "botol-600",
  countsTowardFreeDelivery: true,
  imageUrl: "/assets/aistudio/IMG-20261202-WA0024_1__fe86e94a.jpg",
};
