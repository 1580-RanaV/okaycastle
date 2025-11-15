import Image from 'next/image'
import Link from 'next/link'

import Navbar from '@/app/components/Navbar'
import Footer from '@/app/components/Footer'
import { orderProducts, getReservationStatus } from '@/data/products'

// Update the sequence below whenever you want to feature products in a new order.
const MARKET_ORDER = [
  'obsidian-hoodie',
  'obsidian-marl-hoodie',
  'black-castlehorse-sweatshirt',
  'red-sweatshirt',
  'black-core-tshirt',
  'white-core-tshirt',
  'horse-at-castle-tshirt',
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

        <section className="grid grid-cols-2 gap-y-16 gap-x-6 sm:gap-x-10 xl:grid-cols-4">
          {products.map((product, index) => (
            <Link
              key={product.slug}
              href={`/market/${product.slug}`}
              className="group flex w-full flex-col items-center gap-4 text-center"
            >
              <div className="relative mx-auto aspect-[2/3] w-full max-w-[220px] overflow-hidden">
                <Image
                  src={product.photo}
                  alt={product.title}
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 25vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.02]"
                  priority={index === 0}
                />
              </div>
              <div className="flex flex-col items-center gap-2 text-center">
                <p className="text-sm text-black">{getReservationStatus(product)}</p>
                <p className="text-lg tracking-tight text-black">{product.title}</p>
                <p className="text-base text-black">{formatPrice(product.price, product.currency)}</p>
                {product.palette && (
                  <span
                    className="h-3 w-10 border border-black/20"
                    style={{ backgroundColor: product.palette.color }}
                    aria-hidden="true"
                  />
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
