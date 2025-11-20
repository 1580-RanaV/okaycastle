import Link from 'next/link'
import { notFound } from 'next/navigation'

import Navbar from '@/app/components/Navbar'
import ProductMediaCarousel from '@/app/components/ProductMediaCarousel'
import { getProductBySlug, getProductSlugs } from '@/data/products'

const formatPrice = (price, currency = 'INR') =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
  }).format(price)

const SIZE_ORDER = [
  { label: 'XS', key: 'xs' },
  { label: 'S', key: 's' },
  { label: 'M', key: 'm' },
  { label: 'L', key: 'l' },
  { label: 'XL', key: 'xl' },
]

export function generateStaticParams() {
  return getProductSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) {
    return {
      title: 'OKAYCASTLE MARKET',
    }
  }

  return {
    title: `${product.title} - Okaycastle Market`.toUpperCase(),
    description: product.description,
  }
}

export default async function ProductPage({ params }) {
  const { slug } = await params
  const product = getProductBySlug(slug)

  if (!product) {
    notFound()
  }

  const galleryImages = [product.images?.front, product.images?.back].filter(Boolean)
  const frames = galleryImages.length ? galleryImages : ['/winter.png']
  const soldOut = SIZE_ORDER.every(({ key }) => !product.sizes?.[key])

  return (
    <div className="bg-white text-black">
      <Navbar />

      <main className="mx-auto flex max-w-4xl flex-col items-center px-6 pb-28 pt-12 text-center text-black sm:px-10">
        <div className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-black/60">
          <Link
            href="/market"
            className="underline-offset-4 hover:underline"
          >
            Market
          </Link>
          <span>/</span>
          <span>{product.title}</span>
        </div>

        <ProductMediaCarousel
          images={frames}
          title={product.title}
        />

        <h1 className="mt-10 text-4xl font-light tracking-tight sm:text-5xl">{product.title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-black/80 sm:text-lg">
          {product.description}
        </p>
        <p className="mt-6 text-lg font-medium tracking-wide">{formatPrice(product.price)}</p>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {SIZE_ORDER.map((size) => {
            const available = product.sizes?.[size.key]
            const baseClasses =
              'relative flex min-w-[72px] items-center justify-center px-6 py-3 text-sm font-medium uppercase tracking-[0.2em]'
            const stateClasses = available ? 'bg-black/5 text-black' : 'bg-transparent text-black/35'
            return (
              <span
                key={size.key}
                className={`${baseClasses} ${stateClasses}`}
              >
                {size.label}
                {!available && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-1/2 h-px w-10 -translate-x-1/2 -translate-y-1/2 rotate-12 bg-black/35"
                  />
                )}
              </span>
            )
          })}
        </div>

        <button
          type="button"
          disabled={soldOut}
          className={[
            'group relative mt-10 inline-flex items-center justify-center px-10 py-3 text-sm font-medium uppercase tracking-[0.4em]',
            'border border-black transition-colors',
            soldOut
              ? 'cursor-not-allowed border-black/25 bg-transparent text-black/30'
              : 'text-black hover:bg-black hover:text-white',
          ].join(' ')}
        >
          <span className={`transition ${soldOut ? 'opacity-0' : 'group-hover:opacity-0'}`}>Buy Now</span>
          <span
            aria-hidden="true"
            className={`absolute text-lg transition ${
              soldOut ? 'opacity-100 text-black/30' : 'opacity-0 text-black group-hover:opacity-100 group-hover:text-white'
            }`}
          >
            ✕
          </span>
        </button>
      </main>
    </div>
  )
}
