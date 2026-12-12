export type Project = {
  id: string; title: string; kind: string; summary: string; overview?: string
  problem?: string; solution?: string; contribution?: string
  features: string[]; tech: string[]; github: string; demo: string
  images: string[]; imageNote?: string; related?: { label: string; image: string }
}
// Only add details that are true. Empty fields are hidden automatically.
export const projects: Project[] = [
  { id: 'event-reg', title: 'College Event Registration System', kind: 'Web',
    summary: 'A single-college event registration system with student and administrator functionality.',
    overview: 'A Java web application built with Servlets and JSP. Students sign up, browse and search events, filter by category and register while seats are available. Administrators have a separate login to manage events and registrations. Data is stored in local JSON files, so no database is needed.',
    features: ['Student sign up and login', 'Browse and search events and filter by category', 'Seats-left count for every event', 'Register for an event and cancel before the registration deadline', 'View registrations and edit profile', 'Separate administrator login and dashboard', 'Add, edit and delete events', 'View registrations per event, mark attendance and export CSV', 'Blocks duplicate registrations, overbooking and late registration', 'Security measures: hashed passwords, CSRF tokens and role-based access filters'],
    tech: ['Java', 'Servlets', 'JSP', 'CSS', 'JavaScript', 'Maven', 'Apache Tomcat', 'Gson'],
    github: 'https://github.com/Meghana-125/CollegeEventRegistrationSystem', demo: '', images: ['/images/project-event-registration.jpg'] },
  { id: 'booknest', title: 'BookNest Community Library', kind: 'Web',
    summary: 'Library management application with books, members, issue and return, fines, and reports.',
    overview: 'A library management application for schools, colleges and community libraries. It brings books, students, borrowing, returns and reports into one workspace, with separate student and administrator logins.',
    features: ['Books and members', 'Issue and return', 'Fines', 'Reports', 'Student login and administrator login', 'Book search'],
    tech: [], github: '', demo: '', images: ['/images/project-booknest.jpg'] },
  { id: 'planpro', title: 'PlanPro', kind: 'Platform',
    summary: 'Smart event planning and resource coordination platform.',
    overview: 'A smart event planning and resource coordination platform with an administrator console. The dashboard shows quick actions, resource availability and recent events.',
    features: ['Administrator login', 'Dashboard with quick actions and resource availability', 'Events list with search, Add Event, Edit, Delete and Export CSV', 'Modules for registrations and tickets, vendors, resources, budget tracking, sponsorships, emergency center, and reports and audit'],
    tech: [], github: '', demo: '', images: ['/images/project-planpro.jpg'],
    related: { label: 'Related certificate: Infosys Springboard Internship 7.0 (B3), Smart Event Planning Platform with Resource Coordination System', image: '/images/cert-infosys.jpg' } },
  { id: 'symptom', title: 'Quick Symptom', kind: 'Web',
    summary: 'Web-based symptom checker that suggests possible health conditions from the symptoms a user enters.',
    overview: 'A web-based symptom checker. Users enter their symptoms and receive possible health condition suggestions. It is for educational use only and does not replace advice from a doctor.',
    solution: 'Users input symptoms and receive possible health condition suggestions.',
    contribution: 'Developed the web-based symptom checker using HTML, CSS and JavaScript.',
    features: ['Symptom input', 'Condition suggestions', 'Login and sign-in pages', 'Educational-use disclaimer'],
    tech: ['HTML', 'CSS', 'JavaScript'], github: '', demo: '', images: ['/images/project-quick-symptom.jpg'] },
  { id: 'alarm', title: 'Digital Alarm Clock', kind: 'Desktop',
    summary: 'A multi-color digital alarm clock with a real-time display and alarm setting.',
    overview: 'A digital alarm clock application titled Multi-Color Digital Alarm Clock. It shows a large real-time clock in 12-hour format. Users type an alarm time in HH:MM:SS AM/PM format and press Set Alarm.',
    features: ['Real-time clock display in 12-hour format', 'Alarm time input (HH:MM:SS AM/PM)', 'Set Alarm button'],
    tech: [], github: '', demo: '', images: ['/images/project-alarm-clock.jpg'] },
]
