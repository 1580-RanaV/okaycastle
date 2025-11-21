'use client'

import { useEffect, useState } from 'react'

const STORAGE_KEY = 'okaycastle-cookie-consent'

const CookieBanner = () => {
  const [shouldRender, setShouldRender] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }

    const savedPreference = window.localStorage.getItem(STORAGE_KEY)
    if (savedPreference) {
      return
    }

    setShouldRender(true)
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  const handleChoice = (value) => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, value)
    }
    setIsVisible(false)
    setTimeout(() => {
      setShouldRender(false)
    }, 400)
  }

  if (!shouldRender) {
    return null
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-0">
      <div
        className={`pointer-events-auto w-full bg-white transition duration-500 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}
      >
        <div className="flex items-start justify-between border-b border-black/10 px-5 py-4">
          <span className="text-sm font-semibold text-black">Okaycastle</span>
          <button
            type="button"
            onClick={() => handleChoice('rejected')}
            aria-label="Close cookie banner"
            className="text-lg text-black"
          >
            ×
          </button>
        </div>
        <div className="space-y-4 px-5 py-6 text-[13px] leading-relaxed text-black">
          <p>
            We use a few cookies to remember your preferences and keep the studio site running smoothly. Accept to
            continue or decline to keep it minimal.
          </p>
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => handleChoice('accepted')}
              className="h-12 w-full border border-black bg-black text-sm font-medium text-white"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => handleChoice('rejected')}
              className="h-12 w-full border border-black bg-white text-sm font-medium text-black"
            >
              Decline
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CookieBanner
