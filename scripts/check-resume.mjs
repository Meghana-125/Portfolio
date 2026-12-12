// Runs before `npm run dev` and `npm run build`: makes sure public/resume.pdf exists and is a real PDF.
import { existsSync, readFileSync } from 'node:fs'
const file = new URL('../public/resume.pdf', import.meta.url)
if (!existsSync(file)) { console.error('\n[resume] public/resume.pdf is missing. Put your resume PDF there with exactly this name.\n'); process.exit(1) }
if (readFileSync(file).subarray(0, 4).toString() !== '%PDF') { console.error('\n[resume] public/resume.pdf is not a valid PDF file.\n'); process.exit(1) }
console.log('[resume] public/resume.pdf found.')
