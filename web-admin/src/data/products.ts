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
};
export const APEET_PRODUCTS: ProductItem[] = [
  { id: 'apeet-gelas-220ml', name: 'APEET Cup 220 ml (Dus 48)', category: 'Gelas', variant: 'gelas', unitLabel: 'per dus', price: 24000, description: 'Praktis untuk rapat, pengajian, hajatan, dan keluarga.' },
  { id: 'apeet-botol-330ml', name: 'APEET Botol 330 ml (Dus 24)', category: 'Botol', variant: 'botol', unitLabel: 'per dus', price: 42000, description: 'Pas untuk tamu, perjalanan, dan konsumsi harian.' },
  { id: 'apeet-botol-600ml', name: 'APEET Botol 600 ml (Dus 24)', category: 'Botol', variant: 'botol', unitLabel: 'per dus', price: 48000, description: 'Ukuran botol segar untuk kerja dan aktivitas luar ruang.' },
  { id: 'apeet-galon-19l', name: 'APEET Galon 19 L', category: 'Galon', variant: 'galon', unitLabel: 'per galon', price: 18000, description: 'Stok air minum segar untuk rumah tangga, warung, dan kantor.' },
];
