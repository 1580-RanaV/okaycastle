'use client'

import Image from 'next/image'

import Footer from '@/app/components/Footer'
import LoadingWatcher from '@/app/components/LoadingWatcher'

export default function PhotoGrid() {
  return (
    <section
      className="h-full w-full overflow-y-auto bg-white text-black"
      aria-label="Hero"
      style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
    >
      <style jsx>{`
        section::-webkit-scrollbar { display: none; }
      `}</style>

      <div className="mx-auto flex min-h-screen max-w-[1200px] flex-col gap-20 px-6 pb-24 sm:px-10 md:px-16 lg:px-20">
        <LoadingWatcher sources={['/winter.png']} />
        {/* hero image */}
        <div className="w-full">
          <Image
            src="/winter.png"
            alt="Okaycastle studio lookbook"
            width={1400}
            height={1900}
            priority
            className="h-auto w-full object-cover"
          />
          {/* small gap text directly under image */}
          <span className="mt-2 block">
            Shop "Winters at the Castle"
          </span>
        </div>

        <Footer />
      </div>
    </section>
  )
}
