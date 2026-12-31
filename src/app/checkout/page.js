'use client'

import Link from 'next/link'
import { useState } from 'react'

import Navbar from '@/app/components/Navbar'
import Footer from '@/app/components/Footer'
import { useCart } from '@/app/components/CartProvider'
import { track } from '@/app/components/track'

const formatPrice = (price) =>
  `Rs. ${new Intl.NumberFormat('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(price || 0)}`

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart()
  const [orderNumber, setOrderNumber] = useState(null)

  const placeOrder = () => {
    if (!items.length) return
    track('productOrdered', items.map((item) => ({ productId: item.slug, quantity: item.qty })))
    setOrderNumber(`OK-${Math.floor(100000 + Math.random() * 900000)}`)
    clearCart()
  }

  return (
    <div className="bg-white text-black">
      <Navbar />

      <main className="mx-auto min-h-screen max-w-[640px] px-6 pb-16 pt-32 text-xs uppercase tracking-[0.16em]">
        <p className="border border-black px-4 py-3">
          This is a test store. Nothing is charged or shipped.
        </p>

        {orderNumber ? (
          <section className="space-y-4 pt-8">
            <h1 className="text-sm tracking-[0.18em]">Test order confirmed</h1>
            <p>Order number: {orderNumber}</p>
            <Link href="/market" className="inline-block underline">
              Back to market
            </Link>
          </section>
        ) : items.length === 0 ? (
          <section className="space-y-4 pt-8">
            <h1 className="text-sm tracking-[0.18em]">Cart is empty.</h1>
            <Link href="/market" className="inline-block underline">
              Back to market
            </Link>
          </section>
        ) : (
          <section className="pt-8">
            <h1 className="text-sm tracking-[0.18em]">Checkout</h1>
            <ul>
              {items.map((item) => (
                <li key={`${item.slug}-${item.size}`} className="flex justify-between gap-4 border-b border-black/10 py-4">
                  <span>
                    {item.title} · {item.size} · Qty {item.qty}
                  </span>
                  <span className="whitespace-nowrap">{formatPrice(item.price * item.qty)}</span>
                </li>
              ))}
            </ul>
            <div className="flex justify-between py-4">
              <span>Total</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <button
              type="button"
              onClick={placeOrder}
              className="w-full bg-black px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white"
            >
              Place test order
            </button>
          </section>
        )}
      </main>

      <Footer />
    </div>
  )
}
