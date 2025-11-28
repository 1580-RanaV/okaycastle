'use client'

import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const Terms = () => {
  return (
    <>
      <Navbar />

      <main
        className="mx-auto max-w-[900px] px-6 text-black pt-32 pb-64"
        aria-labelledby="terms-title"
      >
        <header className="">
          <h1
            id="terms-title"
            className="text-2xl font-notch text-black"
          >
            Okaycastle Studio Terms
          </h1>
          <p className="mt-2 text-sm text-black">
            Independent ready-to-wear, limited runs. Updated 14 November 2025.
          </p>
        </header>

        <section className="space-y-6 leading-relaxed text-sm">
          <p>
            Okaycastle is a one-person studio releasing small batches of ready-to-wear. Each drop is cut, finished, and
            packed by hand so the process stays human. By viewing the catalog, starting a WhatsApp thread, or sending
            payment, you agree to keep things simple and fair under these notes.
          </p>

          <p>
            Reservations only: every release is confirmed inside a direct WhatsApp chat. A message saves your place to
            talk sizing and fit; nothing is final until the studio replies and payment is completed within the shared
            window. If stock is thin or behavior looks automated or aimed at resale, the request can be declined.
          </p>

          <p>
            Materials and variation: garments are hand-finished, so small shifts in tone, texture, or print placement are
            part of the signature. Colors can look different across screens and dye lots; measurements live within normal
            small-batch tolerances.
          </p>

          <p>
            Pricing and payment: prices are listed in INR and confirmed in the chat before you pay. If a listing error
            appears, the studio can correct or decline unpaid orders; paid mistakes are refunded. Payment methods are
            shared privately during the thread.
          </p>

          <p>
            Shipping: timelines and tracking are shared once a parcel leaves the studio. Courier delays or customs holds
            are outside control; taxes and duties, if any, sit with the buyer. Updates are relayed as quickly as they
            arrive.
          </p>

          <p>
            Final sale: returns are not standard. If there is a material flaw or a sizing miss documented during the
            chat, write back within 24 hours of delivery with photos. Approved fixes may be handled through repair or a
            return at the buyer's expense. Items must be unworn, unwashed, and in original packaging.
          </p>

          <p>
            Creative rights: all designs, photos, copy, and artwork belong to Okaycastle. Using them for commercial work,
            resell marketing, or AI training without written consent is not allowed.
          </p>

          <p>
            Communication pace: replies usually land within 24-48 hours, sometimes slower around a drop. Nudge politely
            if something was missed—the inbox is manual, the studio is small, and every note is read by a person.
          </p>

          <p>
            Thank you for supporting an independent studio. Every reservation funds the next batch of fabric, dye, and
            shipping runs, keeping the castle alive without ads or investors.
          </p>
        </section>
      </main>
      <Footer />
    </>
  )
}

export default Terms
