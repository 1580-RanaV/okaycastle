import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import Navbar from '@/app/components/Navbar'
import Footer from '@/app/components/Footer'
import ProductAccordions from '@/app/components/ProductAccordions'
import NotifyModalTrigger from '@/app/components/NotifyModalTrigger'
import LoadingWatcher from '@/app/components/LoadingWatcher'
import { getProductBySlug, getProductSlugs } from '@/data/products'

const RESERVATION_LINK = 'https://wa.me/15551234567' // replace with your studio line

const formatPrice = (price, currency = 'INR') =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
  }).format(price)

const getGalleryConfig = (count) => {
  if (count <= 1) {
    return { type: 'single', columns: 1, rows: 1 }
  }
  if (count === 2) {
    return { type: 'grid', columns: 2, rows: 1 }
  }
  if (count === 3) {
    return { type: 'grid', columns: 2, rows: 2, featureFirst: true }
  }
  return { type: 'grid', columns: 2, rows: Math.ceil(count / 2) }
}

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
    description: product.details,
  }
}

const SizeChartContent = ({ rows }) => {
  if (!rows?.length) return null

  return (
    <div className="space-y-2 text-sm text-black">
      {rows.map((row) => (
        <div
          key={row.size}
          className="grid grid-cols-[1.2fr_repeat(3,minmax(0,1fr))] items-baseline gap-2 text-black max-sm:grid-cols-1"
        >
          <span className="font-medium text-right">{row.size}</span>
          <span className="text-black/80">Chest {row.chest}</span>
          <span className="text-black/80">Length {row.length}</span>
          <span className="text-black/80">Sleeve {row.sleeve}</span>
        </div>
      ))}
    </div>
  )
}

export default async function ProductPage({ params }) {
  const { slug } = await params
  const product = getProductBySlug(slug)

  if (!product) {
    notFound()
  }
  const canReserve = product.onSale && product.reservationsOpen
  const purchaseStatusLabel = canReserve ? 'Reservations open via WhatsApp' : 'Out of stock'
  const galleryImages = product.photos?.length ? product.photos : [product.photo]
  const galleryConfig = getGalleryConfig(galleryImages.length)

  const accordionSections = [
    {
      id: 'information',
      label: 'Information & Care',
      content: product.informationCare,
    },
    product.sizeChart?.length
      ? {
          id: 'size-chart',
          label: 'Size Chart',
          content: <SizeChartContent rows={product.sizeChart} />,
        }
      : null,
    {
      id: 'shipping',
      label: 'Shipping',
      content: product.shipping,
    },
  ].filter(Boolean)

  return (
    <div className="bg-white text-black">
      <LoadingWatcher sources={galleryImages} />
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 pb-24 pt-12 text-black sm:px-8 lg:px-10">
        <div className="mb-10 flex items-center gap-3 text-sm text-black">
          <Link
            href="/market"
            className="underline-offset-4 hover:underline"
          >
            Market
          </Link>
          <span>/</span>
          <span>{product.title}</span>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8">
            <div className="relative aspect-[2/3] overflow-hidden rounded-sm bg-black/5">
              {galleryConfig.type === 'single' ? (
                <Image
                  src={galleryImages[0]}
                  alt={product.title}
                  fill
                  sizes="(max-width: 1024px) 90vw, 50vw"
                  className="object-cover"
                  priority
                />
              ) : (
                <div
                  className="absolute inset-0 grid h-full w-full gap-2 sm:gap-3"
                  style={{
                    gridTemplateColumns: `repeat(${galleryConfig.columns}, minmax(0, 1fr))`,
                    gridTemplateRows: `repeat(${galleryConfig.rows}, minmax(0, 1fr))`,
                  }}
                >
                  {galleryImages.map((photoSrc, index) => {
                    const spanFullWidth = galleryConfig.featureFirst && index === 0
                    const cellClasses = ['relative', 'overflow-hidden', 'rounded-sm', spanFullWidth ? 'col-span-2' : null]
                      .filter(Boolean)
                      .join(' ')

                    return (
                      <div
                        key={`${photoSrc}-${index}`}
                        className={cellClasses}
                      >
                        <Image
                          src={photoSrc}
                          alt={`${product.title} view ${index + 1}`}
                          fill
                          sizes="(max-width: 1024px) 90vw, 50vw"
                          className="object-cover"
                          priority={index === 0}
                        />
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-3 text-black">
              {/* <p className="text-xs uppercase tracking-[0.4em] text-black/50">
                Buying / {purchaseStatusLabel}
              </p> */}
              <p className="text-xs uppercase tracking-[0.3em] text-black/50">Reference: {product.id}</p>
              <h1 className="text-3xl font-notch tracking-tight text-black sm:text-4xl">{product.title}</h1>
              
              <p className="text-lg font-notch text-black">{formatPrice(product.price, product.currency)}</p>
            </div>

            <p className="text-base leading-relaxed text-black">{product.details}</p>

            {product.highlights?.length > 0 && (
              <ul className="space-y-1 text-black">
                {product.highlights.map((highlight, index) => (
                  <li
                    key={highlight}
                    className="flex items-baseline gap-4 text-black"
                  >
                    <span className="text-[11px] font-medium uppercase tracking-[0.4em] text-black/45">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-base leading-relaxed text-black">{highlight}</span>
                  </li>
                ))}
              </ul>
            )}

            {canReserve ? (
              <div>
                <a
                  href={RESERVATION_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="block border border-black px-6 py-3 text-center text-sm font-medium uppercase tracking-[0.35em] text-black transition-all duration-200 hover:bg-black hover:text-white rounded-none"
                >
                  Reserve via WhatsApp
                </a>
              </div>
            ) : (
              <NotifyModalTrigger productTitle={product.title} />
            )}

            <ProductAccordions sections={accordionSections} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
