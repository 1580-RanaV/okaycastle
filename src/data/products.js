const catalog = [
  {
    slug: 'castlebuilt',
    title: 'CASTLEBUILT',
    description: 'Studio crest heavyweight tee in washed black.',
    price: 18990,
    images: {
      front: '/products/castlebuilt-front.png',
      back: '/products/castlebuilt-back.png',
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
    slug: 'signature-black',
    title: 'SIGNATURE BLACK',
    description: 'Signature monogram long sleeve in jet black.',
    price: 22490,
    images: {
      front: '/products/signature-black-front.png',
      back: '/products/signature-black-back.png',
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
    slug: 'signature-red',
    title: 'SIGNATURE RED',
    description: 'Limited crimson run with tonal puff print.',
    price: 22490,
    images: {
      front: '/products/signature-red-front.png',
      back: '/products/signature-red-back.png',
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
    slug: 'ivory-basic',
    title: 'IVORY BASIC',
    description: 'Everyday ivory tee with micro OK castle lockup.',
    price: 15990,
    images: {
      front: '/products/ivory-basic-front.png',
      back: '/products/icory-basic-back.png',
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
    slug: 'okcstl-sports',
    title: 'OKCSTL SPORTS',
    description: 'Varsity inspired club jersey for the court.',
    price: 19990,
    images: {
      front: '/products/okcstlsports-front.png',
      back: '/products/okcstlsports-back.png',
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
