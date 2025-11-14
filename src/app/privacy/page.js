'use client'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const CookiePractices = [
  {
    title: 'Essential preference',
    detail:
      'We store a single local preference (`okaycastle-cookie-consent`) so we know whether you accepted or rejected optional cookies. It exists only to hide the banner after you choose.',
  },
  {
    title: 'Operational notes',
    detail:
      'Server logs may capture an IP address, browser type, and timestamp strictly for uptime and abuse prevention. Entries roll off automatically based on our host\'s retention schedule.',
  },
  {
    title: 'Future analytics',
    detail:
      'If privacy-first analytics ever join the stack, this page will be updated before they launch. No remarketing pixels, behavioral tracking, or ad cookies run today.',
  },
]

const PrivacyPage = () => {
  return (
    <>
      <Navbar />

      <main className="mx-auto max-w-[900px] px-6 py-12 text-black" aria-labelledby="privacy-title">
        <header className="mb-8 space-y-3">
          <p className="">Okaycastle Studio</p>
          <h1
            id="privacy-title"
            className="text-2xl font-normal text-black underline underline-offset-4 decoration-[1px]"
          >
            Privacy and Cookie Notes
          </h1>
          <p className="leading-relaxed text-black/80">
            Okaycastle is a one-person studio. Data stays minimal, human, and purposeful so the focus can stay on
            designing small-batch garments. The notes below explain how information is handled when you browse, RSVP via
            WhatsApp, or sign up for dispatches.
          </p>
        </header>

        <section className="space-y-4 leading-relaxed">
          <h2 className="text-xl font-normal text-black underline underline-offset-4 decoration-[1px]">
            What We Collect
          </h2>
          <p>
            Browsing the catalog does not require an account. Contact details only appear when you email the studio,
            start a WhatsApp thread, or reply to a dispatch. Those messages route to a private inbox and are used to
            coordinate reservations, sizing notes, or support.
          </p>
          <p>
            Okaycastle never sells lists, rents addresses, or trades customer information. Conversations are archived and
            deleted during seasonal housekeeping once an order is wrapped.
          </p>
        </section>

        <section className="mt-10 space-y-4 leading-relaxed">
          <h2 className="text-xl font-normal text-black underline underline-offset-4 decoration-[1px]">
            Cookies and Local Storage
          </h2>
          <p>
            The experience relies on a single local storage entry to remember your cookie preference. Additional cookies
            may arrive in the future if checkout tooling or analytics become necessary, but today the studio runs
            without third-party tracking.
          </p>
          <ul className="list-disc space-y-3 pl-6">
            {CookiePractices.map((item) => (
              <li key={item.title}>
                <span className="font-normal">{item.title}:</span> {item.detail}
              </li>
            ))}
          </ul>
          <p>
            You can reject optional cookies at any time. Doing so will not affect access to the catalog; the only change
            is that the banner may reappear to confirm your decision.
          </p>
        </section>

        <section className="mt-10 space-y-4 leading-relaxed">
          <h2 className="text-xl font-normal text-black underline underline-offset-4 decoration-[1px]">
            Your Rights
          </h2>
          <p>
            You can request a copy of any personal data on file, ask for corrections, or request deletion. Email{' '}
            <a href="mailto:studio@okaycastle.com" className="underline underline-offset-4">
              studio@okaycastle.com
            </a>{' '}
            with your request and you will receive a response within a reasonable timeframe.
          </p>
          <p>
            If the studio ever works with outside tools that process your information, they will be listed here with a
            short description of what they handle. Transparency stays baked in.
          </p>
        </section>

        <section className="mt-10 space-y-4 leading-relaxed">
          <h2 className="text-xl font-normal text-black underline underline-offset-4 decoration-[1px]">
            Updates and Contact
          </h2>
          <p>
            Policies evolve as the studio grows. When data usage shifts--for example, if a secure checkout or
            privacy-first analytics are added--the revision will be noted here in clear language.
          </p>
          <p>
            Questions about privacy, cookies, or data handling? Write to{' '}
            <a href="mailto:studio@okaycastle.com" className="underline underline-offset-4">
              studio@okaycastle.com
            </a>{' '}
            and the studio will walk you through the details.
          </p>
          <p className="pt-6 text-sm text-black/60">Last updated: {new Date().toLocaleDateString()}</p>
        </section>
      </main>

      <Footer />
    </>
  )
}

export default PrivacyPage
