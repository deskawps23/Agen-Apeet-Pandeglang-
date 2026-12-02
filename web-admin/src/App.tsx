import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCatalog } from './components/ProductCatalog';
import { CartDrawer, CartEntry } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { ProductItem } from './data/products';

export function App() {
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const onAddToCart = (product: ProductItem) => {
    setCart((prev) => {
      const hit = prev.find((e) => e.product.id === product.id);
      return hit ? prev.map((e) => (e.product.id === product.id ? { ...e, qty: e.qty + 1 } : e)) : [...prev, { product, qty: 1 }];
    });
  };
  const onChangeQty = (id: string, delta: number) =>
    setCart((prev) => prev.map((e) => (e.product.id === id ? { ...e, qty: e.qty + delta } : e)).filter((e) => e.qty > 0));
  const onRemove = (id: string) => setCart((prev) => prev.filter((e) => e.product.id !== id));

  return (
    <div id="top" className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header cartCount={cart.reduce((s, e) => s + e.qty, 0)} onOpenCart={() => setIsCartOpen(true)} />
      <main id="produk" className="flex-1">
        <Hero onQuickOrderClick={() => setIsCartOpen(true)} />
        <ProductCatalog onAddToCart={onAddToCart} />
      </main>
      <Footer />
      <CartDrawer isOpen={isCartOpen} items={cart} onClose={() => setIsCartOpen(false)} onChangeQty={onChangeQty} onRemove={onRemove} onClear={() => setCart([])} />
    </div>
  );
}

export default App;
