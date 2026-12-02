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
  address: 'Jl. Raya Labuan KM 3, Kel. Sukaratu, Kec. Majasari, Kab. Pandeglang, Banten 42211',
  phoneDisplay: '0812-8521-6453',
  phoneHref: 'tel:+6281285216453',
  waNumber: '6281285216453',
  hours: 'Senin – Minggu, 07.00 – 20.00 WIB',
  galonNote: 'Galon 19 liter dipinjamkan (tidak harus beli).',
};

export const APEET_PRODUCTS: ProductItem[] = [
  {
    id: 'apeet-galon-19l',
    name: 'APEET Galon 19 L',
    category: 'Galon',
    variant: 'galon',
    unitLabel: 'per galon',
    price: 16000,
    description: 'Galon 19 liter dipinjamkan (tidak harus beli).',
  },
  {
    id: 'apeet-botol-600ml',
    name: 'APEET Botol 600 ml',
    category: 'Botol',
    variant: 'botol',
    unitLabel: 'per dus',
    price: 35000,
    description: 'Segar untuk kerja, tamu, dan aktivitas luar ruang.',
  },
  {
    id: 'apeet-botol-330ml',
    name: 'APEET Botol 330 ml',
    category: 'Botol',
    variant: 'botol',
    unitLabel: 'per dus',
    price: 32000,
    description: 'Praktis untuk konsumsi harian, rapat, dan acara.',
  },
  {
    id: 'apeet-cup-200ml',
    name: 'APEET Cup Gelas 200 ml',
    category: 'Gelas',
    variant: 'gelas',
    unitLabel: 'per dus',
    price: 17000,
    description: 'Cocok untuk rapat, pengajian, hajatan, dan keluarga.',
  },
];
