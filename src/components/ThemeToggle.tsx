import { Sun, Moon } from 'lucide-react'
export const toggleTheme = () => { const d = document.documentElement.classList.toggle('dark'); try { localStorage.setItem('theme', d ? 'dark' : 'light') } catch {} }
export default function ThemeToggle() {
  return <button aria-label="Toggle theme" onClick={toggleTheme} className="glass p-2 glow"><Sun className="hidden dark:block" size={18} /><Moon className="dark:hidden" size={18} /></button>
}
