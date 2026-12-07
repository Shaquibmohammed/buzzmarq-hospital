import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { faqs } from '../data/hospitalData'

export default function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="py-16 lg:py-24 bg-brand-slate">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Common questions</h2>
        <div className="mt-8 space-y-3">
          {faqs.map(([q, a], i) => (
            <div key={q} className="rounded-2xl bg-white border border-slate-200">
              <h3><button aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? -1 : i)} className="w-full flex justify-between items-center gap-4 text-left p-5 font-semibold text-slate-900">{q}<ChevronDown size={20} className={`shrink-0 transition-transform ${open === i ? 'rotate-180' : ''}`} /></button></h3>
              {open === i && <p id={`faq-${i}`} className="px-5 pb-5 text-sm text-slate-600">{a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
