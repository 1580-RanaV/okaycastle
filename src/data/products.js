const catalog = [
  {
    slug: 'castlebuilt',
    title: 'castle built tshirt',
    description: 'castle built heavyweight black tee featuring the castle horse.',
    price: 26990,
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
    title: 'okaycastle signature tshirt',
    description: 'heavyweight black tee with pocket print with the same on the back, a larger one.',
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
    slug: 'horse-logo-black-sweatshirt',
    title: 'core horse black sweatshirt',
    description: 'Everyday heavyweight full sleeve sweatshirt in black.',
    price: 15990,
    images: {
      front: '/products/core-sweatshirt-front.png',
      back: '/products/core-sweatshirt-back.png',
    },
    sizes: {
      xs: true,
      s: false,
      m: true,
      l: false,
      xl: false,
    },
  },
  {
    slug: 'horse-logo-grey-hoodie',
    title: 'core horse black sweatshirt',
    description: 'dailywear single jersey melange grey pure cotton hoodie.',
    price: 45990,
    images: {
      front: '/products/core-greyhoodie-front.png',
      back: '/products/core-greyhoodie-back.png',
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
    slug: 'red-hoodie',
    title: 'core horse red hoodie',
    description: 'winterwear heavyweight red hoodie with hood and drawstrings.',
    price: 65990,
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
