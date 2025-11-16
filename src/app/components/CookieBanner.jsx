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
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-4 pb-6 sm:px-8">
      <div
        className={`pointer-events-auto w-full max-w-4xl border border-black/10 bg-white p-6 sm:p-10 shadow-[0_30px_80px_rgba(0,0,0,0.15)] transition duration-500 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        <div className="flex flex-col gap-6 text-sm text-black sm:text-base">
          <div className="space-y-2 text-center sm:space-y-3">
            <p className="text-black uppercase">Cookie Notice</p>
            <h3 className="text-2xl font-notch">Okaycastle keeps things minimal.</h3>
            <p className="text-black">
              We only store what is needed to remember this choice and keep the castle running smoothly.
              Pick the path that feels right, the experience stays the same either way.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
            <button
              type="button"
              onClick={() => handleChoice('accepted')}
              className="h-12 min-w-[160px] border border-black bg-black text-white transition hover:bg-white hover:text-black"
            >
              Accept all
            </button>
            <button
              type="button"
              onClick={() => handleChoice('rejected')}
              className="h-12 min-w-[160px] border border-black bg-white text-black transition hover:bg-black hover:text-white"
            >
              Reject all
            </button>
          </div>
          <p className="text-center text-xs text-black/50">
            Review our{' '}
            <a href="/privacy" className="underline underline-offset-4 hover:text-black">
              privacy policy
            </a>{' '}
            and{' '}
            <a href="/terms" className="underline underline-offset-4 hover:text-black">
              terms
            </a>{' '}
            for more details.
          </p>
        </div>
      </div>
    </div>
  )
}

export default CookieBanner
