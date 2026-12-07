import { useState } from 'react'
import { Menu, X, Phone, Clock, MapPin, HeartPulse } from 'lucide-react'
import { hospital, navLinks } from '../data/hospitalData'

export default function Navbar({ onBook }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50">
      <div className="bg-brand-dark text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap justify-between gap-x-6 gap-y-1">
          <a href={`tel:${hospital.emergency}`} className="flex items-center gap-1.5 font-semibold"><Phone size={13} />24/7 Emergency: {hospital.emergency}</a>
          <span className="hidden sm:flex items-center gap-1.5"><Clock size={13} />{hospital.opdSummary}</span>
          <span className="hidden md:flex items-center gap-1.5"><MapPin size={13} />{hospital.location}</span>
        </div>
      </div>
      <div className="bg-white/80 backdrop-blur-md border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2 font-extrabold text-slate-900 text-lg">
            <span className="grid place-items-center w-9 h-9 rounded-xl bg-brand text-white"><HeartPulse size={20} /></span>{hospital.name}
          </a>
          <nav aria-label="Main" className="hidden lg:flex gap-6 text-sm font-medium">
            {navLinks.map(([l, h]) => <a key={h} href={h} className="hover:text-brand transition-colors">{l}</a>)}
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={onBook} className="hidden sm:block rounded-full bg-brand hover:bg-brand-dark text-white text-sm font-semibold px-5 py-2.5 transition-colors">Book Appointment</button>
            <button aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)} className="lg:hidden p-2 rounded-lg hover:bg-slate-100">{open ? <X /> : <Menu />}</button>
          </div>
        </div>
      </div>
      {open && (
        <div className="lg:hidden fixed inset-0 top-[104px] z-[60] bg-white overflow-y-auto">
          <nav aria-label="Mobile" className="p-4 flex flex-col">
            {navLinks.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="py-4 text-lg font-semibold border-b border-slate-100">{l}</a>)}
            <button onClick={() => { setOpen(false); onBook() }} className="mt-6 rounded-full bg-brand text-white font-semibold py-3.5">Book Appointment</button>
          </nav>
        </div>
      )}
    </header>
  )
}
