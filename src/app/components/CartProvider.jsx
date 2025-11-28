'use client'

import { createContext, useContext, useMemo, useState } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState([])
  const [isOpen, setIsOpen] = useState(false)

  const addItem = (item) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (p) => p.slug === item.slug && p.size === item.size
      )
      if (existingIndex > -1) {
        const updated = [...prev]
        const currentQty = updated[existingIndex].qty
        updated[existingIndex] = { ...updated[existingIndex], qty: Math.min(2, currentQty + 1) }
        return updated
      }
      return [...prev, { ...item, qty: 1 }]
    })
    setIsOpen(true)
  }

  const removeItem = (slug, size) => {
    setItems((prev) => prev.filter((p) => !(p.slug === slug && p.size === size)))
  }

  const updateQty = (slug, size, delta) => {
    setItems((prev) =>
      prev
        .map((p) => {
          if (p.slug === slug && p.size === size) {
            const newQty = Math.max(1, Math.min(2, p.qty + delta))
            return { ...p, qty: newQty }
          }
          return p
        })
        .filter((p) => p.qty > 0)
    )
  }

  const value = useMemo(() => {
    const totalCount = items.reduce((sum, item) => sum + item.qty, 0)
    const subtotal = items.reduce((sum, item) => sum + item.qty * (item.price || 0), 0)
    return {
      items,
      totalCount,
      subtotal,
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      addItem,
      removeItem,
      updateQty,
    }
  }, [items, isOpen])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider')
  }
  return ctx
}
