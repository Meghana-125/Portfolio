import { Download } from 'lucide-react'
import { site } from '../data/site'
export default function Resume() {
  return (
    <section id="resume">
      <h2 className="text-4xl md:text-5xl font-bold">My <span className="grad">resume</span></h2>
      <a href={site.resume} download={site.resumeName} className="btn btn-primary mt-8"><Download size={16} />Download Resume (PDF)</a>
    </section>
  )
}
