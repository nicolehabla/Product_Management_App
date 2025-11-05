import React from 'react'
import { Link } from 'react-router-dom'

export default function ProductCard({ product, onIncrement, onDecrement, onAddCart }) {
  return (
    <div className={`bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between`}>
      {/* Image */}
      <div className="p-4 flex justify-center items-center">
        <img
          src={product.image}
          alt={product.name}
          className="h-40 w-auto object-contain rounded-md"
        />
      </div>

      {/* Info */}
      <div className="px-4 pb-4 flex flex-col flex-grow">
        <Link
          to={`/product/${product.id}`}
          className="text-lg font-semibold text-slate-800 hover:text-blue-600 hover:underline"
        >
          {product.name}
        </Link>

        <div className="text-sm text-slate-500">
          {product.category} · Rating: <span className="text-yellow-500">⭐</span> {product.rating}
        </div>

        <div className="mt-2 font-bold text-blue-600 text-lg">
          ${product.price.toFixed(2)}
        </div>
        <div className="text-sm text-slate-600">
          Subtotal: <strong>${(product.price * product.quantity).toFixed(2)}</strong>
        </div>

        {/* Quantity Controls */}
        <div className="mt-3 flex items-center gap-2">
          <button
            onClick={() => onDecrement(product.id)}
            className="px-3 py-1 bg-slate-100 rounded hover:bg-slate-200"
          >
            −
          </button>
          <div className="px-2 font-medium">{product.quantity}</div>
          <button
            onClick={() => onIncrement(product.id)}
            className="px-3 py-1 bg-slate-100 rounded hover:bg-slate-200"
          >
            +
          </button>
        </div>

        {/* Action Buttons */}
        <div className="mt-4 flex gap-2">
          <button
            onClick={() => onAddCart(product)}
            className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
          >
            Add to Cart
          </button>
          <Link
            to={`/product/${product.id}`}
            className="flex-1 px-3 py-2 border border-slate-300 text-slate-700 rounded-md hover:bg-slate-50 transition text-center"
          >
            Details
          </Link>
        </div>

        {/* Low Stock */}
        {product.quantity < 5 && (
          <div className="mt-3 text-yellow-700 text-sm font-medium">
            ⚠ Low Stock
          </div>
        )}
      </div>
    </div>
  )
}
