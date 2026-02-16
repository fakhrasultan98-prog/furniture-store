"use client";

import React, { useState, useEffect } from 'react';

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
}

const CATEGORIES = ["Bed Room", "Study Room", "Living Room", "Guest Room", "Lawn Furniture", "Others"];

export default function Admin() {
  const [isAuth, setIsAuth] = useState(false);
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [cat, setCat] = useState(CATEGORIES[0]);
  const [img, setImg] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem('furniture_store_data');
    if (saved) setProducts(JSON.parse(saved));
  }, []);

  const login = (e: React.FormEvent) => {
    e.preventDefault();
    if (user === "admin" && pass === "1234") setIsAuth(true);
    else alert("Login Failed!");
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const newP: Product = { 
      id: Date.now().toString(), 
      name, 
      price: Number(price), 
      category: cat, 
      image: img || 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800' 
    };
    const updated = [...products, newP];
    setProducts(updated);
    localStorage.setItem('furniture_store_data', JSON.stringify(updated));
    setName(""); setPrice(""); setImg("");
    alert("Product Added Successfully!");
  };

  const del = (id: string) => {
    const updated = products.filter(p => p.id !== id);
    setProducts(updated);
    localStorage.setItem('furniture_store_data', JSON.stringify(updated));
  };

  if (!isAuth) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="bg-white p-10 rounded-[3rem] shadow-2xl max-w-sm w-full border border-slate-100">
        <h2 className="text-3xl font-black mb-2 text-center">Admin Console</h2>
        <p className="text-slate-400 text-center mb-8 text-sm font-bold">LIFETIME ACCESS ONLY</p>
        <form onSubmit={login} className="space-y-4">
          <input type="text" placeholder="Username" className="w-full p-4 rounded-2xl bg-slate-100 outline-none focus:ring-2 focus:ring-orange-500" onChange={e => setUser(e.target.value)} />
          <input type="password" placeholder="Password" className="w-full p-4 rounded-2xl bg-slate-100 outline-none focus:ring-2 focus:ring-orange-500" onChange={e => setPass(e.target.value)} />
          <button className="w-full bg-black text-white py-4 rounded-2xl font-black hover:bg-orange-500 transition shadow-xl">Enter Dashboard</button>
        </form>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12">
        <div className="lg:w-1/3">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 sticky top-12">
            <h2 className="text-2xl font-black mb-6 italic">Add Inventory.</h2>
            <form onSubmit={handleAdd} className="space-y-4">
              <input required placeholder="Item Name" className="w-full p-4 rounded-xl bg-slate-50 border-none outline-none focus:ring-2 focus:ring-orange-500" value={name} onChange={e => setName(e.target.value)} />
              <input required type="number" placeholder="Price ($)" className="w-full p-4 rounded-xl bg-slate-50 border-none outline-none focus:ring-2 focus:ring-orange-500" value={price} onChange={e => setPrice(e.target.value)} />
              <select className="w-full p-4 rounded-xl bg-slate-50 border-none outline-none focus:ring-2 focus:ring-orange-500" value={cat} onChange={e => setCat(e.target.value)}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <input placeholder="Unsplash Image URL" className="w-full p-4 rounded-xl bg-slate-50 border-none outline-none focus:ring-2 focus:ring-orange-500" value={img} onChange={e => setImg(e.target.value)} />
              <button className="w-full bg-orange-500 text-white py-4 rounded-xl font-black hover:bg-black transition-all">Save Product</button>
              <button type="button" onClick={() => window.location.href="/"} className="w-full text-slate-400 font-bold py-2 hover:text-black">Return to Store</button>
            </form>
          </div>
        </div>

        <div className="lg:w-2/3">
          <h2 className="text-3xl font-black mb-8 italic">Management Dashboard.</h2>
          <div className="space-y-4">
            {products.map(p => (
              <div key={p.id} className="bg-white p-4 rounded-[1.5rem] flex items-center justify-between shadow-sm border border-slate-100">
                <div className="flex items-center gap-6">
                  <img src={p.image} className="w-20 h-20 rounded-2xl object-cover" alt="" />
                  <div>
                    <h4 className="font-black text-slate-800">{p.name}</h4>
                    <p className="text-orange-500 font-bold text-sm">${p.price} — {p.category}</p>
                  </div>
                </div>
                <button onClick={() => del(p.id)} className="bg-red-50 text-red-500 p-4 rounded-2xl hover:bg-red-500 hover:text-white transition-all">Delete</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}