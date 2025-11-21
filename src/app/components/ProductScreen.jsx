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
  const currentIndex = useMemo(
    () => products.findIndex((item) => item.slug === product.slug),
    [products, product.slug]
  )
  const nextSlug = products[(currentIndex + 1) % products.length]?.slug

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
      <div className="flex w-full max-w-[900px] flex-col items-center gap-5 text-center">
        {nextSlug && (
          <div className="flex w-full justify-end">
            <a
              href={`/market/${nextSlug}`}
              className="text-[11px] uppercase tracking-[0.35em] text-black underline-offset-4"
            >
              Next Item
            </a>
          </div>
        )}
        <ProductMediaCarousel
          images={frames}
          title={product.title}
          maxHeight="60vh"
        />

        <div className="space-y-1">
          <h1 className="text-xl font-light tracking-tight sm:text-2xl">{product.title}</h1>
          <p className="text-[11px] text-black/70 sm:text-xs">{product.description}</p>
          <p className="text-sm font-medium tracking-[0.15em]">{priceLabel}</p>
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
                  'relative flex min-w-[56px] items-center justify-center px-4 py-3 text-[11px] font-medium uppercase tracking-[0.2em]',
                  available ? 'cursor-pointer border border-black/20 bg-white text-black' : 'cursor-not-allowed border border-transparent bg-transparent text-black/35',
                  isSelected && available ? 'bg-black text-white border-black' : '',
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

        <div className="pt-1">
          <button
            type="button"
            disabled
            className="inline-flex min-w-[140px] items-center justify-center border border-black bg-black px-8 py-3 text-xs font-medium uppercase tracking-[0.2em] text-white opacity-40"
          >
            Buy
          </button>
        </div>
      </div>
    </div>
  )
}
