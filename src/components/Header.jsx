import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { totalItems, totalCost } = useCart();

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo and Title */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-sm transition-transform group-hover:scale-105">
            PM
          </div>
          <div>
            <h1 className="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
              Product Management
            </h1>
            <p className="text-xs text-gray-500">PRE-Final Exam</p>
          </div>
        </Link>

        {/* Right Section */}
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-2 text-sm bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
            <span className="text-lg">🛒</span>
            <span className="font-semibold text-gray-700">{totalItems}</span>
            <span className="text-gray-400">|</span>
            <span className="text-blue-600 font-semibold">${totalCost.toFixed(2)}</span>
          </div>

          <Link
            to="/"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-sm transition"
          >
            Home
          </Link>
        </div>
      </div>
    </header>
  );
}
