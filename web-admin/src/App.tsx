import { useEffect, useState } from "react";
import { BrandStory } from "./components/BrandStory";
import { CartDrawer, CartItem } from "./components/CartDrawer";
import { DeliverySection } from "./components/DeliverySection";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { MitraRegisterSection } from "./components/MitraRegisterSection";
import { PriceTier, ProductCatalog } from "./components/ProductCatalog";
import { Product } from "./data/products";
export default function App() {
  const [priceTier, setPriceTier] = useState<PriceTier>("retail");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastText, setToastText] = useState<string | null>(null);
  useEffect(() => { if (!toastText) return; const t = window.setTimeout(() => setToastText(null), 2600); return () => window.clearTimeout(t); }, [toastText]);
  const handleAddToCart = (product: Product, quantity: number) => { setCartItems((prev) => { const ex = prev.find((i) => i.product.id === product.id); return ex ? prev.map((i) => i.product.id === product.id ? { ...i, quantity: i.quantity + quantity } : i) : [...prev, { product, quantity }]; }); setToastText(`${product.name} (${quantity} ${product.unitLabel}) ditambahkan ke keranjang`); };
  const handleUpdateQty = (id: string, q: number) => setCartItems((p) => q <= 0 ? p.filter((i) => i.product.id !== id) : p.map((i) => i.product.id === id ? { ...i, quantity: q } : i));
  const handleRemoveItem = (id: string) => setCartItems((p) => p.filter((i) => i.product.id !== id));
  const handleClearCart = () => setCartItems([]);
  const totalCount = cartItems.reduce((s, i) => s + i.quantity, 0);
  const cartQtyById = cartItems.reduce<Record<string, number>>((acc, i) => { acc[i.product.id] = i.quantity; return acc; }, {});
  return (<div className="min-h-screen flex flex-col bg-slate-50 text-slate-900"><Header cartCount={totalCount} onOpenCart={() => setIsCartOpen(true)} /><main className="flex-1"><Hero onQuickOrderClick={() => document.getElementById("produk")?.scrollIntoView({ behavior: "smooth" })} /><ProductCatalog priceTier={priceTier} onChangePriceTier={setPriceTier} onAddToCart={handleAddToCart} cartQtyById={cartQtyById} /><DeliverySection /><BrandStory /><MitraRegisterSection /></main><Footer /><CartDrawer isOpen={isCartOpen} items={cartItems} onClose={() => setIsCartOpen(false)} onUpdateQty={handleUpdateQty} onRemoveItem={handleRemoveItem} onClearCart={handleClearCart} />{toastText && <div role="status" className="fixed bottom-5 right-5 z-50 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-medium text-white shadow-lg">{toastText}</div>}</div>);
}
