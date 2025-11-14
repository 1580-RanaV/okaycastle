'use client'

import Image from 'next/image'
import Link from 'next/link'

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

        {/* unified, left-aligned, no boxes */}
        <div className="flex flex-col gap-5">

          <h2 className="max-w-2xl">
            Casual comfort dressed in a quiet, minimal-luxury finish.
          </h2>

          <p className="max-w-xl">
            Okaycastle is a tiny garment studio that makes tees, crews, and hoodies in slow batches.
            Each drop is patterned, dyed, and packed at the table--no factories, no rush, just a
            personal cadence built for wardrobes that prefer longevity.
          </p>

          {/* actions as plain text links */}
          <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <Link
              href="/market"
              className="text-sm underline underline-offset-2"
            >
              View market
            </Link>

            {/* <a
              href="https://wa.me/message/OKAYCASTLE"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm underline underline-offset-2"
            >
              Reserve via WhatsApp
            </a> */}

            <a
              href="https://www.instagram.com/byokaycastle"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm underline underline-offset-2"
            >
              @okaycastlebrand
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
