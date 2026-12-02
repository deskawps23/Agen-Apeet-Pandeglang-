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

  const handleAddToCart = (product: ProductItem) => {
    setCart((prev) => {
      const found = prev.find((e) => e.product.id === product.id);
      if (found) {
        return prev.map((e) => (e.product.id === product.id ? { ...e, qty: e.qty + 1 } : e));
      }
      return [...prev, { product, qty: 1 }];
    });
  };

  const handleChangeQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((e) => (e.product.id === productId ? { ...e, qty: e.qty + delta } : e))
        .filter((e) => e.qty > 0)
    );
  };

  const handleRemove = (productId: string) => {
    setCart((prev) => prev.filter((e) => e.product.id !== productId));
  };

  const cartCount = cart.reduce((sum, e) => sum + e.qty, 0);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />
      <main id="produk" className="flex-1">
        <Hero onQuickOrderClick={() => setIsCartOpen(true)} />
        <ProductCatalog onAddToCart={handleAddToCart} />
      </main>
      <Footer />
      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onChangeQty={handleChangeQty}
        onRemove={handleRemove}
        onClear={() => setCart([])}
      />
    </div>
  );
}

export default App;
