import { site } from '../data/site'
export default function Footer() { return <footer className="text-center text-sm py-10" style={{ color: 'var(--muted)' }}>© {new Date().getFullYear()} {site.fullName}. {site.tagline}</footer> }
