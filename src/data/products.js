const catalog = [
  {
    slug: 'okcstl-core-black-sweatshirt',
    title: 'core logo black sweatshirt',
    description:
      'heavyweight, boxy loose drop shoulder fit, cotton-poly blend',
    price: 12490,
    images: {
      front: '/products/core-sweatshirt-front.png',
      back: '/products/core-sweatshirt-back.png',
    },
    sizes: {
      xs: false,
      s: false,
      m: false,
      l: false,
      xl: false,
    },
  },
  {
    slug: 'okcstl-core-logo-red-hoodie',
    title: 'core logo red hoodie',
    description:
      'heavyweight, regular fit, cotton-poly blend',
    price: 16490,
    images: {
      front: '/products/red-hoodie-front.png',
      back: '/products/red-hoodie-back.png',
    },
    sizes: {
      xs: false,
      s: false,
      m: false,
      l: false,
      xl: false,
    },
  },
  {
    slug: 'destrier-flamed-tshirt',
    title: 'destrier flamed tshirt',
    description:
      'heavyweight, boxy loose drop shoulder fit, cotton-poly blend',
    price: 6990,
    images: {
      front: '/products/burning-horse-front.png',
      back: '/products/burning-hose-back.png',
    },
    sizes: {
      xs: false,
      s: false,
      m: false,
      l: false,
      xl: false,
    },
  },
]

const defaultOrder = catalog.map((product) => product.slug)

export const products = catalog
export const productOrder = defaultOrder

export const getProductBySlug = (slug) =>
  catalog.find((product) => product.slug === slug)

export const orderProducts = (desiredOrder = defaultOrder) => {
  const orderSet = new Set()
  const ordered = []

  desiredOrder.forEach((slug) => {
    const match = getProductBySlug(slug)
    if (match) {
      ordered.push(match)
      orderSet.add(slug)
    }
  })

  catalog.forEach((product) => {
    if (!orderSet.has(product.slug)) {
      ordered.push(product)
    }
  })

  return ordered
}

export const getProductSlugs = () => catalog.map((product) => product.slug)
