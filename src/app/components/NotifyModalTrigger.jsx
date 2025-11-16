'use client'

import { useState, useEffect, useRef } from 'react'

const NotifyModalTrigger = ({ productTitle }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const timeoutRef = useRef(null)

  const openModal = () => {
    setIsOpen(true)
    setIsSubmitted(false)
  }

  const closeModal = () => {
    setIsOpen(false)
    setIsSubmitted(false)
    setEmail('')
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }

  useEffect(() => {
    if (!isOpen) return

    const handleKey = (event) => {
      if (event.key === 'Escape') {
        closeModal()
      }
    }

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)

    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = originalOverflow
    }
  }, [isOpen])

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!email.trim()) return

    setIsSubmitted(true)
    setEmail('')

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    timeoutRef.current = setTimeout(() => {
      setIsSubmitted(false)
      setIsOpen(false)
      timeoutRef.current = null
    }, 2800)
  }

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        className="w-full border border-black px-6 py-3 text-center text-sm font-medium uppercase tracking-[0.35em] text-black transition-all duration-200 hover:bg-black hover:text-white rounded-none"
      >
        Get notified
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8">
          <div
            className="absolute inset-0 bg-white/75 backdrop-blur-lg"
            onClick={closeModal}
          />
          <div
            className="relative z-10 w-full max-w-md bg-white px-8 py-8 shadow-[0_25px_60px_rgba(0,0,0,0.08)] text-black"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              className="absolute right-6 top-6 text-xl leading-none text-black/80 transition-opacity hover:opacity-60"
              aria-label="Close pop-up"
            >
              &times;
            </button>

            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.3em] text-black/50">Notify me</p>
              <h2 className="text-2xl font-notch tracking-tight text-black">Okaycastle waitlist</h2>
              <p className="text-sm leading-relaxed text-black/80">
                Share an email and we will write before {productTitle} returns to the market.
              </p>

              <form
                onSubmit={handleSubmit}
                className="mt-2 flex items-end gap-4 border-b border-black/20 pb-3"
              >
                <div className="flex-1">
                  <label
                    htmlFor="notify-email"
                    className="text-[11px] uppercase tracking-[0.35em] text-black/50"
                  >
                    Email
                  </label>
                  <input
                    id="notify-email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="name@castle.com"
                    className="mt-2 w-full bg-transparent text-base text-black placeholder-black/40 focus:outline-none"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="text-3xl leading-none transition-transform duration-200 hover:translate-x-1"
                  aria-label="Submit email"
                >
                  &rarr;
                </button>
              </form>

              <p
                className={`text-sm font-medium text-emerald-700/90 transition-all duration-500 ${
                  isSubmitted ? 'opacity-100' : '-translate-y-1 opacity-0'
                }`}
              >
                We will inform you before the castle doors open.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default NotifyModalTrigger
