'use client'

import { useState } from 'react'

const AccordionRow = ({ id, label, content, defaultOpen = false }) => {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className="border-b border-black/15">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between gap-6 py-5 text-left text-black transition-colors hover:text-black/70"
        aria-expanded={open}
        aria-controls={`${id}-panel`}
      >
        <span className="text-base font-normal tracking-wide">{label}</span>
        <span
          className={`text-xl font-light transition-transform duration-300 ${
            open ? 'rotate-45 text-black' : 'text-black/60'
          }`}
        >
          +
        </span>
      </button>

      <div
        id={`${id}-panel`}
        className="overflow-hidden text-sm leading-relaxed text-black transition-[max-height,opacity] duration-500 ease-out"
        style={{
          maxHeight: open ? 640 : 0,
          opacity: open ? 1 : 0,
          paddingBottom: open ? '1.5rem' : 0,
        }}
      >
        <div className="space-y-3 pr-10">{typeof content === 'string' ? <p>{content}</p> : content}</div>
      </div>
    </div>
  )
}

const ProductAccordions = ({ sections }) => {
  if (!sections?.length) return null

  return (
    <div className="border-t border-black/15">
      {sections.map((section, index) => (
        <AccordionRow
          key={section.id}
          {...section}
          defaultOpen={index === 0}
        />
      ))}
    </div>
  )
}

export default ProductAccordions
