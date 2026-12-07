import { useState } from 'react'
import * as Icons from 'lucide-react'
import { specialties, categories } from '../data/hospitalData'

export default function Specialties() {
  const [cat, setCat] = useState('All')
  const [openIdx, setOpenIdx] = useState(null)
  const list = specialties.filter(s => cat === 'All' || s.cat === cat)
  return (
    <section id="specialties" className="py-16 lg:py-24 bg-brand-slate">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Specialties and treatments</h2>
        <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Filter specialties">
          {categories.map(c => (
            <button key={c} role="tab" aria-selected={cat === c} onClick={() => { setCat(c); setOpenIdx(null) }}
              className={`rounded-full px-4 py-2 text-sm font-semibold border transition-colors ${cat === c ? 'bg-brand text-white border-brand' : 'bg-white border-slate-200 hover:border-brand'}`}>{c}</button>
          ))}
        </div>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          {list.map(s => {
            const Icon = Icons[s.icon] || Icons.Stethoscope
            const open = openIdx === s.title
            return (
              <div key={s.title} className="rounded-2xl bg-white border border-slate-200 p-6">
                <span className="grid place-items-center w-12 h-12 rounded-xl bg-brand-mint text-brand"><Icon size={24} /></span>
                <h3 className="mt-4 font-bold text-lg text-slate-900">{s.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{s.desc}</p>
                <button aria-expanded={open} onClick={() => setOpenIdx(open ? null : s.title)} className="mt-4 text-sm font-semibold text-brand-sky">{open ? 'Hide procedures' : 'View procedures'}</button>
                {open && <ul className="mt-3 space-y-1.5 text-sm list-disc pl-5">{s.procedures.map(p => <li key={p}>{p}</li>)}</ul>}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
