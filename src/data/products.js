const catalog = [
  {
    slug: 'ember-stallion-tshirt',
    title: 'ember stallion t-shirt',
    description:
      'Heavyweight, boxy loose drop shoulder fit, cotton-poly blended fabric',
    price: 5490,
    images: {
      front: '/products/ember-stallion-front.png',
      back: '/products/ember-stallion-back.png',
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
    slug: 'run-of-freedom-tshirt',
    title: 'run of freedom t-shirt',
    description:
      'Heavyweight, boxy loose drop shoulder fit, cotton-poly blended fabric',
    price: 5490,
    images: {
      front: '/products/run-of-freedom-front.png',
      back: '/products/blank-black-back.png',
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
    slug: 'frost-bite-tshirt',
    title: 'frost bite t-shirt',
    description:
      'Heavyweight, boxy loose drop shoulder fit, cotton-poly blended fabric',
    price: 5490,
    images: {
      front: '/products/frost-bite-front.png',
      back: '/products/frost-bite-front.png',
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
