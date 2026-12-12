import { useEffect, useState } from 'react'
import { Github, Star, ExternalLink, Loader2 } from 'lucide-react'
import { site } from '../data/site'
type Repo = { id: number; name: string; description: string | null; html_url: string; language: string | null; stargazers_count: number; fork: boolean; updated_at: string }
export default function GitHub() {
  const [repos, setRepos] = useState<Repo[] | null>(null), [failed, setFailed] = useState(false)
  useEffect(() => {
    const c = new AbortController()
    fetch(`https://api.github.com/users/${site.githubUser}/repos?sort=updated&per_page=30`, { signal: c.signal })
      .then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json() })
      .then((d: Repo[]) => setRepos(d.filter(r => !r.fork).slice(0, 6)))
      .catch(e => { if (e.name !== 'AbortError') setFailed(true) })
    return () => c.abort()
  }, [])
  return (
    <section id="github">
      <h2 className="text-4xl md:text-5xl font-bold">Find me on <span className="grad">GitHub</span></h2>
      <div className="mt-8 glass glow p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4"><Github size={40} /><div><p className="font-bold text-lg">@{site.githubUser}</p><p className="text-sm" style={{ color: 'var(--muted)' }}>Public repositories, pulled live from GitHub</p></div></div>
        <div className="flex gap-3 flex-wrap">
          <a className="btn btn-primary" href={site.github} target="_blank" rel="noreferrer">Visit profile<ExternalLink size={14} /></a>
          <a className="btn" href={`${site.github}?tab=repositories`} target="_blank" rel="noreferrer">All repositories</a>
        </div>
      </div>
      <div className="mt-6">
        {repos === null && !failed && <p className="flex items-center gap-2 text-sm"><Loader2 className="animate-spin" size={16} />Loading repositories…</p>}
        {failed && <p className="text-sm glass p-4">Could not load repositories right now (offline or GitHub rate limit). Use the buttons above to open the profile.</p>}
        {repos && repos.length === 0 && <p className="text-sm glass p-4">No public repositories found yet. Upload your projects to GitHub and they will appear here automatically.</p>}
        {repos && repos.length > 0 && <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{repos.map(r => (
          <a key={r.id} href={r.html_url} target="_blank" rel="noreferrer" className="glass glow p-5 block">
            <h3 className="font-bold">{r.name}</h3>
            <p className="text-sm mt-2 min-h-[2.5rem]" style={{ color: 'var(--muted)' }}>{r.description || 'No description'}</p>
            <div className="mt-3 flex gap-4 text-xs text-cyan-400">{r.language && <span>{r.language}</span>}<span className="flex items-center gap-1"><Star size={12} />{r.stargazers_count}</span></div>
          </a>))}</div>}
      </div>
    </section>
  )
}
