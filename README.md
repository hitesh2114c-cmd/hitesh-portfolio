# Hitesh M — Developer Portfolio

Personal developer portfolio website for **Hitesh M**, a B.Tech Computer Science & Engineering (AI & ML) undergraduate at **REVA University, Bengaluru**, showcasing full-stack, backend, and cross-platform engineering work.

## Overview & Features

- **Navigation (`Navbar`)**: Sticky header with active-section scroll tracking and a responsive mobile navigation menu.
- **Introduction (`HeroSection`)**: Role summary, primary CTAs (`View Projects`, `View Resume`), developer workspace visual, and a 4-column highlights strip (REVA University, SIH 2026, NPTEL 94% assignment score, and 4 featured systems).
- **Education & Recognition (`EducationSection`)**: Academic details (B.Tech CSE AI & ML, Class of 2029), core coursework focus areas, key achievements (Smart India Hackathon 2026, NPTEL Coursework Excellence), and IBM SkillsBuild certifications.
- **Technical Skills (`SkillsSection`)**: Interactive category filtering across Programming, Frontend & Cross-Platform, Backend & Cloud, Databases, and Tools & Deployment.
- **Featured Projects (`ProjectsSection`)**: Category filter tabs (`All Projects`, `Full-Stack`, `Frontend`, `Cross-Platform`) and an architecture detail modal for each project:
  - **Campus Connect** — Real-time university collaboration platform (`Flutter`, `Python`, `FastAPI`, `PostgreSQL`, `WebSockets`)
  - **Cadence Task Manager** — Responsive CRUD task dashboard with `localStorage` persistence (`React`, `TypeScript`, `Tailwind CSS`)
  - **Car Repair Booking System** — Dual-portal vehicle service platform with live appointment tracking (`React`, `Vite`, `Supabase`, `Vercel`)
  - **College Attendance Management App** — Unified Web, Android, and Desktop attendance platform (`React`, `Supabase`, `Capacitor`, `Electron`)
- **Resume Preview (`ResumeSection`)**: Structured on-page curriculum vitae with print-specific A4 styling (`@media print`) and one-click print/PDF export.
- **Contact (`ContactSection`)**: Direct links (Email, GitHub, LinkedIn, Location), one-click email copy, and a validated `mailto:` message composer.

## Tech Stack

- **Frontend:** React 19, TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Build Tooling:** Vite 8 (`@vitejs/plugin-react`)
- **Icons:** Lucide React (`lucide-react`)
- **Typography:** Bricolage Grotesque, Plus Jakarta Sans, JetBrains Mono (via Google Fonts)

## Project Structure

```text
hitesh-portfolio/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── index.css
    ├── assets/images/          # Hero and project preview images
    ├── data/portfolioData.ts   # Profile, education, skills, projects, certifications, achievements
    └── components/
        ├── Navbar.tsx
        ├── HeroSection.tsx
        ├── EducationSection.tsx
        ├── SkillsSection.tsx
        ├── ProjectsSection.tsx
        ├── ResumeSection.tsx
        └── ContactSection.tsx
```

## Getting Started

### Prerequisites

- Node.js (v18+ recommended) and npm

### Installation & Scripts

```bash
# Install dependencies
npm install

# Start local development server (http://localhost:3000)
npm run dev

# Run TypeScript type check
npm run lint

# Build for production (outputs to dist/)
npm run build

# Preview production build locally
npm run preview
```

## Contact

- **Email:** [hitesh2114c@gmail.com](mailto:hitesh2114c@gmail.com)
- **GitHub:** [github.com/hitesh2114c-cmd](https://github.com/hitesh2114c-cmd)
- **LinkedIn:** [linkedin.com/in/hitesh-m-2b8464384](https://www.linkedin.com/in/hitesh-m-2b8464384/)
