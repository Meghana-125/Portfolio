# MEGHANA – Portfolio (React + Vite + TypeScript + Tailwind + Framer Motion)

## Run it in VS Code (beginner steps)
1. Install Node.js (LTS) from https://nodejs.org
2. Unzip this folder, then in VS Code: File > Open Folder > `meghana-portfolio`
3. Open the terminal (Ctrl + `) and run:
   ```
   npm install
   npm run dev
   ```
4. Open the link shown (usually http://localhost:5173).
5. Build for deployment: `npm run build` (output in `dist/`).

## Edit your content
- `src/data/site.ts`: name, email, links, photo path, education, certificates, internships, "currently learning"
- `src/data/projects.ts`: project details, tech lists, GitHub and demo links (empty = shows "not added yet")
- `src/data/skills.ts`: skills
- `public/resume.pdf`: replace with your latest resume
- `public/images/`: put your photo here, then set `profileImage: '/images/me.jpg'`

## Shortcuts
Ctrl/Cmd + K opens the command palette.

## Notes
- The contact form opens your email app (mailto). It never claims a message was sent.
- Items marked "Add ..." are placeholders; fill them with real details only.

## Contact form (EmailJS)
The "Let's talk" form sends messages straight to your inbox using EmailJS (free plan available, no backend needed).
The form only shows "sent" after EmailJS confirms the email was sent. Until you configure it, it tells the visitor the message was NOT sent.

1. Create a free account at https://www.emailjs.com
2. **Email Services > Add New Service** (for example Gmail) and connect your professional email. Copy the **Service ID**.
3. **Email Templates > Create New Template**. Set:
   - **To Email**: your professional email address (this is where messages arrive)
   - **Reply To**: `{{reply_to}}`
   - **Subject**: `Portfolio message: {{subject}}`
   - **Content**: `From: {{from_name}} ({{reply_to}})` then a new line with `{{message}}`

   Save, then copy the **Template ID**.
4. **Account > General**: copy your **Public Key**.
5. In the project folder, copy `.env.example` to `.env` and fill in:
   ```
   VITE_EMAILJS_SERVICE_ID=your service id
   VITE_EMAILJS_TEMPLATE_ID=your template id
   VITE_EMAILJS_PUBLIC_KEY=your public key
   ```
6. Stop and restart `npm run dev` (Vite reads `.env` only at start), then send a test message.
7. **Deployment** (Netlify, Vercel, etc.): add the same three variables in the host's Environment Variables settings, then redeploy. A `.env` file is not uploaded for you.

The EmailJS public key is designed to be used in the browser. Keep `.env` out of Git (already in `.gitignore`) and check the EmailJS Security settings for extra protection. The free plan has a monthly email limit.

## Resume download
The resume buttons download `public/resume.pdf` as `Meghana_Resume.pdf`. To update it, replace that file keeping the same name.
`npm run dev` and `npm run build` check that the file exists. If you deploy under a sub-path (for example GitHub Pages), set `base` in `vite.config.ts` and the link follows automatically.
