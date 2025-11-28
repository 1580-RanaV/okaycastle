'use client'

import { useEffect, useMemo, useState } from 'react'
import Image from 'next/image'

import ProductMediaCarousel from './ProductMediaCarousel'
import { useCart } from './CartProvider'

const SIZE_ORDER = [
  { label: 'XS', key: 'xs' },
  { label: 'S', key: 's' },
  { label: 'M', key: 'm' },
  { label: 'L', key: 'l' },
  { label: 'XL', key: 'xl' },
]

export default function ProductScreen({ products, initialSlug }) {
  const { addItem } = useCart()
  const product = useMemo(() => {
    const match = products.find((item) => item.slug === initialSlug)
    return match || products[0]
  }, [products, initialSlug])
  const detailLines = useMemo(
    () => (product.description || '').split(',').map((line) => line.trim()).filter(Boolean),
    [product.description]
  )
  const currentIndex = useMemo(
    () => products.findIndex((item) => item.slug === product.slug),
    [products, product.slug]
  )
  const nextSlug = products[(currentIndex + 1) % products.length]?.slug

  const frames = useMemo(() => {
    const imgs = [product.images?.front, product.images?.back].filter(Boolean)
    return imgs.length ? imgs : ['/logo.png']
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
    <div className="flex min-h-screen w-full flex-col bg-white pb-16 pt-0 text-black md:pt-0 lg:flex-row lg:px-0 lg:pt-0">
      {/* Images: stacked on desktop, carousel on mobile */}
      <div className="w-full overflow-hidden lg:w-[40%] lg:pr-0">
        <div className="block lg:hidden">
          <ProductMediaCarousel
            images={frames}
            title={product.title}
            maxHeight="70vh"
            showControls={false}
          />
        </div>

        <div className="hidden flex-col gap-0 lg:flex">
          {frames.map((frame, idx) => (
            <div key={`${frame}-${idx}`} className="relative h-[70vh] w-full overflow-hidden bg-[#f2f2f2]">
              <Image
                src={frame}
                alt={`${product.title} frame ${idx + 1}`}
                fill
                sizes="(max-width: 1024px) 45vw, 40vw"
                className="object-contain"
                priority={idx === 0}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="mt-10 flex w-full items-start justify-center px-4 sm:px-6 lg:mt-0 lg:w-[60%] lg:items-center lg:px-10">
        <div className="w-full max-w-[620px] space-y-10 text-left">
          <div className="space-y-3">
            <h1 className="text-sm font-normal uppercase tracking-[0.18em] text-black">
              {product.title}
            </h1>
            <p className="text-sm font-normal text-black/70">{priceLabel}</p>
          </div>

          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.18em] text-black/70">Select a size</p>
            <div className="relative w-full border border-black/20 bg-[#f2f2f2] px-3 py-2 text-xs uppercase tracking-[0.15em] text-black">
              <select
                className="w-full bg-transparent text-xs uppercase tracking-[0.15em] text-black outline-none"
                value={selectedSize || ''}
                onChange={(e) => setSelectedSize(e.target.value || null)}
              >
                <option value="" disabled>
                  Select size
                </option>
                {SIZE_ORDER.map((size) => {
                  const available = product.sizes?.[size.key]
                  return (
                    <option key={size.key} value={size.key} disabled={!available}>
                      {`${size.label}${available ? '' : ' - OUT OF STOCK'}`}
                    </option>
                  )
                })}
              </select>
            </div>
          </div>

          <div className="space-y-3 text-sm leading-relaxed text-black/80">
            <p className="text-xs uppercase tracking-[0.18em] text-black">Product Details</p>
            <div className="space-y-1">
              {detailLines.length
                ? detailLines.map((line, idx) => (
                    <p key={`${line}-${idx}`} className="text-sm leading-relaxed text-black/80">
                      {line}
                    </p>
                  ))
                : <p>{product.description}</p>}
            </div>
          </div>

          <div className="flex flex-col gap-4 pt-2 pb-10">
            {(() => {
              const canBuy = selectedSize && product.sizes?.[selectedSize]
              const handleAdd = () => {
                if (!canBuy) return
                addItem({
                  slug: product.slug,
                  title: product.title,
                  price: product.price,
                  size: selectedSize?.toUpperCase(),
                  image: product.images?.front,
                })
              }
              return (
                <button
                  type="button"
                  disabled={!canBuy}
                  onClick={handleAdd}
                  className={[
                    'inline-flex w-full items-center justify-center border px-8 py-3 text-xs uppercase tracking-[0.2em]',
                    canBuy ? 'border-black bg-black text-white' : 'border-black/10 bg-black/10 text-black/50',
                  ].join(' ')}
                >
                  Add to CART
                </button>
              )
            })()}
            {nextSlug && (
              <a
                href={`/market/${nextSlug}`}
                className="mt-auto self-end text-xs uppercase tracking-[0.15em] text-black"
              >
                Next Item
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
