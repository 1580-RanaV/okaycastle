'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function ProductMediaCarousel({ images = [], title }) {
  const frames = images.length ? images : ['/winter.png']
  const [index, setIndex] = useState(0)

  const goTo = (direction) => {
    setIndex((prev) => {
      const next = (prev + direction + frames.length) % frames.length
      return next
    })
  }

  return (
    <div className="flex w-full items-center justify-center gap-4 sm:gap-6">
      <button
        type="button"
        onClick={() => goTo(-1)}
        aria-label="Show previous image"
        className="px-4 py-2 text-xs uppercase tracking-[0.4em] text-black"
      >
        Prev
      </button>

      <div className="relative aspect-[3/4] w-full max-w-3xl">
        <Image
          src={frames[index]}
          alt={`${title} frame ${index + 1}`}
          fill
          sizes="(max-width: 768px) 90vw, 60vw"
          className="object-contain"
          priority={index === 0}
        />
      </div>

      <button
        type="button"
        onClick={() => goTo(1)}
        aria-label="Show next image"
        className="px-4 py-2 text-xs uppercase tracking-[0.4em] text-black"
      >
        Next
      </button>
    </div>
  )
}
