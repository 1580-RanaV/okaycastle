'use client'

import Image from 'next/image'
import Navbar from '@/app/components/Navbar'
import Footer from '@/app/components/Footer'

import LoadingWatcher from '@/app/components/LoadingWatcher'

const galleryImages = [
  '/gallery-2.png',
  '/gallery-1.png',
  '/gallery-4.png',
  '/gallery-5.png',
]

export default function Gallery() {
  return (
    <>
    <Navbar/>
    <section
      className="h-full w-full overflow-y-auto bg-white text-black"
      aria-label="Hero"
      style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
    >
      <style jsx>{`
        section::-webkit-scrollbar { display: none; }
      `}</style>

      <div className="mx-auto flex min-h-screen max-w-[1200px] flex-col gap-20 px-6 pb-24 sm:px-10 md:px-16 lg:px-20">
        <LoadingWatcher sources={galleryImages} />
        {/* hero image */}
        {galleryImages.map((src, index) => (
          <div className="w-full" key={src}>
            <Image
              src={src}
              alt="Okaycastle studio lookbook"
              width={1400}
              height={1900}
              priority={index === 0}
              className="h-auto w-full object-cover"
            />
          </div>
        ))}

      </div>
    </section>
    <Footer />
    </>
  )
}
