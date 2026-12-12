import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { skills, Skill } from '../data/skills'
import { projects } from '../data/projects'

const CX = 400, CY = 280
const hubs = [
  { cat: 'Frontend', x: 210, y: 165, color: '#a855f7' },
  { cat: 'Programming', x: 590, y: 165, color: '#22d3ee' },
  { cat: 'Database', x: 210, y: 400, color: '#f472b6' },
  { cat: 'Tools', x: 590, y: 400, color: '#818cf8' },
] as const

export default function Skills() {
  const [cat, setCat] = useState<string>('All'), [sel, setSel] = useState<string | null>(null)
  const used = (n: string) => projects.filter(p => p.tech.includes(n))
  const related = (n: string) => Array.from(new Set(used(n).flatMap(p => p.tech))).filter(t => t !== n && skills.some(s => s.name === t))

  const nodes = useMemo(() => hubs.flatMap(h => {
    const list = skills.filter(s => s.cat === h.cat)
    return list.map((s, i) => {
      const a = (i / list.length) * Math.PI * 2 - Math.PI / 2 + (h.x < CX ? 0.4 : -0.4)
      const r = 100
      return { s, x: h.x + Math.cos(a) * r, y: h.y + Math.sin(a) * r, hub: h }
    })
  }), [])
  const pos = (n: string) => nodes.find(x => x.s.name === n)
  const on = (s: Skill) => cat === 'All' || s.cat === cat
  const pick = (n: string) => setSel(sel === n ? null : n)
  const selNode = sel ? pos(sel) : null

  return (
    <section id="skills">
      <h2 className="text-4xl md:text-5xl font-bold">Skill <span className="grad">constellation</span></h2>
      <p className="mt-3 text-sm" style={{ color: 'var(--muted)' }}>Each cluster is a skill area. Select a skill to see the projects it appears in and the skills I have used it with.</p>
      <div className="mt-5 flex flex-wrap gap-2">{['All', ...hubs.map(h => h.cat)].map(c => <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`btn ${cat === c ? 'btn-primary' : ''}`}>{c}</button>)}</div>

      {/* Desktop constellation */}
      <div className="hidden md:block mt-6 glass overflow-hidden">
        <svg viewBox="0 0 800 560" className="w-full" role="group" aria-label="Skill constellation">
          <defs><radialGradient id="core"><stop offset="0" stopColor="#22d3ee" /><stop offset="1" stopColor="#7c3aed" /></radialGradient></defs>
          {hubs.map(h => <line key={h.cat} x1={CX} y1={CY} x2={h.x} y2={h.y} stroke={h.color} strokeOpacity={cat === 'All' || cat === h.cat ? .5 : .1} strokeDasharray="4 6" />)}
          {nodes.map(n => <line key={n.s.name} x1={n.hub.x} y1={n.hub.y} x2={n.x} y2={n.y} stroke={n.hub.color} strokeOpacity={on(n.s) ? .35 : .06} />)}
          {selNode && related(sel!).map(t => { const o = pos(t); return o && <motion.line key={t} initial={{ opacity: 0 }} animate={{ opacity: 1 }} x1={selNode.x} y1={selNode.y} x2={o.x} y2={o.y} stroke="#22d3ee" strokeWidth={2} strokeDasharray="6 4" /> })}
          <circle cx={CX} cy={CY} r={44} fill="url(#core)" opacity={.9} />
          <text x={CX} y={CY + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff">MEGHANA</text>
          {hubs.map(h => (
            <g key={h.cat} onClick={() => setCat(cat === h.cat ? 'All' : h.cat)} style={{ cursor: 'pointer' }} data-hover opacity={cat === 'All' || cat === h.cat ? 1 : .3}>
              <circle cx={h.x} cy={h.y} r={30} fill={h.color} fillOpacity={.2} stroke={h.color} strokeWidth={2} />
              <text x={h.x} y={h.y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor">{h.cat}</text>
            </g>
          ))}
          {nodes.map((n, i) => {
            const isSel = sel === n.s.name, isRel = !!sel && related(sel).includes(n.s.name)
            return (
              <motion.g key={n.s.name} animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 3 + (i % 4) * .6, ease: 'easeInOut' }} opacity={on(n.s) ? 1 : .15}>
                <g role="button" tabIndex={0} aria-label={`${n.s.name}, ${n.s.cat}`} aria-pressed={isSel} data-hover style={{ cursor: 'pointer' }}
                  onClick={() => pick(n.s.name)} onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), pick(n.s.name))}>
                  <circle cx={n.x} cy={n.y} r={isSel ? 15 : isRel ? 12 : 9} fill={n.hub.color} stroke={isSel || isRel ? '#fff' : 'none'} strokeWidth={2} style={{ filter: `drop-shadow(0 0 ${isSel ? 12 : 6}px ${n.hub.color})`, transition: 'all .2s' }} />
                  <text x={n.x} y={n.y + 28} textAnchor="middle" fontSize="13" fill="currentColor">{n.s.name}</text>
                </g>
              </motion.g>
            )
          })}
        </svg>
      </div>

      {/* Mobile: grouped chips */}
      <div className="md:hidden mt-6 space-y-4">
        {hubs.filter(h => cat === 'All' || cat === h.cat).map(h => (
          <div key={h.cat} className="glass p-4" style={{ borderColor: h.color }}>
            <p className="font-bold mb-2" style={{ color: h.color }}>{h.cat}</p>
            <div className="flex flex-wrap gap-2">{skills.filter(s => s.cat === h.cat).map(s => <button key={s.name} onClick={() => pick(s.name)} aria-pressed={sel === s.name} className={`btn !py-1.5 !px-3 text-sm ${sel === s.name ? 'btn-primary' : ''}`}>{s.name}</button>)}</div>
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={sel || 'none'} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 glass p-4 text-sm" aria-live="polite">
          {sel ? <>
            <p className="font-bold text-base">{sel} <span className="font-normal" style={{ color: 'var(--muted)' }}>· {skills.find(s => s.name === sel)?.cat}</span></p>
            <p className="mt-1">{used(sel).length ? <>Used in: {used(sel).map(p => p.title).join(', ')}.</> : 'This skill is not linked to a project yet.'}</p>
            {related(sel).length > 0 && <p className="mt-1 text-cyan-400">Used together with: {related(sel).join(', ')}</p>}
          </> : <p style={{ color: 'var(--muted)' }}>Select a skill to see where it connects.</p>}
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
