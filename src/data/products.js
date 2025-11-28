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
      xs: true,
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
    slug: 'castle-shorts',
    title: 'castle shorts',
    description:
      'black shorts with drawstrings, elastic waistline, 100% terry cotton',
    price: 1490,
    images: {
      front: '/products/castle-shorts.png',
      back: '/products/castle-shorts.png',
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

  {
    slug: 'quite-black-hoodie',
    title: 'quite black hoodie',
    description:
      'Heavyweight, regular hoodie fit, cotton-poly blended fabric, smooth fabric',
    price: 4490,
    images: {
      front: '/products/quite-black-hoodie-front.png',
      back: '/products/quite-black-hoodie-back.png',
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
    slug: 'quite-grey-hoodie',
    title: 'quite grey hoodie',
    description:
      'Heavyweight, regular hoodie fit, cotton-poly blended fabric, smooth fabric',
    price: 4490,
    images: {
      front: '/products/quite-grey-hoodie-front.png',
      back: '/products/quite-grey-hoodie-back.png',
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
    slug: 'quite-red-hoodie',
    title: 'quite red hoodie',
    description:
      'Heavyweight, regular hoodie fit, cotton-poly blended fabric, smooth fabric',
    price: 4490,
    images: {
      front: '/products/quite-red-hoodie-front.png',
      back: '/products/quite-red-hoodie-back.png',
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
    slug: 'quite-black-sweatshirt',
    title: 'quite black sweatshirt',
    description:
      'Heavyweight, regular hoodie fit, cotton-poly blended fabric, smooth fabric',
    price: 4490,
    images: {
      front: '/products/quite-black-sweatshirt-front.png',
      back: '/products/quite-black-sweatshirt-back.png',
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
    slug: 'quite-white-tshirt',
    title: 'quite white tshirt',
    description:
      'Heavyweight, boxy loose drop shoulder fit, cotton-poly blended fabric',
    price: 3490,
    images: {
      front: '/products/quite-white-tshirt.png',
      back: '/products/quite-white-tshirt-back.png',
    },
    sizes: {
      xs: false,
      s: false,
      m: true,
      l: true,
      xl: true,
    },
  },

  {
    slug: 'quite-black-tshirt',
    title: 'quite black tshirt',
    description:
      'Heavyweight, boxy loose drop shoulder fit, cotton-poly blended fabric',
    price: 3490,
    images: {
      front: '/products/quite-black-tshirt-front.png',
      back: '/products/quite-black-tshirt-back.png',
    },
    sizes: {
      xs: false,
      s: false,
      m: true,
      l: true,
      xl: true,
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
