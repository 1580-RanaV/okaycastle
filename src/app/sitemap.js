import { getProductSlugs } from '@/data/products'

const SITE_URL = 'https://okaycastlewebsite.netlify.app'

export default function sitemap() {
  const pages = ['', '/market', '/gallery', '/studio', '/terms']
  const products = getProductSlugs().map((slug) => `/market/${slug}`)

  return [...pages, ...products].map((path) => ({ url: `${SITE_URL}${path}` }))
}
