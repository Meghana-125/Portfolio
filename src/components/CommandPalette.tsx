import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { sections, label } from './Navbar'
import { toggleTheme } from './ThemeToggle'
import { site } from '../data/site'
export default function CommandPalette() {
  const [open, setOpen] = useState(false), [q, setQ] = useState('')
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen(o => !o) } if (e.key === 'Escape') setOpen(false) }
    const o = () => setOpen(true)
    addEventListener('keydown', k); addEventListener('open-palette', o)
    return () => { removeEventListener('keydown', k); removeEventListener('open-palette', o) }
  }, [])
  const cmds = [
    ...sections.map(s => ({ label: `Go to ${label(s)}`, run: () => { location.hash = s } })),
    { label: 'Toggle dark/light theme', run: toggleTheme },
    { label: 'Download resume', run: () => { const a = document.createElement('a'); a.href = site.resume; a.download = site.resumeName; a.click() } },
    { label: 'Copy email', run: () => navigator.clipboard?.writeText(site.email) },
    { label: 'Open GitHub', run: () => window.open(site.github, '_blank') },
  ].filter(c => c.label.toLowerCase().includes(q.toLowerCase()))
  const go = (c: { run: () => void }) => { c.run(); setOpen(false); setQ('') }
  return (
    <AnimatePresence>{open && (
      <motion.div className="fixed inset-0 z-[90] bg-black/60 flex items-start justify-center pt-28 px-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
        <div role="dialog" aria-label="Command palette" className="glass w-full max-w-lg p-3" style={{ background: 'var(--bg)' }} onClick={e => e.stopPropagation()}>
          <input autoFocus value={q} onChange={e => setQ(e.target.value)} onKeyDown={e => e.key === 'Enter' && cmds[0] && go(cmds[0])} placeholder="Type a command… (Enter runs the first)" className="w-full p-3 bg-transparent outline-none border-b border-violet-500/40" />
          <ul className="mt-2 max-h-72 overflow-y-auto">{cmds.map(c => <li key={c.label}><button className="w-full text-left p-2 rounded hover:bg-violet-500/20 focus:bg-violet-500/20" onClick={() => go(c)}>{c.label}</button></li>)}{!cmds.length && <li className="p-2 text-sm">No matching command.</li>}</ul>
        </div>
      </motion.div>
    )}</AnimatePresence>
  )
}
