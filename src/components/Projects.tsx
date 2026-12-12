import { useState, useEffect, ReactNode } from 'react'
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion'
import { X, Github, ExternalLink, Image as Img } from 'lucide-react'
import { projects, Project } from '../data/projects'

function Card({ p, open }: { p: Project; open: () => void }) {
  const mx = useMotionValue(0), my = useMotionValue(0)
  const rx = useTransform(my, [-.5, .5], [8, -8]), ry = useTransform(mx, [-.5, .5], [-8, 8])
  return (
    <motion.button style={{ rotateX: rx, rotateY: ry, transformPerspective: 800 }} onClick={open} data-hover
      onMouseMove={e => { const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width - .5); my.set((e.clientY - r.top) / r.height - .5) }}
      onMouseLeave={() => { mx.set(0); my.set(0) }}
      initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className="glass glow text-left overflow-hidden group">
      <div className="h-36 bg-gradient-to-br from-violet-600/40 to-cyan-400/30 flex items-center justify-center overflow-hidden">{p.images[0] ? <img src={p.images[0]} alt={`${p.title} screenshot`} loading="lazy" className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500" /> : <Img className="opacity-60" size={40} />}</div>
      <div className="p-5">
        <span className="text-xs text-cyan-400">{p.kind}</span>
        <h3 className="font-bold text-lg mt-1">{p.title}</h3>
        <p className="text-sm mt-2" style={{ color: 'var(--muted)' }}>{p.summary}</p>
        {p.tech.length > 0 && <div className="mt-3 flex flex-wrap gap-2">{p.tech.slice(0, 5).map(t => <span key={t} className="text-xs px-2 py-1 rounded-full bg-violet-500/20 hover:bg-cyan-400/30 transition">{t}</span>)}</div>}
      </div>
    </motion.button>
  )
}

const Sec = ({ t, children }: { t: string; children: ReactNode }) => <div className="mt-5"><h4 className="font-bold text-violet-400">{t}</h4><div className="mt-1">{children}</div></div>

export default function Projects() {
  const [f, setF] = useState('All'), [sel, setSel] = useState<Project | null>(null)
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === 'Escape' && setSel(null); addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [])
  const list = projects.filter(p => f === 'All' || p.kind === f)
  return (
    <section id="projects">
      <h2 className="text-4xl md:text-5xl font-bold">Project <span className="grad">showcase</span></h2>
      <div className="mt-6 flex flex-wrap gap-2">{['All', ...Array.from(new Set(projects.map(p => p.kind)))].map(c => <button key={c} onClick={() => setF(c)} aria-pressed={f === c} className={`btn ${f === c ? 'btn-primary' : ''}`}>{c}</button>)}</div>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{list.map(p => <Card key={p.id} p={p} open={() => setSel(p)} />)}</div>
      <AnimatePresence>
        {sel && (
          <motion.div className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSel(null)}>
            <motion.div role="dialog" aria-modal="true" aria-label={sel.title} onClick={e => e.stopPropagation()} initial={{ scale: .9, y: 40 }} animate={{ scale: 1, y: 0 }} exit={{ scale: .9, y: 40 }}
              className="glass max-w-2xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-6" style={{ background: 'var(--bg)' }}>
              <div className="flex justify-between gap-4"><h3 className="text-xl sm:text-2xl font-bold">{sel.title}</h3><button aria-label="Close" onClick={() => setSel(null)}><X /></button></div>
              <Sec t="Overview">{sel.overview || sel.summary}</Sec>
              {sel.problem && <Sec t="Problem statement">{sel.problem}</Sec>}
              {sel.solution && <Sec t="Proposed solution">{sel.solution}</Sec>}
              {sel.features.length > 0 && <Sec t="Features"><ul className="list-disc pl-5 space-y-1">{sel.features.map(x => <li key={x}>{x}</li>)}</ul></Sec>}
              {sel.tech.length > 0 && <Sec t="Technologies"><div className="flex flex-wrap gap-2">{sel.tech.map(t => <span key={t} className="text-xs px-2 py-1 rounded-full bg-violet-500/20">{t}</span>)}</div></Sec>}
              {sel.contribution && <Sec t="My contribution">{sel.contribution}</Sec>}
              {sel.images.length > 0 && <Sec t="Screenshots"><div className="grid gap-3">{sel.images.map(i => <img key={i} src={i} alt={`${sel.title} screenshot`} className="rounded-lg border border-violet-500/40 w-full" />)}{sel.imageNote && <p className="text-xs" style={{ color: 'var(--muted)' }}>{sel.imageNote}</p>}</div></Sec>}
              {sel.related && <Sec t="Related certificate"><p className="text-sm mb-2">{sel.related.label}</p><img src={sel.related.image} alt="Related certificate" className="rounded-lg border border-violet-500/40 w-full" /></Sec>}
              {(sel.github || sel.demo) && <div className="mt-6 flex gap-3 flex-wrap">
                {sel.github && <a href={sel.github} target="_blank" rel="noreferrer" className="btn btn-primary"><Github size={16} />GitHub</a>}
                {sel.demo && <a href={sel.demo} target="_blank" rel="noreferrer" className="btn btn-primary"><ExternalLink size={16} />Live demo</a>}
              </div>}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
