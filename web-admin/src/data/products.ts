export type VisualVariant = 'gelas' | 'botol' | 'galon';

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  variant: VisualVariant;
  unitLabel: string;
  price: number;
  description: string;
}

export const AGENT_CONTACT = {
  brand: 'APEET Pandeglang',
  address: 'Jl. Raya Pandeglang, Maja Tengah, Kel. Sukaratu, Kec. Majasari, Kab. Pandeglang',
  phoneDisplay: '0812-8521-6453',
  phoneHref: 'tel:+6281285216453',
  waNumber: '6281285216453',
  hours: 'Senin - Minggu · 07.00 - 21.00 WIB',
};

export const APEET_PRODUCTS: ProductItem[] = [
  {
    id: 'apeet-gelas-220ml',
    name: 'APEET Cup / Gelas 220 ml (Dus isi 48)',
    category: 'Gelas',
    variant: 'gelas',
    unitLabel: 'per dus',
    price: 24000,
    description: 'Cocok untuk rapat, pengajian, hajatan, dan konsumsi harian keluarga.',
  },
  {
    id: 'apeet-botol-330ml',
    name: 'APEET Botol 330 ml (Dus isi 24)',
    category: 'Botol',
    variant: 'botol',
    unitLabel: 'per dus',
    price: 42000,
    description: 'Praktis dibawa bepergian, tamu kantor, dan paket snack acara.',
  },
  {
    id: 'apeet-botol-600ml',
    name: 'APEET Botol 600 ml (Dus isi 24)',
    category: 'Botol',
    variant: 'botol',
    unitLabel: 'per dus',
    price: 48000,
    description: 'Ukuran standar harian yang segar untuk aktivitas kerja dan perjalanan.',
  },
  {
    id: 'apeet-galon-19l',
    name: 'APEET Galon 19 Liter (Isi Ulang / Baru)',
    category: 'Galon',
    variant: 'galon',
    unitLabel: 'per galon',
    price: 18000,
    description: 'Pasokan air minum segar berkelanjutan untuk rumah tangga, warung, dan kantor.',
  },
];

export const DELIVERY_AREAS = [
  { kecamatan: 'Majasari', kelurahan: 'Maja Tengah, Kel. Sukaratu & sekitarnya', ongkir: 'Gratis / Prioritas' },
  { kecamatan: 'Pandeglang', kelurahan: 'Kabayan, Saruni, Kadomas & sekitarnya', ongkir: 'Terjangkau' },
  { kecamatan: 'Kaduhejo', kelurahan: 'Mandalahayu, Ciputri & sekitarnya', ongkir: 'Terjangkau' },
  { kecamatan: 'Karangtanjung', kelurahan: 'Juhut, Kadumerak & sekitarnya', ongkir: 'Terjangkau' },
];
