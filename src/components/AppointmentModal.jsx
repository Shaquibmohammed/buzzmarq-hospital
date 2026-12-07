import { useEffect } from 'react'
import { X } from 'lucide-react'
import { BookingForm } from './BookingSection'

export default function AppointmentModal({ doctorId, onClose }) {
  useEffect(() => {
    const esc = e => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', esc)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', esc); document.body.style.overflow = '' }
  }, [onClose])
  return (
    <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-slate-900/60 p-0 sm:p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label="Book appointment" onClick={e => e.stopPropagation()} className="bg-white w-full sm:max-w-2xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl p-6 sm:p-8">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-2xl font-extrabold text-slate-900">Book appointment</h2>
          <button aria-label="Close" onClick={onClose} className="p-2 rounded-lg hover:bg-slate-100"><X /></button>
        </div>
        <BookingForm doctorId={doctorId} />
      </div>
    </div>
  )
}
