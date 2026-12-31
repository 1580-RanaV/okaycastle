import Image from 'next/image'
import Link from 'next/link'

import Navbar from '@/app/components/Navbar'
import Footer from '@/app/components/Footer'
import ProductLimit from '@/app/components/ProductLimit'
import { orderProducts } from '@/data/products'

const orderedProducts = orderProducts()

const formatPrice = (price) =>
  `RS. ${new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price)}`

export const metadata = {
  title: "OKAYCASTLE MARKETPLACE | TOPS",
  description:
    "OKAYCASTLE is a small-batch studio crafting casual-luxury layers by hand, released via WhatsApp reservations.",
};

export default function MarketPage() {
  return (
    <div className="bg-white text-black">
      <Navbar />

      <main className="px-4 pb-28 pt-32 sm:px-6 lg:px-8">
        <section className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-4">
          <ProductLimit>
          {orderedProducts.map((product, index) => (
            <Link key={product.slug} href={`/market/${product.slug}`} className="group h-full">
              {(() => {
                const primary =
                  product.images?.primary ||
                  product.images?.front ||
                  product.images?.gallery?.[0]
                const hoverImage =
                  product.images?.secondary ||
                  product.images?.hover ||
                  product.images?.back
                const showHover = hoverImage && hoverImage !== primary
                const primaryClasses = showHover
                  ? 'object-contain group-hover:opacity-0'
                  : 'object-contain'
                return (
              <div className="flex h-full flex-col gap-3 sm:gap-4">
                <div className="bg-[#f2f2f2] p-4 sm:p-5 md:p-6">
                  <div className="relative h-[34vh] w-full max-h-[260px] overflow-hidden sm:h-[40vh] sm:max-h-[320px] md:h-[48vh] md:max-h-[380px] lg:h-[55vh] lg:max-h-[520px]">
                    <Image
                      src={primary}
                      alt={`${product.title} front`}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className={primaryClasses}
                    priority={index < 4}
                  />
                  {showHover ? (
                      <Image
                      src={hoverImage}
                      alt={`${product.title} hover`}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      className="object-contain opacity-0 group-hover:opacity-100"
                    />
                    ) : null}
                </div>
                </div>

                <div className="flex flex-col gap-1 text-left text-xs uppercase tracking-[0.08em] text-gray-800 sm:flex-row sm:items-center sm:justify-between">
                  <p>{product.title}</p>
                  <p>{formatPrice(product.price)}</p>
                </div>
              </div>
                )
              })()}
            </Link>
          ))}
          </ProductLimit>
        </section>
      </main>
      <Footer />
    </div>
  )
}
