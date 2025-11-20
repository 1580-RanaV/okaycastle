'use client'

import Image from 'next/image'
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'

const LoadingOverlayContext = createContext({
  startBlocking: () => null,
  stopBlocking: () => {},
  preloadImages: () => {},
})

const loadImage = (src) =>
  new Promise((resolve) => {
    if (typeof window === 'undefined') {
      resolve()
      return
    }
    const img = new window.Image()
    img.onload = resolve
    img.onerror = resolve
    img.src = src
  })

export const LoadingOverlayProvider = ({ children }) => {
  const pathname = usePathname()
  const blockerIdsRef = useRef(new Set())
  const incrementingId = useRef(0)
  const [blockerCount, setBlockerCount] = useState(0)
  const [initialReady, setInitialReady] = useState(false)
  const [routeReady, setRouteReady] = useState(false)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (document.readyState === 'complete') {
      setInitialReady(true)
      return
    }
    const handleLoad = () => setInitialReady(true)
    window.addEventListener('load', handleLoad)
    return () => window.removeEventListener('load', handleLoad)
  }, [])

  useEffect(() => {
    setRouteReady(false)
    setVisible(true)
    const timer = setTimeout(() => setRouteReady(true), 400)
    return () => clearTimeout(timer)
  }, [pathname])

  useEffect(() => {
    const hasBlocks = blockerCount > 0
    const shouldHide = initialReady && routeReady && !hasBlocks
    if (shouldHide) {
      const timer = setTimeout(() => setVisible(false), 180)
      return () => clearTimeout(timer)
    }
    setVisible(true)
  }, [initialReady, routeReady, blockerCount])

  const startBlocking = useCallback(() => {
    incrementingId.current += 1
    const id = incrementingId.current
    blockerIdsRef.current.add(id)
    setBlockerCount(blockerIdsRef.current.size)
    return id
  }, [])

  const stopBlocking = useCallback((id) => {
    if (!id) return
    if (blockerIdsRef.current.has(id)) {
      blockerIdsRef.current.delete(id)
      setBlockerCount(blockerIdsRef.current.size)
    }
  }, [])

  const preloadImages = useCallback(
    (sources = []) => {
      if (!sources?.length) return

      const filtered = sources.filter(Boolean)
      if (!filtered.length) return

      const blockerId = startBlocking()
      Promise.all(filtered.map((src) => loadImage(src)))
        .catch(() => null)
        .finally(() => stopBlocking(blockerId))
    },
    [startBlocking, stopBlocking],
  )

  return (
    <LoadingOverlayContext.Provider value={{ startBlocking, stopBlocking, preloadImages }}>
      <div className={`min-h-screen transition-opacity duration-700 ${visible ? 'opacity-0' : 'opacity-100'}`}>
        {children}
      </div>

      <div
        className={`fixed inset-0 z-[200] flex flex-col items-center justify-center bg-white transition-opacity duration-500 ${
          visible ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <Image
          src="/navbar-logo.png"
          alt="Okaycastle loading mark"
          width={140}
          height={140}
          priority
          className="h-28 w-28 object-contain sm:h-32 sm:w-32"
        />
        <div className="mt-6 h-[2px] w-28 overflow-hidden bg-black/10">
          <span className="block h-full w-1/2 bg-black/70 animate-shimmer" />
        </div>
        {/* <p className="mt-4 text-[11px] tracking-[0.4em] text-black/50">OKAYCASTLE</p> */}
      </div>
    </LoadingOverlayContext.Provider>
  )
}

export const useLoadingOverlay = () => useContext(LoadingOverlayContext)
