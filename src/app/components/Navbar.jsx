'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const LEFT_NAV_ITEMS = [
  { href: '/studio', label: 'Castle' },
  { href: '/market', label: 'Market' },
]

const RIGHT_NAV_ITEMS = [
  { href: '/journal', label: 'Journal' },
  { href: '/terms', label: 'Terms' },
]

const MOBILE_NAV_ITEMS = [...LEFT_NAV_ITEMS, ...RIGHT_NAV_ITEMS]

export default function HeroText() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  const toggleMenu = () => setOpen((prev) => !prev)
  const closeMenu = () => setOpen(false)

  const isActive = (href) => {
    if (!pathname) return false
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  const renderLabel = (label, href) => (isActive(href) ? `( ${label} )` : label)
  const navClasses = (href, size = 'text-base') =>
    `${size} tracking-normal text-black transition-opacity hover:opacity-60 ${
      isActive(href) ? 'font-notch' : 'font-notch'
    }`

  return (
    <>
      {/* HEADER */}
      <header
        className={`fixed left-0 right-0 top-0 z-40 bg-white font-notch transition-[filter,opacity] duration-300 ${
          open ? 'blur-[2px] opacity-90' : ''
        }`}
      >
        <div className="mx-auto grid max-w-[1400px] grid-cols-3 items-center px-6 py-5 md:px-12 md:py-6">
          {/* LEFT: menu (mobile) + desktop nav */}
          <div className="flex items-center">
            {/* Mobile menu button */}
            <button
              type="button"
              onClick={toggleMenu}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="flex items-center gap-2 text-base tracking-normal text-black transition-opacity hover:opacity-60 md:hidden"
            >
              <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden="true">
                <line x1="0" y1="1" x2="12" y2="1" stroke="currentColor" strokeWidth="1" />
                <line x1="0" y1="6" x2="12" y2="6" stroke="currentColor" strokeWidth="1" />
                <line x1="0" y1="11" x2="12" y2="11" stroke="currentColor" strokeWidth="1" />
              </svg>
              Menu
            </button>

            {/* Desktop nav (left) */}
            <nav className="hidden items-center gap-10 md:flex">
              {LEFT_NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={navClasses(item.href)}
                >
                  {renderLabel(item.label, item.href)}
                </Link>
              ))}
            </nav>
          </div>

          {/* CENTER: logo */}
          <div className="flex justify-center">
            <Link href="/" className="inline-flex">
              <Image
                src="/logo.png"
                alt="Okaycastle Studio"
                width={360}
                height={140}
                priority
                className="h-[60px] w-auto object-contain sm:h-[72px] md:h-[84px]"
              />
            </Link>
          </div>

          {/* RIGHT: desktop nav */}
          <div className="flex items-center justify-end">
            <nav className="hidden items-center gap-10 md:flex">
              {RIGHT_NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={navClasses(item.href)}
                >
                  {renderLabel(item.label, item.href)}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* MOBILE MENU OVERLAY (sits ABOVE header so it blurs the logo as backdrop) */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-50 transition-all duration-500 ease-in-out ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="flex h-full w-full">
          {/* left sliding panel */}
          <div
            className={`flex h-full w-[70%] max-w-[420px] flex-col bg-white transition-transform duration-500 ease-in-out ${
              open ? 'translate-x-0' : '-translate-x-full'
            }`}
          >
            {/* nav items */}
            <nav className="flex-1 overflow-y-auto px-6 py-10">
              <div className="flex flex-col gap-8">
                <Link href="/" onClick={closeMenu} className="inline-flex w-32">
                  <Image
                    src="/logo.png"
                    alt="Okaycastle Studio"
                    width={240}
                    height={120}
                    className="h-auto w-full object-contain"
                    priority={false}
                  />
                </Link>
                <div className="space-y-6 text-left">
                  {MOBILE_NAV_ITEMS.map((item) => (
                    <div key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeMenu}
                        className={navClasses(item.href, 'block text-lg')}
                      >
                        {renderLabel(item.label, item.href)}
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </nav>
          </div>

          {/* right backdrop area (contains Close at top-right) */}
          <div className="relative flex-1">
            {/* Close button top-right */}
            <button
              type="button"
              onClick={closeMenu}
              className="absolute right-6 top-6 z-10 text-base tracking-normal text-black underline underline-offset-4 hover:opacity-70"
            >
              Close
            </button>

            {/* translucent backdrop click target */}
            <button
              aria-label="Close menu"
              onClick={closeMenu}
              className={`absolute inset-0 z-0 h-full w-full backdrop-blur-sm bg-black/20 transition-opacity duration-500 ${
                open ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </div>
        </div>
      </div>

      {/* spacer so content below header isn't hidden */}
      <div className="h-[100px] sm:h-28 md:h-[136px]" />
    </>
  )
}
