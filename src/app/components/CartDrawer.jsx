'use client'

import Image from 'next/image'
import { useMemo, useState } from 'react'

import { useCart } from './CartProvider'
import { useFlag } from './useFlag'

const formatPrice = (price) =>
  `Rs. ${new Intl.NumberFormat('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(price || 0)}`

export default function CartDrawer() {
  const { items, subtotal, isOpen, closeCart, updateQty, removeItem } = useCart()
  const [checkoutState, setCheckoutState] = useState('idle') // idle | loading | disabled
  const newCheckout = useFlag('new-checkout')

  const overlayVisible = isOpen

  const handleCheckout = () => {
    if (checkoutState === 'loading' || checkoutState === 'disabled') return
    setCheckoutState('loading')
    setTimeout(() => setCheckoutState('disabled'), 1200)
  }

  const checkoutLabel =
    checkoutState === 'loading' ? 'Processing...' : checkoutState === 'disabled' ? 'Checkout disabled, check back later.' : newCheckout ? 'Reserve on WhatsApp' : 'Checkout'

  const cartEmpty = items.length === 0

  const containerClasses = useMemo(
    () =>
      [
        'fixed inset-0 z-50 transition',
        overlayVisible ? 'pointer-events-auto' : 'pointer-events-none',
      ].join(' '),
    [overlayVisible]
  )

  return (
    <div className={containerClasses} aria-hidden={!overlayVisible}>
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/20 transition-opacity duration-300 ${overlayVisible ? 'opacity-100' : 'opacity-0'}`}
        onClick={closeCart}
      />

      {/* Panel */}
      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-xl transform flex-col bg-white shadow-xl transition-all duration-300 sm:max-w-md ${
          overlayVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-4 text-xs uppercase tracking-[0.18em] text-black">
          <span>Cart</span>
          <button type="button" onClick={closeCart} className="text-[11px] uppercase tracking-[0.18em]">
            Close
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5">
          {cartEmpty ? (
            <p className="pt-10 text-xs uppercase tracking-[0.16em] text-black/60">Cart is empty.</p>
          ) : (
            items.map((item) => (
              <div key={`${item.slug}-${item.size}`} className="border-b border-black/10 py-4">
                <div className="flex items-start gap-4">
                  <div className="relative h-20 w-16 flex-shrink-0">
                    <Image
                      src={item.image || '/logo.png'}
                      alt={item.title}
                      fill
                      sizes="80px"
                      className="object-contain"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-2 text-[11px] uppercase tracking-[0.12em] text-black">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[11px]">{item.title}</p>
                        <p className="text-[10px] text-black/60">Size: {item.size}</p>
                      </div>
                      <p className="text-[11px]">{formatPrice(item.price)}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        className="h-6 w-6 border border-black/30 text-[12px]"
                        onClick={() => updateQty(item.slug, item.size, -1)}
                        disabled={item.qty <= 1}
                      >
                        -
                      </button>
                      <span className="text-[11px]">{item.qty}</span>
                      <button
                        type="button"
                        className="h-6 w-6 border border-black/30 text-[12px] disabled:cursor-not-allowed disabled:border-black/10 disabled:text-black/30"
                        onClick={() => updateQty(item.slug, item.size, 1)}
                        disabled={item.qty >= 2}
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      className="self-end text-[10px] uppercase tracking-[0.14em] text-black/60 underline"
                      onClick={() => removeItem(item.slug, item.size)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="border-t border-black/10 px-5 py-4">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.16em] text-black">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <button
            type="button"
            onClick={handleCheckout}
            disabled={cartEmpty || checkoutState === 'loading'}
            className={[
              'mt-4 w-full px-6 py-3 text-[11px] font-semibold tracking-[0.16em]',
              cartEmpty ? 'bg-black/10 text-black/50' : 'bg-black text-white',
              checkoutState === 'loading' ? 'opacity-70' : '',
            ].join(' ')}
          >
            {checkoutLabel}
          </button>
          <p className="mt-2 text-[10px] tracking-[0.08em] text-black/60">
            Shipping, taxes, and discount codes are calculated at checkout.
          </p>
        </div>
      </aside>
    </div>
  )
}
