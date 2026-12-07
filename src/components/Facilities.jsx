import * as Icons from 'lucide-react'
import { facilities, insurers } from '../data/hospitalData'

export default function Facilities() {
  return (
    <section id="facilities" className="py-16 lg:py-24 bg-brand-slate">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Facilities under one roof</h2>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {facilities.map(([t, d, ic]) => { const I = Icons[ic] || Icons.Building2; return (
            <div key={t} className="flex gap-4 rounded-2xl bg-white border border-slate-200 p-5">
              <span className="grid place-items-center w-11 h-11 shrink-0 rounded-xl bg-brand text-white"><I size={22} /></span>
              <div><h3 className="font-bold text-slate-900">{t}</h3><p className="text-sm text-slate-600 mt-0.5">{d}</p></div>
            </div>) })}
        </div>
        <div className="mt-12 rounded-2xl bg-white border border-slate-200 p-6">
          <h3 className="font-bold text-slate-900">Cashless insurance and TPA partners</h3>
          <ul className="mt-4 flex flex-wrap gap-3">{insurers.map(i => <li key={i} className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">{i}</li>)}</ul>
          <p className="mt-4 text-sm text-slate-600">Ayushman Bharat and CGHS beneficiaries: ask reception to check your eligibility before admission.</p>
        </div>
      </div>
    </section>
  )
}
