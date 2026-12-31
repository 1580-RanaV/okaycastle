'use client'

import { Children } from 'react'

import { useNumberFlag } from './useNumberFlag'

export default function ProductLimit({ children }) {
  const limit = useNumberFlag('products-shown', 6)

  return Children.toArray(children).slice(0, limit)
}
