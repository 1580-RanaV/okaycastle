'use client'

import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const Terms = () => {
  return (
    <>
      <Navbar />

      <main
        className="mx-auto max-w-[900px] px-6 py-12 text-black"
        aria-labelledby="terms-title"
      >
        <header className="mb-8">
          <h1
            id="terms-title"
            className="text-2xl font-normal text-black underline underline-offset-4 decoration-[1px]"
          >
            Okaycastle -- Studio Terms, Returns, and Policies
          </h1>
          <p className="mt-2 text-sm text-black">Last updated: 14 November 2025</p>
        </header>

        {/* INTRO */}
        <section className="space-y-4 leading-relaxed">
          <p>
            Okaycastle is a small, casual-luxury studio focused on limited tees, sweatshirts, and hoodies that are
            patterned, dyed, and finished by hand. By viewing the catalog, sending a reservation through WhatsApp, or
            completing payment, you agree to the terms below. They keep the pace human and protect the craft.
          </p>
        </section>

        {/* Reservation Model */}
        <section className="mt-10 space-y-4 leading-relaxed">
          <h2 className="text-xl font-normal text-black underline underline-offset-4 decoration-[1px]">
            Reservation Model (WhatsApp Only)
          </h2>
          <p>
            Releases happen through a WhatsApp thread so every order can be confirmed personally. Product pages and
            dispatches link to{' '}
            <a href="https://wa.me/message/OKAYCASTLE" className="underline underline-offset-4">
              the official studio chat
            </a>
            .
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <span className="font-normal">Inquiry vs. confirmation:</span> Sending a message reserves your spot in the
              review queue but does not guarantee a garment.
            </li>
            <li>
              <span className="font-normal">Acceptance:</span> An order is confirmed only after a written reply from the
              studio plus completed payment inside the stated window.
            </li>
            <li>
              <span className="font-normal">Purpose:</span> The WhatsApp flow keeps sizing, alterations, and anti-resell
              checks personal.
            </li>
          </ul>
        </section>

        {/* Eligibility */}
        <section className="mt-10 space-y-4 leading-relaxed">
          <h2 className="text-xl font-normal text-black underline underline-offset-4 decoration-[1px]">
            Eligibility, Limits, and Refusals
          </h2>
          <p>
            You must be 18+ and able to enter a legal agreement. Okaycastle may refuse or cancel a reservation for
            reasons that include limited stock, duplicate requests, suspicious behavior, or policy misuse. Orders placed
            with bots or scripts are void.
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>Quantity limits may apply per client, household, or shipping address.</li>
            <li>Repeat resellers or flip attempts are declined to protect the community.</li>
          </ul>
        </section>

        {/* Garment Variations */}
        <section className="mt-10 space-y-4 leading-relaxed">
          <h2 className="text-xl font-normal text-black underline underline-offset-4 decoration-[1px]">
            Garments, Materials, and Variations
          </h2>
          <p>
            Each piece is hand-finished. Subtle differences in tone, texture, or print placement are part of the studio
            signature and should be expected.
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>Colors may shift slightly between screens, dye lots, or finishes.</li>
            <li>Minor dimensional tolerances are natural in small-batch production.</li>
            <li>Any distressing or fading is intentional and documented in release notes.</li>
          </ul>
        </section>

        {/* Pricing */}
        <section className="mt-10 space-y-4 leading-relaxed">
          <h2 className="text-xl font-normal text-black underline underline-offset-4 decoration-[1px]">
            Pricing and Payment
          </h2>
          <ul className="list-disc space-y-2 pl-6">
            <li>Prices are listed in INR and may change prior to confirmation.</li>
            <li>Once an order is accepted and paid, the price is locked.</li>
            <li>Mistakes or misprints may be corrected. Affected unpaid orders can be declined; paid orders will be refunded.</li>
            <li>Accepted payment methods are shared inside the WhatsApp thread.</li>
          </ul>
        </section>

        {/* Shipping */}
        <section className="mt-10 space-y-4 leading-relaxed">
          <h2 className="text-xl font-normal text-black underline underline-offset-4 decoration-[1px]">
            Shipping and Delivery
          </h2>
          <ul className="list-disc space-y-2 pl-6">
            <li>Dispatch timelines are noted in the reservation confirmation.</li>
            <li>Tracking is provided once a parcel leaves the studio.</li>
            <li>
              <span className="font-normal">Delays:</span> Courier or customs delays are outside the studio's control,
              but updates will be relayed as they arrive.
            </li>
            <li>
              <span className="font-normal">Taxes and duties:</span> Import duties or local taxes are the buyer's
              responsibility.
            </li>
          </ul>
        </section>

        {/* Returns */}
        <section className="mt-10 space-y-4 leading-relaxed">
          <h2 className="text-xl font-normal text-black underline underline-offset-4 decoration-[1px]">
            Returns, Adjustments, and Repairs
          </h2>
          <p>
            All sales are final. Returns are accepted only at the studio's discretion within 24 hours of delivery for
            valid concerns such as material flaws or sizing miscommunications documented during the reservation.
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <span className="font-normal">Approval process:</span> Email{' '}
              <a href="mailto:studio@okaycastle.com" className="underline underline-offset-4">
                studio@okaycastle.com
              </a>{' '}
              or reply on WhatsApp with images so the issue can be reviewed.
            </li>
            <li>
              <span className="font-normal">Condition:</span> Garments must be unworn, unwashed, and returned in original
              packaging.
            </li>
            <li>
              <span className="font-normal">Shipping:</span> Approved returns travel at the buyer's risk and expense.
            </li>
            <li>
              <span className="font-normal">Repairs:</span> Complimentary repairs are offered for workmanship issues
              reported within 30 days. Alteration support is handled case by case.
            </li>
          </ul>
        </section>

        {/* Intellectual Property */}
        <section className="mt-10 space-y-4 leading-relaxed">
          <h2 className="text-xl font-normal text-black underline underline-offset-4 decoration-[1px]">
            Creative Assets and Usage
          </h2>
          <p>
            All designs, photography, copy, graphics, and creative assets belong to Okaycastle. Using them for commercial
            projects, dropshipping, or AI training without written consent is not allowed.
          </p>
        </section>

        {/* Communication */}
        <section className="mt-10 space-y-4 leading-relaxed">
          <h2 className="text-xl font-normal text-black underline underline-offset-4 decoration-[1px]">
            Communication Pace
          </h2>
          <p>
            The studio is one person. Replies typically land within 24 to 48 hours, with slight delays during release
            weekends. If a note was missed, feel free to nudge politely--the inbox is manual.
          </p>
        </section>

        {/* Support */}
        <section className="mt-10 space-y-4 leading-relaxed">
          <h2 className="text-xl font-normal text-black underline underline-offset-4 decoration-[1px]">
            Support the Studio
          </h2>
          <p>
            Okaycastle is fully independent--no investors and no paid ads. Every reservation directly funds the next
            batch of fabric, dye, and time. Thank you for respecting the slower pace and keeping the studio moving.
          </p>
        </section>
      </main>

      <Footer />
    </>
  )
}

export default Terms
