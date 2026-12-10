import { useState } from 'react'
import { Phone, MessageCircle, CalendarCheck } from 'lucide-react'
import { hospital } from './data/hospitalData'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import DoctorsSection from './components/DoctorsSection'
import Specialties from './components/Specialties'
import BookingSection from './components/BookingSection'
import Facilities from './components/Facilities'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import AppointmentModal from './components/AppointmentModal'

export default function App() {
  const [modal, setModal] = useState({ open: false, doctorId: 'any' })
  const book = (doctorId = 'any') => setModal({ open: true, doctorId })
  return (
    <div className="pb-16 md:pb-0">
      <Navbar onBook={() => book()} />
      <main>
        <Hero onBook={() => book()} />
        <DoctorsSection onBook={book} />
        <Specialties />
        <BookingSection />
        <Facilities />
        <Gallery />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
      <nav aria-label="Quick actions" className="fixed bottom-0 inset-x-0 z-40 grid grid-cols-3 bg-white border-t border-slate-200 md:hidden">
        <a href={`tel:${hospital.emergency}`} className="flex flex-col items-center gap-0.5 py-2.5 text-xs font-semibold text-alert"><Phone size={18} />Call Now</a>
        <a href={`https://wa.me/${hospital.whatsapp}`} className="flex flex-col items-center gap-0.5 py-2.5 text-xs font-semibold text-brand"><MessageCircle size={18} />WhatsApp</a>
        <button onClick={() => book()} className="flex flex-col items-center gap-0.5 py-2.5 text-xs font-semibold bg-brand text-white"><CalendarCheck size={18} />Book Visit</button>
      </nav>
      {modal.open && <AppointmentModal doctorId={modal.doctorId} onClose={() => setModal({ ...modal, open: false })} />}
    </div>
  )
}
