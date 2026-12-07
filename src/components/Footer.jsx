import { hospital, navLinks } from '../data/hospitalData'

export default function Footer() {
  return (
    <footer id="contact" className="bg-slate-900 text-slate-300 pt-16 pb-24 md:pb-10">
      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-3 gap-10">
        <div>
          <h2 className="text-xl font-extrabold text-white">{hospital.name}</h2>
          <p className="mt-3 text-sm">{hospital.address}</p>
          <p className="text-sm text-slate-400">Landmark: {hospital.landmark}</p>
          <p className="mt-4 text-sm">Emergency: <a className="font-bold text-red-400" href={`tel:${hospital.emergency}`}>{hospital.emergency}</a></p>
          <p className="text-sm">Reception: <a className="font-semibold text-white" href={`tel:${hospital.reception}`}>{hospital.reception}</a></p>
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">{navLinks.map(([l, h]) => <li key={h}><a href={h} className="hover:text-white">{l}</a></li>)}</ul>
        </div>
        <div>
          <h3 className="font-bold text-white">OPD hours</h3>
          <table className="mt-3 text-sm w-full"><tbody>{hospital.hours.map(([d, t]) => <tr key={d} className="border-b border-slate-700"><th scope="row" className="text-left font-normal py-2 pr-3">{d}</th><td className="py-2 text-right text-white">{t}</td></tr>)}</tbody></table>
        </div>
        <iframe title={`Map to ${hospital.name}`} src={hospital.mapSrc} loading="lazy" className="w-full h-60 rounded-2xl border-0" />
      </div>
      <p className="mt-10 text-center text-xs text-slate-500">© {new Date().getFullYear()} {hospital.name}. Sample content: replace in src/data/hospitalData.js.</p>
    </footer>
  )
}
