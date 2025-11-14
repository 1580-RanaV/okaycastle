'use client'

import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const processSteps = [
  {
    title: 'Palette Sketching',
    detail:
      'Drafting graphics, washing swatches, and dialing in proportion until the piece feels relaxed but polished.',
  },
  {
    title: 'Cut & Sew Sessions',
    detail:
      'Small-batch sewing happens with a tight circle of partners while I stay on-site to guide fit tweaks and finishes.',
  },
  {
    title: 'Washdown Proofing',
    detail:
      'Each garment is washed, dried, and steamed in studio to watch shrinkage, texture, and ink tone before it earns a tag.',
  },
  {
    title: 'Wrap & Dispatch',
    detail:
      'Labels, folds, tissue, and tape are handled by hand. If you reserve a piece, the parcel you open was sealed here.',
  },
]

const BrandPage = () => {
  return (
    <>
      <Navbar />

      <main className="mx-auto max-w-[900px] px-6 py-12 text-black" aria-labelledby="brand-title">
        <header className="mb-8">
          <p className="text-sm uppercase tracking-wide">Okaycastle</p>
          <h1
            id="brand-title"
            className="mt-2 text-2xl font-normal text-black underline underline-offset-4 decoration-[1px]"
          >
            Brand Notes & Studio Ethos
          </h1>
        </header>

        <section className="space-y-4 leading-relaxed">
          <p>
            Okaycastle is a petite workshop orbiting casual luxury. No mega calendar, no hype theatrics--just thoughtful
            tees, crews, and hoodies shaped to feel easygoing and gallery clean. Every sketch, fabric pull, dye bath, and
            fold happens within arm&apos;s reach of the same table.
          </p>
          <p>
            The studio sits between street and quiet tailoring. Lines stay minimal, graphics are hand-touched, and fit
            requests are answered over WhatsApp instead of a help desk. Pieces are built to live in rotation, soften with
            time, and still feel intentional on the fiftieth wear.
          </p>
        </section>

        <section className="mt-10 space-y-4 leading-relaxed">
          <h2 className="text-xl font-normal text-black underline underline-offset-4 decoration-[1px]">
            Process, Start to Finish
          </h2>
          <p>
            Working at human scale keeps every decision tactile. I study how seams drape after multiple washes, how ink
            shifts under neutral light, and how a hood lays when you pull it up. Nothing heads into the closet until it
            sits naturally within the Okaycastle system.
          </p>
          <ul className="list-disc space-y-3 pl-6">
            {processSteps.map((step) => (
              <li key={step.title}>
                <span className="font-normal">{step.title}:</span> {step.detail}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10 space-y-4 leading-relaxed">
          <h2 className="text-xl font-normal text-black underline underline-offset-4 decoration-[1px]">
            Scale, Access, and Intent
          </h2>
          <p>
            Drops stay intentionally small--sometimes a color story across a few sizes, sometimes a single one-of-one.
            Scarcity is not a play; it is the rhythm of crafting by hand. Every reservation flows through a WhatsApp
            chat, so you are always speaking directly with the person stitching the story together.
          </p>
          <p>
            The aim is a modular uniform: clothes that can be layered for a studio visit, a night flight, or a downtown
            coffee without changing gears. Design, dye, wash, dry, pack, and dispatch--repeated until it feels effortless.
          </p>
        </section>

        <section className="mt-10 space-y-4 leading-relaxed">
          <h2 className="text-xl font-normal text-black underline underline-offset-4 decoration-[1px]">
            An Open Studio
          </h2>
          <p>
            Okaycastle is a studio in public. If subtle artwork, longevity, and honest craft resonate with you, you are
            already part of this circle. Thank you for giving space to slow production and letting these layers earn a
            place in your wardrobe.
          </p>
          <p className="pt-8 text-sm text-black/70">-- Creative lead, Okaycastle.</p>
        </section>
      </main>

      <Footer />
    </>
  )
}

export default BrandPage
