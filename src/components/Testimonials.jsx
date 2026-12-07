import { Star } from 'lucide-react'
import { testimonials } from '../data/hospitalData'

export default function Testimonials() {
  return (
    <section id="reviews" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-[280px_1fr] gap-8">
        <div className="rounded-2xl bg-brand text-white p-8 h-fit">
          <p className="text-5xl font-extrabold">4.9 ★</p>
          <div className="flex gap-1 mt-3" aria-label="4.9 out of 5 stars">{[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}</div>
          <p className="mt-3 text-sm text-brand-mint">Google rating from patient reviews</p>
        </div>
        <div className="grid sm:grid-cols-2 gap-5">
          {testimonials.map(t => (
            <figure key={t.name} className="rounded-2xl border border-slate-200 p-6">
              <blockquote className="text-slate-700">“{t.text}”</blockquote>
              <figcaption className="mt-4 text-sm"><b className="text-slate-900">{t.name}</b><br /><span className="text-brand">{t.tag}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
