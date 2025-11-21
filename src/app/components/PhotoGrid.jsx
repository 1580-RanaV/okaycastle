'use client'

import Image from 'next/image'

import LoadingWatcher from '@/app/components/LoadingWatcher'

const chosenSrc = '/gallery-2.png'

export default function PhotoGrid() {
  return (
    <section className="flex min-h-screen w-full items-center justify-center bg-white text-black px-6 sm:px-10">
      <LoadingWatcher sources={[chosenSrc]} />
      <div className="flex w-full max-w-[360px] sm:max-w-[420px] md:max-w-[480px] lg:max-w-[360px] flex-col items-center justify-center gap-4">
        <a
          href="/market"
          className="relative block aspect-[2/3] w-full"
        >
          <Image
            src={chosenSrc}
            alt="Okaycastle studio lookbook"
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 60vw, 30vw"
            priority
            className="object-contain"
          />
        </a>
        <p className="text-xs uppercase text-black text-center">
          homegrown independent ready to wear apparel design house, for the love of consistency © okaycastle
        </p>
        <p className="text-xs uppercase text-black text-center">
         only at @okcstl
        </p>
      </div>
    </section>
  )
}
