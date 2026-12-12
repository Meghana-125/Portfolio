import { motion } from 'framer-motion'
import { Github, Brain, Search, Hammer, Bug, FileText, FolderGit2, Cpu, Briefcase, Mail } from 'lucide-react'
import { site } from '../data/site'
import { projects } from '../data/projects'
import { skills } from '../data/skills'
const H = ({ a, b }: { a: string; b: string }) => <h2 className="text-3xl md:text-4xl font-bold">{a} <span className="grad">{b}</span></h2>
export default function Extras() {
  const steps = [[Search, 'Understand', 'Read the problem and clarify what is needed.'], [Brain, 'Plan', 'Break it into small, solvable parts.'], [Hammer, 'Build', 'Write code step by step and keep it readable.'], [Bug, 'Test & fix', 'Run it, find what breaks, and improve.']] as const
  const quick = [['#resume', FileText, 'Resume'], ['#projects', FolderGit2, 'Projects'], ['#skills', Cpu, 'Skills'], ['#experience', Briefcase, 'Experience'], ['#contact', Mail, 'Contact']] as const
  return (
    <>
      <section id="universe">
        <H a="My digital" b="universe" />
        <div className="mt-8 relative h-[420px] glass overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center"><div className="w-20 h-20 rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center font-bold shadow-[0_0_40px_#7c3aed]">ME</div></div>
          {projects.map((p, i) => { const r = 110 + (i % 2) * 70, d = 30 + i * 8; return (
            <motion.div key={p.id} className="absolute left-1/2 top-1/2 w-0 h-0" animate={{ rotate: 360 }} transition={{ duration: d, repeat: Infinity, ease: 'linear' }} style={{ rotate: (360 / projects.length) * i }}>
              <a href="#projects" className="absolute text-[10px] px-2 py-1 rounded-full bg-violet-500/30 border border-violet-400/50 whitespace-nowrap hidden sm:block" style={{ left: r, top: 0 }}>{p.title.split(' ').slice(0, 2).join(' ')}</a>
            </motion.div>) })}
          {skills.slice(0, 8).map((s, i) => <motion.span key={s.name} className="absolute text-xs text-cyan-300" style={{ left: `${10 + (i * 11) % 80}%`, top: `${8 + (i * 29) % 80}%` }} animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 4 + i % 3 }}>{s.name}</motion.span>)}
        </div>
      </section>
      <section id="journey"><H a="My" b="journey" />
        <div className="mt-8 grid md:grid-cols-3 gap-4">{[...site.education].reverse().map((e, i) => <motion.div key={e.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .12 }} className="glass p-5"><p className="text-cyan-400 text-sm">{e.years}</p><p className="font-bold mt-1">{e.title}</p><p className="text-sm" style={{ color: 'var(--muted)' }}>{e.place}</p></motion.div>)}</div>
      </section>
      <section id="behind"><H a="Behind the" b="code" />
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{steps.map(([I, t, d]) => <div key={t} className="glass glow p-5"><I className="text-violet-400" /><h3 className="font-bold mt-3">{t}</h3><p className="text-sm mt-1" style={{ color: 'var(--muted)' }}>{d}</p></div>)}</div>
      </section>
      <section id="learning"><H a="Currently" b="learning" />
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{site.learning.map(l => <div key={l.name} className="glass glow p-5"><h3 className="font-bold">{l.name}</h3><p className="text-sm mt-1" style={{ color: 'var(--muted)' }}>{l.note}</p></div>)}</div>
      </section>
      <section id="recruiter"><H a="Recruiter" b="quick access" />
        <div className="mt-8 grid grid-cols-2 md:grid-cols-5 gap-3">{quick.map(([h, I, l]) => <a key={l} href={h} className="glass glow p-4 flex flex-col items-center gap-2"><I />{l}</a>)}</div>
        <div className="mt-6 glass p-5 grid sm:grid-cols-2 gap-2 text-sm"><p><b>Name:</b> {site.fullName}</p><p><b>Degree:</b> {site.education[0].title}, {site.education[0].years}</p><p><b>College:</b> {site.education[0].place}</p><p><b>CGPA:</b> {site.education[0].score.replace('CGPA ', '')}</p><p className="sm:col-span-2"><b>Core skills:</b> C, Java, Python, HTML, CSS, JavaScript, SQL, Git</p>
          <a href="#github" className="btn w-fit mt-2"><Github size={16} />GitHub</a></div>
      </section>
    </>
  )
}
