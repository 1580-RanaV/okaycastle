import Image from 'next/image'
import Link from 'next/link'

import Navbar from '@/app/components/Navbar'
import Footer from '@/app/components/Footer'
import { orderProducts, getReservationStatus } from '@/data/products'

// Update the sequence below whenever you want to feature products in a new order.
const MARKET_ORDER = [
  'obsidian-hoodie',
  'obsidian-marl-hoodie',
  'black-core-tshirt',
  'white-core-tshirt',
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

      <main className="mx-auto max-w-6xl px-4 pb-24 pt-16 sm:px-8 lg:px-10 lg:pt-24">
        <section className="mb-16 space-y-3 text-black sm:mb-20">
          <p className="text-sm text-black">Okaycastle Market</p>
          <h1 className="text-3xl font-normal tracking-tight text-black sm:text-4xl">
            Reservation layers. Zero-cart, fully human.
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-black">
            Every garment below is released in 32 units or fewer. Arrange private fitting calls, confirm sizing, and lock
            in a WhatsApp reservation. We do not offer instant checkout; every order is finished person-to-person.
          </p>
        </section>

        <section className="grid gap-y-16 gap-x-10 sm:grid-cols-2 xl:grid-cols-4">
          
          {products.map((product, index) => (
            <Link
              key={product.slug}
              href={`/market/${product.slug}`}
              className="group flex flex-col gap-4"
            >
              <div className="relative aspect-[2/3] overflow-hidden">
                <Image
                  src={product.photo}
                  alt={product.title}
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 25vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.02]"
                  priority={index === 0}
                />
              </div>

              <div className="space-y-3">
                <p className="text-sm text-black">{getReservationStatus(product)}</p>
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <p className="text-lg tracking-tight text-black">{product.title}</p>
                    <p className="text-xs uppercase tracking-[0.3em] text-black">#{product.id}</p>
                  </div>
                  <p className="text-base text-black">{formatPrice(product.price, product.currency)}</p>
                </div>
                {product.palette && (
                  <div className="flex items-center gap-2 text-xs text-black">
                    <span
                      className="h-3 w-8 border"
                      style={{ backgroundColor: product.palette.color }}
                      aria-hidden="true"
                    />
                    <span className="tracking-[0.3em] text-[0.65rem]">{product.palette.name}</span>
                  </div>
                )}
              </div>
            </Link>
          ))}
        </section>
      </main>

      <Footer />
    </div>
  )
}
