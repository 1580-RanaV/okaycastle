import Image from 'next/image'
import Link from 'next/link'

import Navbar from '@/app/components/Navbar'
import { orderProducts } from '@/data/products'

export const metadata = {
  title: "OKAYCASTLE MARKETPLACE | TOPS",
  description:
    "OKAYCASTLE is a small-batch studio crafting casual-luxury layers by hand, released via WhatsApp reservations.",
};

export default function MarketPage() {
  const products = orderProducts()

  return (
    <div className="bg-white text-black">
      <Navbar />

      <main className="mx-auto max-w-6xl px-6 pb-28 pt-16 sm:px-10 lg:px-12">
        <section className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <Link
              key={product.slug}
              href={`/market/${product.slug}`}
              className="group flex flex-col gap-4"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <Image
                  src={product.images.front}
                  alt={`${product.title} front`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:opacity-0"
                  priority={index < 3}
                />
                {product.images.back && (
                  <Image
                    src={product.images.back}
                    alt={`${product.title} back`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover opacity-0 transition duration-500 group-hover:opacity-100"
                  />
                )}
              </div>

              <div className="text-center">
                <p className="text-sm font-medium uppercase tracking-[0.4em]">{product.title}</p>
              </div>
            </Link>
          ))}
        </section>
      </main>

    </div>
  )
}
