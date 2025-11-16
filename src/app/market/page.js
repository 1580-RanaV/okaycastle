import Image from 'next/image'
import Link from 'next/link'

import Navbar from '@/app/components/Navbar'
import Footer from '@/app/components/Footer'
import { orderProducts, getReservationStatus } from '@/data/products'

export const metadata = {
  title: "OKAYCASTLE MARKETPLACE | TOPS",
  description:
    "OKAYCASTLE is a small-batch studio crafting casual-luxury layers by hand, released via WhatsApp reservations.",
};

// Product order listing
const MARKET_ORDER = [
  'obsidian-hoodie',
  'obsidian-marl-hoodie',
  'black-castlehorse-sweatshirt',
  'red-sweatshirt',
  'oc-zipup-hoodie',
  'destrier-zipup-hoodie',
  'black-core-tshirt',
  'white-core-tshirt',
  'horse-at-castle-tshirt',
  'oc-resorts-tshirt',
  'red-regular-tshirt',
]

const formatPrice = (price, currency = 'INR') =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
  }).format(price)

export default function MarketPage() {
  const products = orderProducts(MARKET_ORDER)

  return (
    <div className="bg-white text-black">
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 pb-32 pt-12 sm:px-12 lg:px-16 lg:pt-20">
        {/* HERO SECTION */}
        {/* <section className="mb-20 space-y-8">
          <div className="space-y-4">
            <p className="text-xs tracking-[0.25em] text-black font-light">
              Okaycastle Market
            </p>
            <h1 className="max-w-4xl text-4xl font-light tracking-tight text-black sm:text-5xl lg:text-6xl leading-[1.1]">
              Reservation layers. Zero-cart, fully human.
            </h1>
          </div>
          <p className="max-w-2xl text-base leading-relaxed text-black font-light sm:text-lg">
            Every garment below is released in 32 units or fewer. Arrange private fitting calls, confirm sizing, and lock
            in a WhatsApp reservation. We do not offer instant checkout; every order is finished person-to-person.
          </p>
        </section> */}

        {/* PRODUCT GRID */}
        <section className="grid grid-cols-2 gap-x-8 gap-y-20 sm:gap-x-12 sm:gap-y-24 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product, index) => (
            <Link
              key={product.slug}
              href={`/market/${product.slug}`}
              className="flex w-full flex-col gap-5"
            >
              {/* PRODUCT IMAGE */}
              <div className="relative aspect-[2/3] w-full overflow-hidden bg-neutral-50">
                <Image
                  src={product.photo}
                  alt={product.title}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover"
                  priority={index < 4}
                />
              </div>

              {/* PRODUCT INFO BLOCK */}
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 space-y-1.5">
                    <h2 className="text-sm font-normal tracking-tight text-black leading-snug">
                      {product.title}
                    </h2>
                    {/* <p className="text-sm font-light text-black">
                      {formatPrice(product.price, product.currency)}
                    </p> */}
                  </div>

                  {product.palette && (
                    <div className="pt-0.5">
                      <span
                        className="block h-4 w-4 border border-black/10"
                        style={{ backgroundColor: product.palette.color }}
                        aria-label={`Color: ${product.palette.name || 'Product color'}`}
                      />
                    </div>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </section>
      </main>

      <Footer />
    </div>
  )
}
