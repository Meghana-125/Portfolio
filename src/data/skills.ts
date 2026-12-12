export type Skill = { name: string; cat: 'Frontend' | 'Programming' | 'Database' | 'Tools' }
const raw: Skill[] = [
  { name: 'UI Design', cat: 'Frontend' }, { name: 'HTML', cat: 'Frontend' }, { name: 'CSS', cat: 'Frontend' }, { name: 'JavaScript', cat: 'Frontend' }, { name: 'React', cat: 'Frontend' },
  { name: 'C', cat: 'Programming' }, { name: 'Java', cat: 'Programming' }, { name: 'Python', cat: 'Programming' }, { name: 'Data Structures', cat: 'Programming' }, { name: 'MERN Stack', cat: 'Programming' },
  { name: 'SQL', cat: 'Database' }, { name: 'Database Management', cat: 'Database' },
  { name: 'VS Code', cat: 'Tools' }, { name: 'Git', cat: 'Tools' }, { name: 'GitHub', cat: 'Tools' },
]
// Duplicate guard: each skill name appears only once.
export const skills: Skill[] = Array.from(new Map(raw.map(s => [s.name.toLowerCase(), s])).values())
