import { useEffect, useState } from 'react'
import { X, ChevronLeft, ChevronRight, ImageOff } from 'lucide-react'
import { gallery } from '../data/hospitalData'

function Tile({ g, onOpen }) {
  const [bad, setBad] = useState(false)
  return (
    <button onClick={onOpen} aria-label={`Open photo: ${g.caption}`} className="group relative block w-full aspect-[4/3] overflow-hidden rounded-2xl bg-brand-mint">
      {bad
        ? <span className="absolute inset-0 grid place-items-center text-brand"><ImageOff size={28} /></span>
        : <img src={g.src} alt={g.alt} loading="lazy" onError={() => setBad(true)} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />}
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/70 to-transparent p-3 text-left text-sm font-semibold text-white">{g.caption}</span>
    </button>
  )
}

export default function Gallery() {
  const [idx, setIdx] = useState(null)
  const n = gallery.length
  useEffect(() => {
    if (idx === null) return
    const key = e => {
      if (e.key === 'Escape') setIdx(null)
      if (e.key === 'ArrowRight') setIdx(i => (i + 1) % n)
      if (e.key === 'ArrowLeft') setIdx(i => (i - 1 + n) % n)
    }
    document.addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', key); document.body.style.overflow = '' }
  }, [idx, n])

  return (
    <section id="gallery" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">A look inside</h2>
        <p className="mt-3 text-slate-600 max-w-2xl">Our reception, wards, lab and consultation rooms. Tap any photo to enlarge.</p>
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {gallery.map((g, i) => <Tile key={g.src} g={g} onOpen={() => setIdx(i)} />)}
        </div>
      </div>
      {idx !== null && (
        <div role="dialog" aria-modal="true" aria-label="Photo viewer" className="fixed inset-0 z-[80] bg-slate-900/90 flex items-center justify-center p-4" onClick={() => setIdx(null)}>
          <button aria-label="Close" onClick={() => setIdx(null)} className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-white hover:bg-white/20"><X /></button>
          <button aria-label="Previous photo" onClick={e => { e.stopPropagation(); setIdx((idx - 1 + n) % n) }} className="absolute left-2 sm:left-6 p-2 rounded-full bg-white/10 text-white hover:bg-white/20"><ChevronLeft /></button>
          <figure onClick={e => e.stopPropagation()} className="max-w-4xl w-full">
            <img src={gallery[idx].src} alt={gallery[idx].alt} className="w-full max-h-[75vh] object-contain rounded-xl" />
            <figcaption className="mt-3 text-center text-white text-sm">{gallery[idx].caption} · {idx + 1} of {n}</figcaption>
          </figure>
          <button aria-label="Next photo" onClick={e => { e.stopPropagation(); setIdx((idx + 1) % n) }} className="absolute right-2 sm:right-6 p-2 rounded-full bg-white/10 text-white hover:bg-white/20"><ChevronRight /></button>
        </div>
      )}
    </section>
  )
}
