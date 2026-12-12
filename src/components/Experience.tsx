import { motion } from 'framer-motion'
import { site } from '../data/site'
export default function Experience() {
  return (
    <section id="experience">
      <h2 className="text-4xl md:text-5xl font-bold">Internships & <span className="grad">certificates</span></h2>
      <div className="mt-10 relative border-l-2 border-violet-500/50 ml-3 space-y-10">
        {site.experience.map((e, i) => (
          <motion.article key={e.org + e.role} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * .05 }} className="pl-8 relative">
            <span className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-cyan-400 shadow-[0_0_14px_#22d3ee]" />
            <div className="glass glow p-5">
              <h3 className="text-xl font-bold">{e.org}</h3>
              <p className="font-medium" style={{ color: 'var(--muted)' }}>{e.role}</p>
              <p className="text-sm text-cyan-400 mt-1">{e.duration}</p>
              <ul className="mt-3 list-disc pl-5 text-sm space-y-1">{e.points.map(p => <li key={p}>{p}</li>)}</ul>
              <div className="mt-3 flex flex-wrap gap-2">{e.skills.map(s => <span key={s} className="text-xs px-2 py-1 rounded-full bg-violet-500/20">{s}</span>)}</div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
