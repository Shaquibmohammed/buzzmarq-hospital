import { useState } from 'react'
import { CheckCircle2, MessageCircle } from 'lucide-react'
import { doctors, hospital } from '../data/hospitalData'

const today = () => new Date().toISOString().split('T')[0]
const field = 'w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none'

export function BookingForm({ doctorId = 'any' }) {
  const [f, setF] = useState({ name: '', phone: '', doctor: doctorId, date: '', slot: 'Morning OPD', type: 'In-Clinic Consultation', symptoms: '' })
  const [err, setErr] = useState({})
  const [done, setDone] = useState(null)
  const set = k => e => setF({ ...f, [k]: e.target.value })

  const submit = e => {
    e.preventDefault()
    const x = {}
    if (f.name.trim().length < 2) x.name = 'Enter the patient’s full name.'
    if (!/^[6-9]\d{9}$/.test(f.phone.replace(/\D/g, '').slice(-10))) x.phone = 'Enter a valid 10-digit mobile number.'
    if (!f.date) x.date = 'Choose a visit date.'
    else if (f.date < today()) x.date = 'Date cannot be in the past.'
    setErr(x)
    if (Object.keys(x).length) return
    setDone({ ...f, id: 'CN' + Date.now().toString().slice(-7) })
  }

  if (done) {
    const d = doctors.find(d => d.id === done.doctor)
    const docName = d ? d.name : 'Any available doctor'
    const msg = `Hello ${hospital.name}, I booked an appointment.%0ABooking ID: ${done.id}%0APatient: ${done.name}%0APhone: ${done.phone}%0ADoctor: ${docName}%0ADate: ${done.date} (${done.slot})%0AVisit: ${done.type}%0ASymptoms: ${done.symptoms || 'N/A'}`
    return (
      <div role="status" className="text-center">
        <CheckCircle2 className="mx-auto text-green-600" size={48} />
        <h3 className="mt-3 text-xl font-bold text-slate-900">Appointment requested</h3>
        <p className="text-sm text-slate-500">Booking ID <b className="text-brand">{done.id}</b></p>
        <dl className="mt-5 text-sm text-left bg-brand-slate rounded-xl p-4 space-y-1.5">
          {[['Patient', done.name], ['Phone', done.phone], ['Doctor', docName], ['Date', done.date], ['Slot', done.slot], ['Visit type', done.type]].map(([k, v]) => <div key={k} className="flex justify-between gap-4"><dt className="text-slate-500">{k}</dt><dd className="font-semibold text-right">{v}</dd></div>)}
        </dl>
        <a href={`https://wa.me/${hospital.whatsapp}?text=${msg}`} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center justify-center gap-2 w-full rounded-full bg-green-600 text-white font-semibold py-3"><MessageCircle size={18} />Send Details via WhatsApp</a>
        <button onClick={() => setDone(null)} className="mt-3 text-sm font-semibold text-brand-sky">Book another visit</button>
      </div>
    )
  }

  const L = ({ id, label, error, children }) => <div><label htmlFor={id} className="block text-sm font-semibold mb-1.5">{label}</label>{children}{error && <p role="alert" className="mt-1 text-xs text-alert">{error}</p>}</div>
  return (
    <form onSubmit={submit} noValidate className="grid sm:grid-cols-2 gap-4">
      <L id="bk-name" label="Patient name" error={err.name}><input id="bk-name" className={field} value={f.name} onChange={set('name')} autoComplete="name" aria-invalid={!!err.name} /></L>
      <L id="bk-phone" label="Phone number" error={err.phone}><input id="bk-phone" type="tel" inputMode="numeric" className={field} value={f.phone} onChange={set('phone')} autoComplete="tel" aria-invalid={!!err.phone} /></L>
      <L id="bk-doc" label="Doctor"><select id="bk-doc" className={field} value={f.doctor} onChange={set('doctor')}><option value="any">Any available doctor</option>{doctors.map(d => <option key={d.id} value={d.id}>{d.name} – {d.role}</option>)}</select></L>
      <L id="bk-date" label="Date" error={err.date}><input id="bk-date" type="date" min={today()} className={field} value={f.date} onChange={set('date')} aria-invalid={!!err.date} /></L>
      <L id="bk-slot" label="Preferred time"><select id="bk-slot" className={field} value={f.slot} onChange={set('slot')}><option>Morning OPD</option><option>Evening OPD</option></select></L>
      <L id="bk-type" label="Visit type"><select id="bk-type" className={field} value={f.type} onChange={set('type')}><option>In-Clinic Consultation</option><option>Video Consult</option></select></L>
      <div className="sm:col-span-2"><L id="bk-sym" label="Brief symptoms (optional)"><textarea id="bk-sym" rows={3} className={field} value={f.symptoms} onChange={set('symptoms')} /></L></div>
      <button type="submit" className="sm:col-span-2 rounded-full bg-brand hover:bg-brand-dark text-white font-semibold py-3.5 transition-colors">Confirm Appointment</button>
    </form>
  )
}

export default function BookingSection() {
  return (
    <section id="booking" className="py-16 lg:py-24">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Book your visit</h2>
        <p className="mt-3 text-slate-600">Pick a doctor and slot. We confirm by phone or WhatsApp.</p>
        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"><BookingForm /></div>
      </div>
    </section>
  )
}
