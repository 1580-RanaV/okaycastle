import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import Navbar from '@/app/components/Navbar'
import Footer from '@/app/components/Footer'
import ProductAccordions from '@/app/components/ProductAccordions'
import NotifyModalTrigger from '@/app/components/NotifyModalTrigger'
import LoadingWatcher from '@/app/components/LoadingWatcher'
import ProductGallery from '@/app/components/ProductGallery'
import { getProductBySlug, getProductSlugs, products } from '@/data/products'

const RESERVATION_LINK = 'https://wa.me/15551234567' // replace with your studio line

const formatPrice = (price, currency = 'INR') =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
  }).format(price)

const getSuggestedProducts = (currentSlug, count = 4) => {
  const pool = products.filter((product) => product.slug !== currentSlug)
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return pool.slice(0, Math.min(count, pool.length))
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
    <div className="w-full overflow-x-auto">
      <table className="w-full text-left text-xs text-black sm:min-w-[420px] sm:text-sm">
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.size}
              className="border-b border-black/10 last:border-b-0"
            >
              <td className="py-2 pr-3 font-medium uppercase text-black sm:pr-4">{row.size}</td>
              <td className="py-2 pr-3 text-black/80 sm:pr-4 sm:whitespace-nowrap">Chest {row.chest}</td>
              <td className="py-2 pr-3 text-black/80 sm:pr-4 sm:whitespace-nowrap">Length {row.length}</td>
              <td className="py-2 pr-3 text-black/80 sm:pr-4 sm:whitespace-nowrap">Sleeve {row.sleeve}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const SuggestedProducts = ({ items }) => {
  if (!items?.length) return null

  return (
    <section className="mt-16 pt-8">
      <div className="mb-6 flex items-center justify-between text-xs uppercase tracking-[0.35em] text-black">
        <p>More from Okaycastle</p>
        <Link
          href="/market"
          className="underline-offset-4"
        >
          View Market
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:gap-x-12 sm:gap-y-16 lg:grid-cols-4">
        {items.map((item) => (
          <Link
            key={item.slug}
            href={`/market/${item.slug}`}
            className="flex w-full flex-col gap-5"
          >
            <div className="relative aspect-[2/3] w-full overflow-hidden bg-neutral-50">
              <Image
                src={item.photo}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                className="object-cover"
              />
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-normal leading-snug tracking-tight text-black">{item.title}</p>
              {item.palette && (
                <span
                  className="inline-block h-4 w-4 border border-black/10"
                  style={{ backgroundColor: item.palette?.color ?? '#0b0b0c' }}
                  aria-label={`Color: ${item.palette?.name ?? 'Product color'}`}
                />
              )}
            </div>
          </Link>
        ))}
      </div>
    </section>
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
  const suggestedProducts = getSuggestedProducts(slug)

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
            <ProductGallery
              images={galleryImages}
              title={product.title}
            />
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

        <SuggestedProducts items={suggestedProducts} />
      </main>

      <Footer />
    </div>
  )
}
