'use client'

import { useEffect, useRef, useState } from 'react'

const formatNow = () =>
  new Intl.DateTimeFormat(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
    timeZoneName: 'short',
  }).format(new Date())

export default function Footer() {
  const [deviceTime, setDeviceTime] = useState('...')
  const [email, setEmail] = useState('')
  const [signupState, setSignupState] = useState('idle') // idle | loading | success
  const timerRef = useRef(null)
  const isValidEmail = (value) => /\S+@\S+\.\S+/.test(value.trim())

  useEffect(() => {
    setDeviceTime(formatNow())
    const id = setInterval(() => setDeviceTime(formatNow()), 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
    }
  }, [])

  const links = [
    { label: 'MARKET', href: '/market' },
    { label: 'GALLERY', href: '/gallery' },
    { label: 'TERMS', href: '/terms' },
    { label: 'INSTAGRAM', href: 'https://www.instagram.com/okcstl' },
  ]

  const buttonLabel =
    signupState === 'loading' ? 'Signing up...' : signupState === 'success' ? 'Signed up' : 'Sign up'

  const handleSignup = () => {
    if (signupState === 'loading') return
    if (!isValidEmail(email)) return
    setSignupState('loading')
    timerRef.current = setTimeout(() => {
      setSignupState('success')
      setEmail('')
      timerRef.current = setTimeout(() => setSignupState('idle'), 1400)
    }, 1200)
  }

  return (
    <footer className="bg-white text-black">
      <div className="" />

      <div className="w-full px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex w-full flex-col gap-10">
          <div className="flex flex-wrap items-center justify-between gap-4 text-[11px] font-medium tracking-[0.15em]">
            <div className="flex flex-wrap gap-6">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-black hover:opacity-70"
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <span className="text-[11px] tracking-[0.14em] text-black">INDIA | INR</span>
          </div>

          <div className="space-y-3 text-left sm:max-w-md">
            <p className="text-[11px] tracking-[0.12em] text-black">Join our list, we may send updates here first.</p>
            <input
              type="email"
              placeholder="Your email"
              className="w-full border-b border-black/20 bg-transparent pb-2 text-[11px] tracking-[0.12em] text-black outline-none placeholder:text-black/30"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button
              type="button"
              onClick={handleSignup}
              disabled={!isValidEmail(email) || signupState === 'loading'}
              className={[
                'w-full px-6 py-3 text-[11px] font-semibold tracking-[0.16em]',
                signupState === 'loading'
                  ? 'bg-black text-white opacity-70'
                  : signupState === 'success'
                    ? 'bg-black text-white'
                    : 'bg-black text-white',
              ].join(' ')}
            >
              {buttonLabel}
            </button>
            <p className="text-[10px] tracking-[0.08em] text-black/70">
              By sharing your email, you agree to our <span className='underline underline-offset-2'><a href='/terms'>terms</a></span>
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 text-black sm:flex-row sm:items-center sm:justify-between sm:gap-0">
            <span>OKAYCASTLE STUDIO. all rights reserved.</span>
            <span suppressHydrationWarning>{deviceTime}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
