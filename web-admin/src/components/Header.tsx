import React, { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

interface HeaderProps { cartCount: number; onOpenCart: () => void; }
const LINKS = [
  { href: '#produk', label: 'Produk' },
  { href: '#pengiriman', label: 'Call & Delivery' },
  { href: '#area-antar', label: 'Area Antar' },
  { href: '#tentang', label: 'Tentang Kami' },
];

export const Header: React.FC<HeaderProps> = ({ cartCount, onOpenCart }) => {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-3.5 sm:px-6">
        <a href="#top" className="font-display text-lg font-extrabold text-sky-900 whitespace-nowrap">APEET Pandeglang</a>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          {LINKS.map((l) => <a key={l.href} href={l.href} className="hover:text-sky-800">{l.label}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <button type="button" onClick={onOpenCart} className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-sky-700 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-800">
            <ShoppingBag className="h-4 w-4" /><span>Keranjang</span><span className="font-mono text-xs">({cartCount})</span>
          </button>
          <button type="button" onClick={() => setOpen((p) => !p)} className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 md:hidden">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden flex flex-col gap-1">
          {LINKS.map((l) => <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-2 text-sm font-medium text-slate-700">{l.label}</a>)}
        </div>
      )}
    </header>
  );
};
