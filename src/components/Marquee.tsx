import { skills } from '../data/skills'
export default function Marquee() {
  const names = [...skills.map(s => s.name), 'Beyond Code', 'Beyond Imagination']
  const row = (cls: string, fill: boolean) => (
    <div className={`marquee ${cls}`} aria-hidden>
      <div className="track font-display text-3xl md:text-5xl font-bold uppercase">
        {[...names, ...names].map((n, i) => <span key={i} className={fill ? 'grad' : 'outline-text'}>{n} <span className="text-violet-500">✦</span></span>)}
      </div>
    </div>
  )
  return <div className="py-6">{row('', false)}{row('rev', true)}</div>
}
