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

      <div className="mx-auto flex min-h-screen w-full flex-col gap-8 px-4 pb-16 pt-32 sm:px-6 md:max-w-[1200px] md:px-10 lg:px-16">
        <LoadingWatcher sources={galleryImages} />

        <div className="columns-1 gap-0 sm:columns-2">
          {galleryImages.map((src, index) => (
            <div key={src} className="break-inside-avoid overflow-hidden">
              <Image
                src={src}
                alt="Okaycastle studio lookbook"
                width={1400}
                height={1900}
                priority={index === 0}
                className="w-full h-auto object-contain"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
    <Footer />
    </>
  )
}
