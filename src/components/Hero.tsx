import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Download, Mail, Rocket, User } from 'lucide-react'
import Magnetic from './Magnetic'
import { site } from '../data/site'

function useTyping(words: string[]) {
  const [i, setI] = useState(0), [n, setN] = useState(0), [del, setDel] = useState(false)
  useEffect(() => {
    const w = words[i]
    const t = setTimeout(() => {
      if (!del && n < w.length) setN(n + 1)
      else if (!del) setDel(true)
      else if (n > 0) setN(n - 1)
      else { setDel(false); setI((i + 1) % words.length) }
    }, !del && n === w.length ? 1400 : del ? 35 : 70)
    return () => clearTimeout(t)
  }, [n, del, i, words])
  return words[i].slice(0, n)
}

function Particles() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current!, g = c.getContext('2d')!
    const mouse = { x: -999, y: -999 }
    let w = 0, h = 0, raf = 0, visible = true
    const resize = () => { w = c.width = c.offsetWidth; h = c.height = c.offsetHeight }
    resize(); addEventListener('resize', resize)
    const count = innerWidth < 768 ? 25 : 70
    const ps = Array.from({ length: count }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .5, vy: (Math.random() - .5) * .5 }))
    const mv = (e: MouseEvent) => { const r = c.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top }
    addEventListener('mousemove', mv)
    const still = matchMedia('(prefers-reduced-motion:reduce)').matches
    const draw = () => {
      if (!visible) { raf = 0; return }
      g.clearRect(0, 0, w, h)
      ps.forEach((p, a) => {
        if (!still) { p.x += p.vx; p.y += p.vy }
        if (p.x < 0 || p.x > w) p.vx *= -1
        if (p.y < 0 || p.y > h) p.vy *= -1
        g.fillStyle = '#a78bfa'; g.beginPath(); g.arc(p.x, p.y, 1.8, 0, 7); g.fill()
        for (let b = a + 1; b < ps.length; b++) { const q = ps[b], d = Math.hypot(p.x - q.x, p.y - q.y); if (d < 110) { g.strokeStyle = `rgba(34,211,238,${1 - d / 110})`; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke() } }
        const m = Math.hypot(p.x - mouse.x, p.y - mouse.y)
        if (m < 140) { g.strokeStyle = `rgba(168,85,247,${1 - m / 140})`; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(mouse.x, mouse.y); g.stroke() }
      })
      raf = requestAnimationFrame(draw)
    }
    draw()
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible && !raf) draw() }); io.observe(c)
    return () => { io.disconnect(); cancelAnimationFrame(raf); removeEventListener('resize', resize); removeEventListener('mousemove', mv) }
  }, [])
  return <canvas ref={ref} className="absolute inset-0 w-full h-full" aria-hidden />
}


const shapes = [
  { c: 'top-[18%] left-[8%] w-16 h-16 rotate-45 border-violet-500', d: 0 },
  { c: 'top-[65%] left-[14%] w-12 h-12 rounded-full border-cyan-400', d: 1 },
  { c: 'top-[25%] right-[10%] w-20 h-20 rounded-2xl border-cyan-400 hidden md:block', d: 2 },
  { c: 'bottom-[18%] right-[18%] w-14 h-14 rotate-12 border-violet-500 hidden md:block', d: 3 },
]

export default function Hero() {
  const role = useTyping(site.roles)
  return (
    <div id="home" className="relative min-h-screen flex items-center overflow-hidden"
      onMouseMove={e => { const el = e.currentTarget; el.style.setProperty('--hx', (e.clientX / innerWidth * 100) + '%'); el.style.setProperty('--hy', (e.clientY / innerHeight * 100) + '%') }}
      style={{ background: `radial-gradient(600px circle at var(--hx, 50%) var(--hy, 40%), rgba(124,58,237,.28), transparent 60%), radial-gradient(800px circle at 90% 90%, rgba(34,211,238,.12), transparent 60%)` }}>
      <Particles />
      {shapes.map((s, i) => <motion.div key={i} aria-hidden className={`absolute border-2 opacity-60 ${s.c}`} animate={{ y: [0, -24, 0], rotate: [0, 20, 0] }} transition={{ duration: 6 + s.d, repeat: Infinity, ease: 'easeInOut' }} />)}
      <div className="relative max-w-6xl mx-auto px-5 pt-28 pb-16 grid lg:grid-cols-[1.4fr_1fr] gap-10 items-center">
        <div>
          <p className="text-cyan-400 mb-3">{site.tagline}</p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] overflow-hidden">
            {['HEY,', "I'M", 'MEGHANA.'].map((w, i) => (
              <motion.span key={w} className={`inline-block mr-4 ${i === 2 ? 'grad' : ''}`} initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.2 + i * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>{w}</motion.span>
            ))}
          </h1>
          <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-5 text-lg md:text-xl font-medium max-w-xl">{site.subheading}</motion.h2>
          <p className="mt-4 text-xl h-8 text-violet-400" aria-live="off">{role}<span className="animate-pulse">|</span></p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Magnetic><a href="#projects" className="btn btn-primary"><Rocket size={16} />Explore My Work</a></Magnetic>
            <Magnetic><a href={site.resume} download={site.resumeName} className="btn glow"><Download size={16} />Download My Resume</a></Magnetic>
            <Magnetic><a href="#contact" className="btn glow"><Mail size={16} />Contact Me</a></Magnetic>
          </div>
        </div>
        <div className="justify-self-center">
          <motion.div initial={{ opacity: 0, scale: .8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .6 }} className="relative w-56 h-56 md:w-72 md:h-72 rounded-full p-1 bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400 shadow-[0_0_60px_rgba(124,58,237,.5)]">
            <div className="w-full h-full rounded-full overflow-hidden flex items-center justify-center" style={{ background: 'var(--bg)' }}>
              {site.profileImage ? <img src={site.profileImage} alt={site.fullName} className="w-full h-full object-cover object-top" /> : <User size={56} style={{ color: 'var(--muted)' }} />}
            </div>
          </motion.div>
        </div>
      </div>
      <a href="#about" aria-label="Scroll down" className="absolute bottom-6 left-1/2 -translate-x-1/2"><motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}><ChevronDown /></motion.div></a>
    </div>
  )
}
