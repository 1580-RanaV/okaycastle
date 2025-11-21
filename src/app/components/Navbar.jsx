'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

const ArrowIcon = ({ open }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="h-4 w-4"
  >
    {open ? (
      <path
        d="M5 8l5 5 5-5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ) : (
      <path
        d="M8 6l5 4-5 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    )}
  </svg>
)

const linkClasses = () => 'pointer-events-auto text-xs uppercase tracking-[0.4em] text-black'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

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
          className="h-20 w-auto object-contain drop-shadow-[0_8px_12px_rgba(0,0,0,0.18)]"
          priority
        />
      </Link>

      {/* Desktop links */}
      <div className="pointer-events-auto absolute right-4 top-6 hidden items-center gap-6 md:flex">
        <Link href="/terms" className={linkClasses()}>
          Terms
        </Link>
        <Link href="/gallery" className={linkClasses()}>
          Gallery
        </Link>
        <Link href="/market" className={linkClasses()}>
          Market
        </Link>
      </div>

      {/* Mobile menu trigger */}
      <div className="pointer-events-auto absolute right-4 top-6 md:hidden">
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex items-center gap-2 text-xs uppercase tracking-[0.4em] text-black"
        >
          Menu
          <ArrowIcon open={menuOpen} />
        </button>
        <div
          className={`origin-top mt-2 flex flex-col items-end gap-2 transition-all duration-300 ease-out ${
            menuOpen ? 'opacity-100 translate-y-0' : 'pointer-events-none -translate-y-3 opacity-0'
          }`}
        >
          {[
            { href: '/terms', label: 'Terms' },
            { href: '/gallery', label: 'Gallery' },
            { href: '/market', label: 'Market' },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-2 py-1 text-xs uppercase tracking-[0.3em] text-black"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
