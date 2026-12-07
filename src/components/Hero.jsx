import { ShieldCheck, Siren, Activity } from 'lucide-react'
import { hospital, trustBadges } from '../data/hospitalData'

export default function Hero({ onBook }) {
  return (
    <section id="home" className="bg-brand-slate">
      <div className="max-w-7xl mx-auto px-4 py-12 lg:py-20 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 leading-[1.1]">Senior specialists. Your own doctor. No corporate-hospital queue.</h1>
          <p className="mt-5 text-lg text-slate-600 max-w-xl">Three experienced consultants see you personally, every visit. Same-day appointments, in-house diagnostics and cashless insurance help under one roof.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={onBook} className="rounded-full bg-brand hover:bg-brand-dark text-white font-semibold px-7 py-3.5 transition-colors">Book OPD Appointment</button>
            <a href={`tel:${hospital.emergency}`} className="rounded-full bg-alert text-white font-semibold px-7 py-3.5 flex items-center gap-2"><Siren size={18} />Emergency Call</a>
          </div>
          <ul className="mt-8 grid sm:grid-cols-2 gap-3 text-sm font-medium">
            {trustBadges.map(b => <li key={b} className="flex items-center gap-2"><ShieldCheck size={18} className="text-brand shrink-0" />{b}</li>)}
          </ul>
        </div>
        <div className="relative">
          <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80" alt="Bright hospital corridor" onError={e => { e.currentTarget.style.display = 'none' }} className="w-full h-80 lg:h-[420px] object-cover rounded-3xl bg-brand-mint" />
          <div className="absolute -bottom-4 left-4 bg-white shadow-lg rounded-2xl px-4 py-3 flex items-center gap-3">
            <span className="relative flex h-3 w-3"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" /><span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" /></span>
            <div><p className="text-sm font-bold text-slate-900">Live OPD Status: Open Today</p><p className="text-xs text-slate-500">{hospital.opdSummary}</p></div>
            <Activity className="text-brand" size={20} />
          </div>
        </div>
      </div>
    </section>
  )
}
