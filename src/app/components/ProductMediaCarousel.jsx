'use client'

import { useState } from 'react'
import Image from 'next/image'

const ArrowIcon = ({ direction = 'left' }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5"
  >
    {direction === 'left' ? (
      <path
        d="M12.5 4.5 7 10l5.5 5.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ) : (
      <path
        d="M7.5 4.5 13 10l-5.5 5.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    )}
  </svg>
)

export default function ProductMediaCarousel({ images = [], title, maxHeight = '70vh' }) {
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
        className="flex h-10 w-10 items-center justify-center text-black"
      >
        <ArrowIcon direction="left" />
      </button>

      <div
        className="relative aspect-[3/4] w-full max-w-3xl"
        style={{ maxHeight }}
      >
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
        className="flex h-10 w-10 items-center justify-center text-black"
      >
        <ArrowIcon direction="right" />
      </button>
    </div>
  )
}
