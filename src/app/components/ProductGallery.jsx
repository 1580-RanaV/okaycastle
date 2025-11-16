'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'

const SWIPE_THRESHOLD = 30

const ProductGallery = ({ images = [], title }) => {
  const slides = images.length ? images : []
  const [current, setCurrent] = useState(0)
  const touchStartX = useRef(null)

  if (!slides.length) return null

  const goTo = (direction) => {
    setCurrent((prev) => {
      const next = (prev + direction + slides.length) % slides.length
      return next
    })
  }

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX
  }

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return
    const deltaX = event.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(deltaX) > SWIPE_THRESHOLD) {
      goTo(deltaX > 0 ? -1 : 1)
    }
    touchStartX.current = null
  }

  const progress = ((current + 1) / slides.length) * 100

  return (
    <div className="relative">
      <div
        className="relative aspect-[2/3] overflow-hidden rounded-sm bg-black/5"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex h-full w-full transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {slides.map((photoSrc, index) => (
            <div
              key={`${photoSrc}-${index}`}
              className="relative h-full w-full flex-shrink-0 basis-full"
            >
              <Image
                src={photoSrc}
                alt={`${title} view ${index + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                priority={index === 0}
              />
            </div>
          ))}
        </div>

        {slides.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous image"
              onClick={() => goTo(-1)}
              className="absolute left-3 top-1/2 -translate-y-1/2 border border-black/30 bg-white px-3 py-2 text-lg text-black transition hover:bg-white"
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={() => goTo(1)}
              className="absolute right-3 top-1/2 -translate-y-1/2 border border-black/30 bg-white px-3 py-2 text-lg text-black transition hover:bg-white"
            >
              ›
            </button>
          </>
        )}
      </div>

      {slides.length > 1 && (
        <div className="mt-4 h-0.5 w-full bg-black/10">
          <div
            className="h-full bg-black transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
    </div>
  )
}

export default ProductGallery
