import React from "react";
import { useCart } from "../context/CartContext";

export default function CartSidebar() {
  const { cart, remove, clear, totalItems, totalCost } = useCart();

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 flex flex-col">
      <h4 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
        Shopping Cart
      </h4>

      {cart.length === 0 ? (
        <div className="text-sm text-gray-500 mt-4 italic">Your cart is empty.</div>
      ) : (
        <div className="mt-4 space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-start justify-between border-b border-gray-100 pb-2"
            >
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">{item.name}</p>
                <p className="text-xs text-gray-500">Qty: {item.qty}</p>
              </div>

              <div className="text-right">
                <p className="text-sm font-semibold text-gray-700">
                  ${(item.qty * item.price).toFixed(2)}
                </p>
                <button
                  onClick={() => remove(item.id)}
                  className="mt-1 text-xs px-2 py-1 bg-red-50 text-red-600 rounded-md hover:bg-red-100 transition"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          {/* Total Summary */}
          <div className="pt-3 border-t border-gray-200">
            <div className="flex justify-between text-sm font-semibold text-gray-800">
              <span>Total ({totalItems} items)</span>
              <span className="text-blue-700">${totalCost.toFixed(2)}</span>
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-4 flex gap-3">
            <button
              onClick={clear}
              className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition"
            >
              Clear Cart
            </button>
            <button
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition"
            >
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
