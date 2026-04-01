# Anugu Pranathi Reddy — Portfolio

> Dark terminal-themed developer portfolio built with React + Vite.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run locally
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

---

## 📁 Project Structure

```
pranathi-portfolio/
├── index.html                  # Entry HTML with Google Fonts
├── vite.config.js              # Vite config (set base for GitHub Pages)
├── package.json
├── .gitignore
└── src/
    ├── main.jsx                # React root
    ├── App.jsx                 # Root component (scroll progress + layout)
    ├── index.css               # ALL styles (CSS variables, layout, animations)
    └── components/
        ├── Navbar.jsx          # Fixed top nav with mobile hamburger
        ├── Hero.jsx            # Typewriter animation + terminal window
        ├── Skills.jsx          # Skill cards with scroll reveal
        ├── Projects.jsx        # Project cards in terminal-window style
        ├── Contact.jsx         # Contact links + status terminal
        └── Footer.jsx          # Footer with social links
```

### Suggested scalable structure (next iteration)

If you want to scale this project cleanly, move toward:

```text
src/
  assets/              # images/icons
  components/          # reusable UI components
  sections/            # page sections (Hero, Skills, Projects, Contact)
  data/                # portfolio content (projects, skills, links)
  hooks/               # reusable hooks (e.g. useInView, useTypewriter)
  styles/              # global + section styles
  App.jsx
  main.jsx
```

This keeps content and UI separate, improves maintainability, and makes updates easier.

---

## ☁️ Deploy to Vercel (Recommended — easiest)

1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import your GitHub repo
4. Framework: **Vite** (auto-detected)
5. Click **Deploy** — done! You'll get a live URL instantly.

---

## ☁️ Deploy to Netlify

1. Push to GitHub
2. Go to [netlify.com](https://netlify.com) → **Add new site** → **Import from Git**
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Click **Deploy**

---

## ☁️ Deploy to GitHub Pages

1. In `vite.config.js`, change `base: '/'` to `base: '/your-repo-name/'`
2. Install gh-pages: `npm install --save-dev gh-pages`
3. Add to `package.json` scripts:
   ```json
   "deploy": "npm run build && gh-pages -d dist"
   ```
4. Run: `npm run deploy`

---

## ✏️ Personalisation Checklist

Before deploying, update these placeholders:

- [ ] `Contact.jsx` → update email, LinkedIn slug
- [ ] `Footer.jsx`  → update LinkedIn slug, email
- [ ] `Projects.jsx` → add live demo link for Picked Shop when available
- [ ] `vite.config.js` → set `base` to your repo name if using GitHub Pages

---

## 🎨 Tech Stack

| Layer    | Technology                     |
|----------|-------------------------------|
| UI       | React 18                      |
| Bundler  | Vite 5                        |
| Styling  | Pure CSS (CSS Variables)      |
| Fonts    | JetBrains Mono + Syne (Google)|
| Animations | CSS Keyframes + Intersection Observer |
| Deploy   | Vercel / Netlify / GitHub Pages |

---

## 📧 Submission Email Template

**Subject:** Placemein Micro-Challenge: Front-end – Anugu Pranathi Reddy

Hi,

I'm Anugu Pranathi Reddy, a B.Tech Computer Science & Engineering graduate with a strong interest in frontend development. I have hands-on experience building responsive UIs and full-stack web applications using Java EE and modern frontend technologies.

**Tech stack used:** React 18, Vite, pure CSS with CSS custom properties — no UI libraries.

**One thing I'd improve with more time:** Adding smooth page transitions between sections and a dark/light mode toggle with persisted preference via localStorage.

**Live link:** [your-deployed-url]
**GitHub repo:** [your-repo-url]

Please find my resume attached.

Best regards,
Anugu Pranathi Reddy

---

## ✅ Challenge Alignment Checklist (Placemein)

- Single-page profile with name, aspiration, and short bio
- Skills section with technology/tooling highlights
- Projects section with 2+ projects and meaningful descriptions
- Contact section with LinkedIn, GitHub, and email links
- Responsive layout for desktop and mobile
- Lightweight stack (React + Vite + CSS, no heavy UI templates)
