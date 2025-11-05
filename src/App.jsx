import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import ProductPage from './pages/ProductPage'
import { CartProvider } from './context/CartContext'

export default function App(){
  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductPage />} />
          </Routes>
        </main>
        <footer className="py-6 text-center text-sm text-slate-500">PRE-Final Exam — Product Management App</footer>
      </div>
    </CartProvider>
  )
}
