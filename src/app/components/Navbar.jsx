'use client'

import Image from 'next/image'
import Link from 'next/link'

const linkClasses = () => 'pointer-events-auto text-xs uppercase tracking-[0.4em] text-black'

export default function Navbar() {
  return (
    <div className="pointer-events-none fixed inset-0 z-40">
      <Link
        href="/"
        className="pointer-events-auto absolute left-4 top-4 flex items-center"
      >
        <Image
          src="/navbar-logo.png"
          alt="Okaycastle Studio"
          width={156}
          height={148}
          className="h-40 w-auto object-contain drop-shadow-[0_8px_12px_rgba(0,0,0,0.18)]"
          priority
        />
      </Link>

      <Link
        href="/market"
        className={`absolute right-4 top-6 ${linkClasses()}`}
      >
        Market
      </Link>

      <Link
        href="/terms"
        className={`absolute left-4 bottom-6 ${linkClasses()}`}
      >
        Terms
      </Link>

      <Link
        href="/gallery"
        className={`absolute right-4 bottom-6 ${linkClasses()}`}
      >
        Gallery
      </Link>
    </div>
  )
}
