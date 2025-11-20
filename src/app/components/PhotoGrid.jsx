'use client'

import Image from 'next/image'

import LoadingWatcher from '@/app/components/LoadingWatcher'

export default function PhotoGrid() {
  return (
    <section className="flex min-h-screen w-full items-center justify-center overflow-hidden bg-white text-black">
      <LoadingWatcher sources={['/winter.png']} />
      <a
        href="/market"
        className="relative aspect-[2/3] w-4/5 max-w-xs sm:max-w-sm md:max-w-md"
      >
        <Image
          src="/winter.png"
          alt="Okaycastle studio lookbook"
          fill
          sizes="(max-width: 640px) 80vw, (max-width: 1024px) 60vw, 40vw"
          priority
          className="object-cover"
        />
      </a>
    </section>
  )
}
