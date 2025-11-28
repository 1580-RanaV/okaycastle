'use client'

import { useRef, useState } from 'react'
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

export default function ProductMediaCarousel({ images = [], title, maxHeight = '70vh', showControls = true }) {
  const frames = images.length ? images : ['/logo.png']
  const [index, setIndex] = useState(0)
  const [dragOffset, setDragOffset] = useState(0)
  const isDragging = useRef(false)
  const startXRef = useRef(null)

  const goTo = (direction) => {
    setIndex((prev) => {
      const next = (prev + direction + frames.length) % frames.length
      return next
    })
    setDragOffset(0)
    isDragging.current = false
  }

  const handleTouchStart = (event) => {
    startXRef.current = event.touches[0]?.clientX ?? 0
    isDragging.current = true
    setDragOffset(0)
  }

  const handleTouchMove = (event) => {
    if (!isDragging.current) return
    const currentX = event.touches[0]?.clientX ?? 0
    setDragOffset(currentX - (startXRef.current || 0))
  }

  const handleTouchEnd = (event) => {
    if (!isDragging.current) return
    const endX = event.changedTouches[0]?.clientX ?? (startXRef.current || 0)
    const delta = endX - (startXRef.current || 0)
    if (Math.abs(delta) > 40) {
      goTo(delta < 0 ? 1 : -1)
    } else {
      setDragOffset(0)
    }
    isDragging.current = false
  }

  return (
    <div className="flex w-full flex-col items-stretch justify-center gap-0 sm:flex-row sm:items-center sm:gap-6">
      <div
        className="relative aspect-[3/4] w-screen max-w-none overflow-hidden sm:w-full sm:max-w-3xl"
        style={{ maxHeight }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {showControls && (
          <>
            <div
              className="absolute inset-y-0 left-0 z-10 hidden w-1/4 cursor-pointer sm:block"
              onClick={() => goTo(-1)}
              aria-hidden="true"
            />
            <div
              className="absolute inset-y-0 right-0 z-10 hidden w-1/4 cursor-pointer sm:block"
              onClick={() => goTo(1)}
              aria-hidden="true"
            />
          </>
        )}

        <div
          className="flex h-full w-full"
          style={{
            transform: `translateX(calc(-${index * 100}% + ${dragOffset}px))`,
            transition: isDragging.current ? 'none' : 'transform 0.35s ease',
          }}
        >
          {frames.map((frame, idx) => (
            <div
              key={`${frame}-${idx}`}
              className="relative h-full w-full shrink-0 bg-[#f2f2f2]"
            >
              <Image
                src={frame}
                alt={`${title} frame ${idx + 1}`}
                fill
                sizes="(max-width: 768px) 90vw, 60vw"
                className="object-contain"
                priority={idx === 0}
              />
            </div>
          ))}
        </div>

        {showControls && (
          <>
            <div className="pointer-events-none absolute left-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center text-black sm:flex">
              <ArrowIcon direction="left" />
            </div>
            <div className="pointer-events-none absolute right-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center sm:flex">
              <ArrowIcon direction="right" />
            </div>
          </>
        )}
      </div>
      {showControls && (
        <div className="mt-5 flex justify-center gap-2 sm:hidden">
          {frames.map((_, dotIdx) => (
            <button
              key={`indicator-${dotIdx}`}
              type="button"
              className={`h-2 w-2 rounded-full border border-black/70 ${dotIdx === index ? 'bg-black' : 'bg-white/70'}`}
              onClick={() => setIndex(dotIdx)}
              aria-label={`Show image ${dotIdx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
