import { motion } from 'framer-motion'
import { GraduationCap, Award } from 'lucide-react'
import { site } from '../data/site'
const rv = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: .6 } }
export default function About() {
  return (
    <section id="about">
      <motion.h2 {...rv} className="text-4xl md:text-5xl font-bold">About <span className="grad">me</span></motion.h2>
      <motion.p {...rv} className="mt-6 text-lg md:text-xl max-w-3xl leading-relaxed">{site.objective}</motion.p>
      <div className="mt-10 grid md:grid-cols-2 gap-6">
        <motion.div {...rv} className="glass p-6">
          <h3 className="font-bold text-xl flex gap-2 items-center"><GraduationCap />Education</h3>
          <ol className="mt-4 border-l border-violet-500/40 ml-2 space-y-5">
            {site.education.map(e => <li key={e.title} className="pl-5"><p className="font-semibold">{e.title}</p><p className="text-sm" style={{ color: 'var(--muted)' }}>{e.place}</p><p className="text-sm text-cyan-400">{e.years} · {e.score}</p></li>)}
          </ol>
        </motion.div>
        <motion.div {...rv} className="glass p-6 space-y-5">
          <div><h3 className="font-bold text-xl">Technical interests</h3><p className="mt-2">{site.interests.join(', ')}</p></div>
          <div><h3 className="font-bold text-xl">Personal strengths</h3><div className="mt-2 flex flex-wrap gap-2">{site.strengths.map(s => <span key={s} className="glass px-3 py-1 text-sm">{s}</span>)}</div></div>
          <div><h3 className="font-bold text-xl">Career goal</h3><p className="mt-2">{site.goals}</p></div>
        </motion.div>
      </div>
      <motion.div {...rv} className="mt-6 glass p-6">
        <h3 className="font-bold text-xl flex gap-2 items-center"><Award />Certifications</h3>
        <ul className="mt-3 grid sm:grid-cols-2 gap-x-6 gap-y-1 text-sm">{site.certifications.map(c => <li key={c}>{c}</li>)}</ul>
      </motion.div>
    </section>
  )
}
