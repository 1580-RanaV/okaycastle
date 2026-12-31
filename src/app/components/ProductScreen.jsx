'use client'

import { useEffect, useMemo, useState } from 'react'
import Image from 'next/image'

import ProductMediaCarousel from './ProductMediaCarousel'
import { useCart } from './CartProvider'
import { track } from './track'
import { useStringFlag } from './useStringFlag'

const SIZE_ORDER = [
  { label: 'XS', key: 'xs' },
  { label: 'S', key: 's' },
  { label: 'M', key: 'm' },
  { label: 'L', key: 'l' },
  { label: 'XL', key: 'xl' },
]

export default function ProductScreen({ products, initialSlug }) {
  const { addItem } = useCart()
  const shippingMessage = useStringFlag('shipping-message', 'Ships in 10-14 days.')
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

  const primaryImage =
    product.images?.primary ||
    product.images?.front ||
    (Array.isArray(product.images?.gallery) ? product.images.gallery[0] : undefined)
  const frames = useMemo(() => {
    const gallery = Array.isArray(product.images?.gallery)
      ? product.images.gallery.filter(Boolean)
      : []
    if (gallery.length) return gallery
    const imgs = [
      primaryImage,
      product.images?.secondary,
      product.images?.hover,
      product.images?.back,
    ].filter(Boolean)
    const unique = Array.from(new Set(imgs))
    return unique.length ? unique : ['/logo.png']
  }, [product, primaryImage])

  const soldOut = SIZE_ORDER.every(({ key }) => !product.sizes?.[key])
  const [selectedSize, setSelectedSize] = useState(() => {
    const firstAvailable = SIZE_ORDER.find(({ key }) => product.sizes?.[key])
    return firstAvailable?.key || null
  })

  useEffect(() => {
    track('productView', product.slug)
  }, [product.slug])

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
    <div className="flex min-h-screen w-full flex-col bg-white pb-16 pt-0 text-black md:flex-row md:px-0 md:pt-0 md:pb-0">
      {/* Images: stacked on desktop, carousel on mobile */}
      <div className="w-full overflow-hidden md:w-[40%] md:pr-0">
        <div className="block md:hidden">
          <ProductMediaCarousel
            images={frames}
            title={product.title}
            maxHeight="70vh"
            showControls={false}
          />
        </div>

        <div className="hidden flex-col gap-0 md:flex">
          {frames.map((frame, idx) => (
            <div
              key={`${frame}-${idx}`}
              className="relative h-screen w-full overflow-hidden bg-[#f2f2f2]"
            >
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
      <div className="mt-10 flex w-full items-start justify-start px-4 sm:px-6 md:mt-0 md:w-[60%] md:items-stretch md:justify-center md:px-12 md:py-0">
        <div className="hidden w-full md:sticky md:top-0 md:flex md:h-screen md:max-h-screen md:items-center md:justify-center">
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

            <div className="space-y-3 text-sm leading-relaxed text-black/80">
              <p className="text-xs uppercase tracking-[0.18em] text-black">Shipping</p>
              <p className="text-sm leading-relaxed text-black/80">{shippingMessage}</p>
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
                    image: primaryImage,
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

        {/* Mobile/Tablet flow retains original stacking */}
        <div className="w-full max-w-none space-y-10 text-left md:hidden">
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

          <div className="space-y-3 text-sm leading-relaxed text-black/80">
            <p className="text-xs uppercase tracking-[0.18em] text-black">Shipping</p>
            <p className="text-sm leading-relaxed text-black/80">{shippingMessage}</p>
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
                  image: primaryImage,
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
