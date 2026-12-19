# Portfolio

React + Vite personal portfolio. Edit the data files; you rarely need to touch the components.

## Run it
1. Install Node.js 18+ from https://nodejs.org
2. In VS Code: File > Open Folder > `portfolio`, then Terminal > New Terminal
3. `npm install`
4. `npm run dev` and open the address it prints (http://localhost:5173)
5. `npm run build` creates the `dist/` folder to deploy (Netlify, Vercel, GitHub Pages)

## What to edit
| I want to change... | Edit this |
|---|---|
| Name, title, intro text, email, phone, social links, about text, education, certifications, experience | `src/data/personalInfo.js` |
| Profile photo | Put the file in `public/images/`, then change `profileImage` in `personalInfo.js` |
| CV | Replace `public/resume.pdf` (keep the name, or change `resumeFile`) |
| Skills (add/remove/change %) | `src/data/skills.js` |
| Projects (add/remove) | `src/data/projects.js` and put images in `public/images/` |
| Services | `src/data/services.js` |
| Colors, fonts, corner radius | `src/styles/variables.css` |
| Font files | The Google Fonts link in `index.html` plus `--font-display` / `--font-body` |
| Page title and favicon | `index.html` and `public/favicon.svg` |
| Phone/tablet layout | `src/styles/responsive.css` |
| Order of sections | `src/App.jsx` |
| Menu links | `navLinks` in `src/components/Navbar.jsx` |

## Contact form
It validates the fields, then opens the visitor's email app addressed to you. For direct delivery, connect Formspree or EmailJS in `onSubmit` in `src/sections/Contact.jsx`.
