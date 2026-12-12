import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Resume from './components/Resume'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import CommandPalette from './components/CommandPalette'
import ScrollProgress from './components/ScrollProgress'
import GitHub from './components/GitHub'
import Marquee from './components/Marquee'
import Extras from './components/Extras'

export default function App() {
  const [loading, setLoading] = useState(true), [top, setTop] = useState(false)
  const grid = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll()
  useEffect(() => { try { if (localStorage.getItem('theme') === 'light') document.documentElement.classList.remove('dark') } catch {} const t = setTimeout(() => setLoading(false), 1200); return () => clearTimeout(t) }, [])
  useEffect(() => { let raf = 0; const m = (e: MouseEvent) => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; grid.current?.style.setProperty('--mx', e.clientX + 'px'); grid.current?.style.setProperty('--my', e.clientY + 'px') }) }; addEventListener('mousemove', m); return () => { removeEventListener('mousemove', m); cancelAnimationFrame(raf) } }, [])
  useEffect(() => scrollY.on('change', v => setTop(v > 600)), [scrollY])
  return (
    <>
      <AnimatePresence>{loading && <motion.div exit={{ opacity: 0, scale: 1.1 }} className="fixed inset-0 z-[200] flex items-center justify-center" style={{ background: 'var(--bg)' }}>
        <motion.span animate={{ opacity: [.3, 1, .3] }} transition={{ repeat: Infinity, duration: 1.2 }} className="font-display text-4xl font-bold grad">MEGHANA</motion.span></motion.div>}</AnimatePresence>
      <div className="aurora" aria-hidden><i /><i /><i /></div><div ref={grid} className="gridbg" aria-hidden /><ScrollProgress /><CustomCursor /><CommandPalette /><Navbar />
      <motion.main initial={{ opacity: 0 }} animate={{ opacity: loading ? 0 : 1 }} transition={{ duration: .6 }}>
        <Hero /><Marquee /><About /><Skills /><Projects /><Extras /><Experience /><GitHub /><Resume /><Contact />
      </motion.main>
      <Footer />
      {top && <button aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: 'smooth' })} className="fixed bottom-5 right-5 z-50 btn btn-primary !p-3"><ArrowUp size={18} /></button>}
    </>
  )
}
