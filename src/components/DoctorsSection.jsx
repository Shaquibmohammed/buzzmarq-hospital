import { useState } from 'react'
import { BadgeCheck, CalendarDays } from 'lucide-react'
import { doctors } from '../data/hospitalData'

function Photo({ d }) {
  const [bad, setBad] = useState(false)
  return bad
    ? <div className="w-full h-64 grid place-items-center bg-brand-mint text-brand text-5xl font-extrabold">{d.last[0]}</div>
    : <img src={d.photo} alt={`Portrait of ${d.name}`} onError={() => setBad(true)} className="w-full h-64 object-cover object-top" />
}

export default function DoctorsSection({ onBook }) {
  return (
    <section id="doctors" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Meet your doctors</h2>
        <p className="mt-3 text-slate-600 max-w-2xl">The same three consultants treat you at every visit, so you never repeat your history to a new face.</p>
        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {doctors.map(d => (
            <article key={d.id} className="rounded-2xl border border-slate-200 bg-white overflow-hidden hover:shadow-xl transition-shadow flex flex-col">
              <Photo d={d} />
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-slate-900 flex items-center gap-1.5">{d.name}<BadgeCheck size={18} className="text-brand-sky" /></h3>
                <p className="text-brand font-semibold text-sm">{d.role}</p>
                <p className="mt-2 text-sm">{d.quals}</p>
                <p className="text-xs text-slate-500">Reg. No. {d.reg} · {d.exp} years experience</p>
                <ul className="mt-4 flex flex-wrap gap-2">{d.tags.map(t => <li key={t} className="text-xs bg-brand-mint text-brand-dark rounded-full px-3 py-1 font-medium">{t}</li>)}</ul>
                <p className="mt-4 text-sm flex gap-2"><CalendarDays size={16} className="mt-0.5 shrink-0 text-brand" /><span><b>{d.days}</b><br />{d.timings}</span></p>
                <button onClick={() => onBook(d.id)} className="mt-6 w-full rounded-full bg-brand hover:bg-brand-dark text-white font-semibold py-3 transition-colors">Book with Dr. {d.last}</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
