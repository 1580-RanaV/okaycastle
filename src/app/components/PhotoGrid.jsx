'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'

import LoadingWatcher from '@/app/components/LoadingWatcher'

const galleryImages = ['/gallery-1.png', '/gallery-2.png', '/gallery-4.png']
const STORAGE_KEY = 'oc-gallery-index'

export default function PhotoGrid() {
  const [chosenSrc, setChosenSrc] = useState(galleryImages[0])

  useEffect(() => {
    if (typeof window === 'undefined') return
    const current = Number.parseInt(window.localStorage.getItem(STORAGE_KEY) || '0', 10)
    const safeIndex = Number.isFinite(current) ? current % galleryImages.length : 0
    setChosenSrc(galleryImages[safeIndex] || galleryImages[0])
    const nextIndex = (safeIndex + 1) % galleryImages.length
    window.localStorage.setItem(STORAGE_KEY, String(nextIndex))
  }, [])

  return (
    <section className="flex min-h-screen w-full justify-center overflow-hidden bg-white text-black pt-24 sm:pt-28">
      <LoadingWatcher sources={[chosenSrc]} />
      <div className="w-full px-6 sm:px-10">
        <a
          href="/market"
          className="relative mx-auto block aspect-[2/3] w-[72%] max-w-[540px]"
        >
          <Image
            src={chosenSrc}
            alt="Okaycastle studio lookbook"
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 65vw, 45vw"
            priority
            className="object-contain"
          />
        </a>
        <p className="text-xs uppercase text-black">
          homegrown independent ready to wear apparel design house only @okcstl
        </p>
        <p>
            okaycastle © 2025 & 2026
        </p>
      </div>
    </section>

  )
}
