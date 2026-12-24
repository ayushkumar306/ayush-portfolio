# Ayush Kumar — Full Stack & AI Developer Portfolio

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-10B981?style=for-the-badge&logo=vercel&logoColor=white)](https://ayush-portfolio-six-topaz.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-ayushkumar306-18181B?style=for-the-badge&logo=github)](https://github.com/ayushkumar306)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Ayush%20Kumar-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/ayush-kumar-a74011417/)
[![LeetCode](https://img.shields.io/badge/LeetCode-ayushkumar9521-FFA116?style=for-the-badge&logo=leetcode&logoColor=black)](https://leetcode.com/u/ayushkumar9521/)

**Live Portfolio:** [https://ayush-portfolio-six-topaz.vercel.app/](https://ayush-portfolio-six-topaz.vercel.app/)

---

## Overview

A modern, high-converting developer portfolio built with **React.js (JavaScript)**, **Vite**, **Tailwind CSS**, and **Framer Motion**. Designed with a sleek dark-first aesthetic (`#0A0A0A` canvas, `#121212` surface cards, Emerald `#10B981` & Indigo `#6366F1` accents) and engineered for fast recruiter scanning, interactive system-design exploration, and full keyboard accessibility.

---

## Key Features

- **60-Second Recruiter View vs. Full Showcase:** One-click toggle in the Navbar and Hero that switches between the complete interactive portfolio and an ultra-scannable executive summary (Career Objective, Skills, Projects, Experience, `8.14 CGPA`, 6 Certifications, and direct contact/resume actions).
- **Command Palette (`Ctrl+K` / `Cmd+K`):** Keyboard-navigable quick launcher to jump to any section, copy email (`ayushkumar240696@gmail.com`) with toast feedback, preview/open the Resume PDF, launch live project demos, or open external profiles.
- **Interactive Engineering Terminal (`>_` / `~`):** Developer shell modal triggered from the Footer `>_` button or pressing `~`, supporting `help`, `whoami`, `skills`, `projects`, `experience`, `certs`, `contact`, `resume`, and `clear` with command history (`↑`/`↓`).
- **Client-Side AI Recruiter Assistant (`"Ask Ayush's Portfolio"`):** Offline, zero-API-key floating chat drawer with quick-prompt chips and structured resume Q&A powered directly by `src/data/portfolioData.js`.
- **Featured Projects & Interactive Architecture Modals:**
  - **MockHire AI — Autonomous Technical Interview Platform** ([Live Demo](https://mock-hire-ai-xi.vercel.app/) · [GitHub](https://github.com/ayushkumar306)): Explore the full pipeline (`React / Monaco → Express → PostgreSQL pgvector Hybrid RAG → Redis BullMQ → Cyclic LangGraph State Machine → Dockerode Sandboxes`) and 43 Vitest tests.
  - **FitZone — Full-Stack Gym Membership Platform** ([Live Demo](https://fitzone-chi-two.vercel.app) · [GitHub](https://github.com/ayushkumar306/Fitzone.git)): Inspect the MERN + JWT/bcrypt RBAC and Razorpay signature verification + webhook idempotency architecture.
  - Includes domain filter pills (`All`, `Agentic AI`, `Full-Stack MERN`).
- **Live GitHub Activity Widget:** Fetches real-time profile stats and latest repositories for `ayushkumar306` from the GitHub REST API with skeleton loaders and a cached fallback.
- **In-Page Resume PDF Preview & Download:** Embedded PDF viewer modal for `/resume/Ayush_Kumar_Resume.pdf` with **Open in New Tab** and **Download PDF** actions.
- **Dark / Light Mode + Print-Friendly Resume Mode:** Persistent Sun/Moon theme switcher (`localStorage`) with contrast-safe tokens and a `@media print` stylesheet for clean `Ctrl+P` exports.
- **Accessibility & Performance Polish:** Skip-to-content link, shared `useFocusTrap` hook (`Escape` close + `Tab` focus cycling) across all modals/drawers, `IntersectionObserver` section spy, Emerald-to-Indigo scroll progress bar, floating Back-to-Top pill, and `React.lazy` route/modal code-splitting.

---

## Tech Stack

- **Frontend:** React.js (JavaScript), Vite, Tailwind CSS
- **Animation & Icons:** Framer Motion, Lucide React
- **Deployment:** Vercel

---

## Project Structure

```text
ayush-portfolio/
├── public/
│   └── resume/
│       └── Ayush_Kumar_Resume.pdf
├── src/
│   ├── components/
│   │   ├── AboutEducation.jsx
│   │   ├── BackToTop.jsx
│   │   ├── CertificationsSection.jsx
│   │   ├── CommandPalette.jsx
│   │   ├── ContactFooter.jsx
│   │   ├── EngineeringTerminal.jsx
│   │   ├── ExperienceSection.jsx
│   │   ├── ExtracurricularsSection.jsx
│   │   ├── GitHubActivitySection.jsx
│   │   ├── Hero.jsx
│   │   ├── MotionPrimitives.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── RecruiterAssistant.jsx
│   │   ├── RecruiterQuickView.jsx
│   │   ├── ResumeModal.jsx
│   │   ├── ScrollProgress.jsx
│   │   └── SkillsGrid.jsx
│   ├── data/
│   │   └── portfolioData.js
│   ├── hooks/
│   │   └── useFocusTrap.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## Local Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/ayushkumar306/ayush-portfolio.git
   cd ayush-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

---

## Contact

- **Email:** [ayushkumar240696@gmail.com](mailto:ayushkumar240696@gmail.com)
- **Phone:** `+91-9521857487`
- **LinkedIn:** [linkedin.com/in/ayush-kumar-a74011417](https://www.linkedin.com/in/ayush-kumar-a74011417/)
- **GitHub:** [github.com/ayushkumar306](https://github.com/ayushkumar306)
- **LeetCode:** [leetcode.com/u/ayushkumar9521](https://leetcode.com/u/ayushkumar9521/)
