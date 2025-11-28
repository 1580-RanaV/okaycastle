import { notFound } from 'next/navigation'

import Navbar from '@/app/components/Navbar'
import Footer from '@/app/components/Footer'
import ProductScreen from '@/app/components/ProductScreen'
import { getProductBySlug, getProductSlugs, orderProducts } from '@/data/products'

const orderedProducts = orderProducts()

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

  return (
    <div className="bg-white text-black">
      <Navbar />
      <ProductScreen
        products={orderedProducts}
        initialSlug={product.slug}
      />
      <Footer />
    </div>
  )
}
