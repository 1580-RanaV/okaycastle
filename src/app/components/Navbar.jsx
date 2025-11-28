'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

import { useCart } from './CartProvider'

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

const linkClasses = () => 'pointer-events-auto text-xs tracking-[0.35em] text-black uppercase'

const navLinks = [
  { href: '/terms', label: 'Terms' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/market', label: 'Market' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { totalCount, openCart } = useCart()

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-40">
      <div className="pointer-events-auto mx-auto w-full px-4 pt-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-black md:hidden"
            >
              Menu
              <ArrowIcon open={menuOpen} />
            </button>

            <div className="hidden items-center gap-6 md:flex justify-self-start">
              {navLinks.map((item) => (
                <Link key={item.href} href={item.href} className={linkClasses()}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="/"
            className="justify-self-center"
          >
            <Image
              src="/navbar-logo.png"
              alt="Okaycastle Studio"
              width={180}
              height={60}
              className="h-20 w-auto object-contain"
              priority
            />
          </Link>

          <div className="flex items-center justify-end text-xs uppercase tracking-[0.35em] text-black">
            <button
              type="button"
              onClick={openCart}
              className="pointer-events-auto"
            >
              Cart ( {totalCount} )
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        <div
          className={`origin-top mt-3 flex flex-col items-start gap-2 px-1 transition-all duration-300 ease-out md:hidden ${
            menuOpen ? 'opacity-100 translate-y-0' : 'pointer-events-none -translate-y-3 opacity-0'
          }`}
        >
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-1 py-1 text-xs uppercase tracking-[0.3em] text-black"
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
