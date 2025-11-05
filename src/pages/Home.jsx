import React, { useState } from 'react'
import ProductCard from '../components/ProductCard'
import ProductForm from '../components/ProductForm'
import CartSidebar from '../components/CartSidebar'
import { useCart } from '../context/CartContext'

const DEFAULT_PRODUCTS = [
  { id:1, name:'Cordless Headphones', category:'Electronics', price:129.99, quantity:8, image:'/assets/headphones.jpg', description:'Comfortable cordless headphones with 20h battery life.', specs:'Bluetooth 5.2 · Noise-cancelling · 20h battery', rating:4.5 },
  { id:2, name:'Wireless Mouse', category:'Accessories', price:25.0, quantity:3, image:'/assets/mouse.jpg', description:'Ergonomic wireless mouse', specs:'2.4GHz · Rechargeable · 1600 DPI', rating:4.3 },
  { id:3, name:'Gaming Laptop', category:'Computers', price:999.99, quantity:10, image:'/assets/laptop.jpg', description:'High-performance laptop', specs:'i7 · 16GB · RTX 3060', rating:4.8 }
]

export default function Home(){ 
  const { add } = useCart();
  const [products, setProducts] = useState(()=>{
    try{ return JSON.parse(localStorage.getItem('pm_products')) || DEFAULT_PRODUCTS }catch{ return DEFAULT_PRODUCTS }
  });
  const [filter, setFilter] = useState('All');
  const [form, setForm] = useState(getEmpty());
  const [errors, setErrors] = useState({});

  const categories = ['All', ...Array.from(new Set(products.map(p=>p.category)))];
  const filtered = filter==='All' ? products : products.filter(p=>p.category===filter);
  const total = products.reduce((s,p)=>s + p.price * p.quantity, 0);

  function inc(id){ setProducts(prev=> prev.map(p=> p.id===id ? {...p, quantity: p.quantity+1} : p)) }
  function dec(id){ setProducts(prev=> prev.map(p=> p.id===id ? {...p, quantity: Math.max(0,p.quantity-1)} : p)) }

  function onChange(e){ const {name,value}=e.target; setForm(f=>({...f,[name]:value})) }
  function onReset(){ setForm(getEmpty()); setErrors({}) }

  function onSubmit(e){
    e.preventDefault();
    const v = validate(form);
    setErrors(v);
    if(Object.keys(v).length) return;
    const next = products.reduce((m,p)=>Math.max(m,p.id),0)+1;
    const np = { id: next, name: form.name.trim(), category: form.category.trim(), price: Number(form.price), quantity: Number(form.quantity), image: form.image || '/assets/headphones.jpg', description: form.description, specs: form.specs, rating: Number(form.rating)||0 };
    setProducts([np, ...products]);
    localStorage.setItem('pm_products', JSON.stringify([np, ...products]));
    setForm(getEmpty());
    setFilter('All');
  }

  function addToCart(p){ add(p) }

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-slate-600">Filter by category: 
            <select value={filter} onChange={e=>setFilter(e.target.value)} className="ml-2 border rounded px-2 py-1">
              {categories.map(c=> <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="text-sm font-semibold text-slate-700">{products.length} product(s) • ${total.toFixed(2)}</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map(p=> <ProductCard key={p.id} product={p} onIncrement={inc} onDecrement={dec} onAddCart={addToCart} />)}
        </div>
      </div>

      <aside className="space-y-4">
        <ProductForm form={form} onChange={onChange} onSubmit={onSubmit} onReset={onReset} errors={errors} />
        <CartSidebar />
      </aside>
    </div>
  )
}

function getEmpty(){ return { name:'', category:'', image:'', price:'', quantity:1, rating:'', description:'', specs:'' } }
function validate(f){ const e={}; if(!f.name||f.name.trim().length<2) e.name='Name required'; if(f.price==='') e.price='Price required'; return e }
