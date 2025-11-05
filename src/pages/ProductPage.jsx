import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function ProductPage(){
  const { id } = useParams();
  const navigate = useNavigate();
  const cart = useCart();
  const products = JSON.parse(localStorage.getItem('pm_products')) || [];
  const product = products.find(p=>p.id===Number(id));
  if(!product) return <div className="max-w-4xl mx-auto p-4">Product not found <button onClick={()=>navigate(-1)} className="ml-2 px-3 py-1 border rounded">Back</button></div>

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow p-6">
      <div className="flex gap-6 flex-col md:flex-row">
        <img src={product.image} className="w-full md:w-80 h-56 object-cover rounded" />
        <div>
          <h2 className="text-2xl font-semibold">{product.name}</h2>
          <div className="text-sm text-slate-600">{product.category} • Rating: {product.rating}</div>
          <div className="text-xl text-blue-600 font-bold mt-3">${product.price.toFixed(2)}</div>
          <p className="mt-3 text-slate-700">{product.description}</p>
          <p className="mt-2 text-slate-600"><strong>Specs:</strong> {product.specs}</p>
          <div className="mt-4 flex gap-2">
            <button onClick={()=>cart.add(product)} className="px-4 py-2 bg-blue-600 text-white rounded">Add to Cart</button>
            <button onClick={()=>navigate(-1)} className="px-4 py-2 border rounded">Back</button>
          </div>
        </div>
      </div>
    </div>
  )
}
