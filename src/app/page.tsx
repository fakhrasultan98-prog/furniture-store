"use client";

import React, { useState, useEffect } from 'react';

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
}

interface CartItem extends Product {
  quantity: number;
}

const CATEGORIES = ["All", "Bed Room", "Study Room", "Living Room", "Guest Room", "Lawn Furniture", "Others"];

const INITIAL_PRODUCTS: Product[] = [
  { id: '1', name: 'Royal Velvet Bed', price: 1200, category: 'Bed Room', image: 'https://images.unsplash.com/photo-1505693419148-ad3035718e65?w=800' },
  { id: '2', name: 'Office Work Station', price: 450, category: 'Study Room', image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800' },
  { id: '3', name: 'Modern Sofa Set', price: 1500, category: 'Living Room', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800' },
  { id: '4', name: 'Guest Lounge Chair', price: 300, category: 'Guest Room', image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=800' },
  { id: '5', name: 'Teak Wood Table', price: 600, category: 'Others', image: 'https://images.unsplash.com/photo-1530018607912-eff2df11a7be?w=800' },
];

export default function StoreFront() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const savedProducts = localStorage.getItem('furniture_store_data');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      setProducts(INITIAL_PRODUCTS);
      localStorage.setItem('furniture_store_data', JSON.stringify(INITIAL_PRODUCTS));
    }
    const savedCart = localStorage.getItem('furniture_cart');
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  useEffect(() => {
    localStorage.setItem('furniture_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item).filter(item => item.quantity > 0));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const filteredProducts = activeCategory === "All" ? products : products.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-white font-bold text-xl">F</div>
            <span className="text-2xl font-black tracking-tighter">FURNI.<span className="text-orange-500">CO</span></span>
          </div>
          <div className="flex items-center gap-6">
            <a href="/admin" className="text-sm font-bold uppercase tracking-widest text-slate-400 hover:text-black transition">Admin Panel</a>
            <button onClick={() => setIsCartOpen(true)} className="relative p-3 bg-slate-100 rounded-2xl hover:bg-orange-500 hover:text-white transition-all group">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
              {cart.length > 0 && <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">{cart.length}</span>}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="px-6 py-10">
        <div className="max-w-7xl mx-auto rounded-[3rem] bg-slate-900 overflow-hidden relative min-h-[500px] flex items-center">
          <img 
            src="https://images.unsplash.com/photo-1538688543635-08193f037a9a?w=1200" 
            className="absolute inset-0 w-full h-full object-cover opacity-40" 
            alt="Hero Background"
          />
          <div className="relative z-10 p-10 md:p-20 max-w-2xl">
            <span className="text-orange-500 font-bold tracking-[0.3em] uppercase text-sm mb-4 block">New Collection 2026</span>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-[1.1]">Luxury for Your <span className="text-orange-500 underline">Living</span> Space.</h1>
            <p className="text-slate-300 text-lg mb-10">Experience the perfect blend of modern aesthetics and ergonomic design in every piece.</p>
            <button className="bg-orange-500 text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-white hover:text-black transition-all shadow-xl shadow-orange-950/20">Browse Catalog</button>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
          <h2 className="text-4xl font-black italic">Popular Pieces</h2>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <button 
                key={cat} 
                onClick={() => setActiveCategory(cat)} 
                className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${activeCategory === cat ? "bg-black text-white" : "bg-slate-100 text-slate-500 hover:bg-slate-200"}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <div key={product.id} className="group bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500">
              <div className="relative aspect-[4/5] overflow-hidden bg-slate-100">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  onError={(e) => { e.currentTarget.src = "https://placehold.co/600x800?text=Furniture"; }}
                />
                <div className="absolute top-5 left-5 bg-white/90 backdrop-blur px-4 py-1 rounded-full text-[10px] font-black uppercase text-orange-600 tracking-tighter">{product.category}</div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-1">{product.name}</h3>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-2xl font-black text-slate-900">${product.price}</span>
                  <button onClick={() => addToCart(product)} className="bg-black text-white px-6 py-3 rounded-xl font-bold hover:bg-orange-500 transition-colors">Add</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cart Sidebar */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsCartOpen(false)}></div>
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl p-8 flex flex-col">
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-3xl font-black italic">Cart.</h2>
              <button onClick={() => setIsCartOpen(false)} className="text-2xl">✕</button>
            </div>
            <div className="flex-1 overflow-y-auto space-y-6">
              {cart.map(item => (
                <div key={item.id} className="flex gap-4 items-center">
                  <img src={item.image} className="w-24 h-24 rounded-3xl object-cover" alt="" />
                  <div className="flex-1">
                    <h4 className="font-bold">{item.name}</h4>
                    <p className="text-orange-600 font-black">${item.price}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <button onClick={() => updateQuantity(item.id, -1)} className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center font-bold">-</button>
                      <span className="font-bold">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)} className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center font-bold">+</button>
                    </div>
                  </div>
                </div>
              ))}
              {cart.length === 0 && <p className="text-center text-slate-400 font-bold py-20">Your cart is feeling lonely...</p>}
            </div>
            <div className="mt-8 border-t pt-8">
              <div className="flex justify-between text-2xl font-black mb-6">
                <span>Total</span>
                <span className="text-orange-600">${cartTotal}</span>
              </div>
              <button className="w-full bg-black text-white py-5 rounded-2xl font-black text-lg hover:bg-orange-500 transition-all">Complete Checkout</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}