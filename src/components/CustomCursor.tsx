import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
export default function CustomCursor() {
  const [on, setOn] = useState(false), [big, setBig] = useState(false)
  const x = useSpring(useMotionValue(-100), { stiffness: 500, damping: 40 }), y = useSpring(useMotionValue(-100), { stiffness: 500, damping: 40 })
  useEffect(() => {
    const ok = matchMedia('(hover:hover) and (pointer:fine)').matches && !matchMedia('(prefers-reduced-motion:reduce)').matches
    if (!ok) return
    setOn(true); document.body.classList.add('has-cursor')
    const mv = (e: MouseEvent) => { x.set(e.clientX); y.set(e.clientY); setBig(!!(e.target as HTMLElement).closest('a,button,input,textarea,[data-hover]')) }
    addEventListener('mousemove', mv)
    return () => { removeEventListener('mousemove', mv); document.body.classList.remove('has-cursor') }
  }, [x, y])
  if (!on) return null
  return <motion.div style={{ x, y, translateX: '-50%', translateY: '-50%' }} animate={{ scale: big ? 2.6 : 1 }} className="fixed z-[100] pointer-events-none w-4 h-4 rounded-full border-2 border-cyan-400 bg-violet-500/40 mix-blend-screen" />
}
