'use client'

import { useState } from 'react'
import Link from 'next/link'

const FOOTER_LINKS = [
  { href: '/studio', label: 'About the castle' },
  { href: '/market', label: 'Marketplace' },
  { href: '/journal', label: 'Journal' },
  { href: '/terms', label: 'Terms of everything' },
]

const Footer = () => {
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubscribe = (event) => {
    event.preventDefault()

    if (!email.trim()) return

    setIsSubmitted(true)
    setEmail('')

    // Optional: fade out success after a few seconds
    setTimeout(() => setIsSubmitted(false), 3500)
  }

  return (
    <footer className="text-black">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-10 lg:px-16 xl:px-20">
        {/* Top Border + Padding */}
        <div className="border-t border-black/10 pt-10 sm:pt-12 md:pt-14 lg:pt-16 pb-10 sm:pb-12 md:pb-16">
          {/* Main Grid */}
          <div className="grid gap-10 sm:gap-12 md:gap-14 lg:gap-16 md:grid-cols-[1.2fr_1.1fr] lg:grid-cols-[1.4fr_1.2fr_0.9fr] items-start">
            {/* About Section */}
            <section className="space-y-4 sm:space-y-5 text-sm sm:text-base">
              <p className="text-black">
                OKAYCASTLE
              </p>
              <h2 className="text-lg sm:text-xl md:text-2xl font-normal tracking-tight">
                A casual uniform with a quiet, luxe finish.
              </h2>
              <p className="mt-2 text-xs sm:text-sm md:text-base leading-relaxed text-black">
                Okaycastle is a micro studio in love with essentials. Limited tees, sweatshirts, and hoodies
                are cut, dyed, and finished in-house, pairing an easygoing fit with gallery-level detailing.
              </p>
              <p className="text-xs sm:text-sm md:text-base leading-relaxed text-black">
                Drops stay small so every seam gets a human touch. The aim is a personal uniform that reads
                minimal but still feels collected.
              </p>
            </section>

            {/* Subscribe Section */}
            <section className="md:px-4 lg:px-6">
              <div className="space-y-4 sm:space-y-5">
                <p className="text-black">
                  CASTLE MISSIVES
                </p>
                <h3 className="text-lg sm:text-xl md:text-2xl font-normal tracking-tight">
                  Receive atelier notes and reserve windows.
                </h3>
                <p className="text-xs sm:text-sm md:text-base text-black leading-relaxed">
                  Quiet, occasional letters about palette tests, capsule previews, and open slots for WhatsApp reservations.
                </p>

                <form
                  onSubmit={handleSubscribe}
                  className="mt-4 sm:mt-6 border-b border-black/25 flex items-center gap-3 pb-2 sm:pb-3"
                >
                  <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 bg-transparent text-sm sm:text-base text-black placeholder-black/40 focus:outline-none"
                    required
                  />
                  <button
                    type="submit"
                    className="text-2xl sm:text-3xl leading-none translate-y-[1px] transition-transform duration-200 hover:translate-x-1"
                    aria-label="Submit email"
                  >
                    &rarr;
                  </button>
                </form>

                <p className="text-[11px] sm:text-xs md:text-sm text-black leading-relaxed max-w-md">
                  By entering your email you agree to hear from Okaycastle. Review our{' '}
                  <Link href="/terms" className="underline underline-offset-[3px] hover:opacity-70">
                    Terms
                  </Link>{' '}
                  and{' '}
                  <Link href="/privacy" className="underline underline-offset-[3px] hover:opacity-70">
                    Privacy Policies
                  </Link>
                  .
                </p>

                <p
                  className={`text-xs sm:text-sm text-emerald-700/90 transition-all duration-500 ${
                    isSubmitted
                      ? 'translate-y-0 opacity-100'
                      : 'pointer-events-none -translate-y-2 opacity-0'
                  }`}
                >
                  Thank you for subscribing. We will write back before the next studio drop goes live.
                </p>
              </div>
            </section>

            {/* Links Section */}
            <nav
              className="mt-2 md:mt-0"
              aria-label="Footer links"
            >
              <p className="text-black mb-4 sm:mb-5">
                MAP
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-2 gap-y-3 sm:gap-y-4 gap-x-6 text-sm sm:text-base">
                {FOOTER_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-black/80 hover:text-black transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </nav>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-black/10 py-6 sm:py-7 md:py-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-[11px] sm:text-xs md:text-sm text-black/55">
          <p className="tracking-wide text-center sm:text-left">
            Okaycastle Studio &copy; {new Date().getFullYear()}
          </p>
          <div className="flex items-center justify-center sm:justify-end gap-3 sm:gap-4">
            <Link
              href="/privacy"
              className="hover:text-black transition-colors"
            >
              Privacy Policies
            </Link>
            <span className="hidden sm:inline-block">&middot;</span>
            <Link
              href="/terms"
              className="hover:text-black transition-colors"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
