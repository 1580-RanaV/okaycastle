'use client'

import { useEffect, useMemo, useState } from 'react'

import ProductMediaCarousel from './ProductMediaCarousel'

const SIZE_ORDER = [
  { label: 'XS', key: 'xs' },
  { label: 'S', key: 's' },
  { label: 'M', key: 'm' },
  { label: 'L', key: 'l' },
  { label: 'XL', key: 'xl' },
]

export default function ProductScreen({ products, initialSlug }) {
  const product = useMemo(() => {
    const match = products.find((item) => item.slug === initialSlug)
    return match || products[0]
  }, [products, initialSlug])

  const frames = useMemo(() => {
    const imgs = [product.images?.front, product.images?.back].filter(Boolean)
    return imgs.length ? imgs : ['/winter.png']
  }, [product])

  const soldOut = SIZE_ORDER.every(({ key }) => !product.sizes?.[key])
  const [selectedSize, setSelectedSize] = useState(() => {
    const firstAvailable = SIZE_ORDER.find(({ key }) => product.sizes?.[key])
    return firstAvailable?.key || null
  })

  // reset selected size if product changes
  useEffect(() => {
    const firstAvailable = SIZE_ORDER.find(({ key }) => product.sizes?.[key])
    setSelectedSize(firstAvailable?.key || null)
  }, [product])
  const priceLabel =
    typeof product.price === 'number'
      ? new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(
          product.price
        )
      : ''

  return (
    <div className="flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-white text-black px-6 py-10 sm:px-10">
      <div className="flex w-full max-w-[1040px] flex-col items-center gap-6 text-center">
        <ProductMediaCarousel
          images={frames}
          title={product.title}
          maxHeight="60vh"
        />

        <div className="space-y-2">
          <h1 className="text-2xl font-light tracking-tight sm:text-3xl">{product.title}</h1>
          <p className="text-xs text-black/60 sm:text-sm">{product.description}</p>
          <p className="text-sm font-medium tracking-[0.2em]">{priceLabel}</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {SIZE_ORDER.map((size) => {
            const available = product.sizes?.[size.key]
            const isSelected = selectedSize === size.key && available
            return (
              <button
                type="button"
                key={size.key}
                className={[
                  'relative flex min-w-[58px] items-center justify-center px-4 py-2 text-xs font-medium uppercase tracking-[0.2em]',
                  available ? 'bg-black/5 text-black cursor-pointer' : 'bg-transparent text-black/35 cursor-not-allowed',
                  isSelected ? 'border border-black' : 'border border-transparent',
                ].join(' ')}
                onClick={() => available && setSelectedSize(size.key)}
                disabled={!available}
                >
                {size.label}
                {!available && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-1/2 h-px w-8 -translate-x-1/2 -translate-y-1/2 rotate-12 bg-black/35"
                  />
                )}
              </button>
            )
          })}
        </div>

        <button
          type="button"
          disabled={soldOut}
          className={[
            'group relative inline-flex items-center justify-center px-8 py-3 text-xs font-medium uppercase tracking-[0.3em]',
            'border border-black',
            soldOut ? 'cursor-not-allowed border-black/25 text-black/30' : 'text-black',
          ].join(' ')}
        >
          <span className={`transition ${soldOut ? 'opacity-0' : 'group-hover:opacity-0'}`}>Buy Now</span>
          <span
            aria-hidden="true"
            className={`absolute text-lg transition ${
              soldOut ? 'opacity-100 text-black/30' : 'opacity-0 text-black group-hover:opacity-100'
            }`}
          >
            X
          </span>
        </button>
      </div>
    </div>
  )
}
