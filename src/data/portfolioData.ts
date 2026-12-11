import projectThreatIntelImg from '../assets/images/project_threat_intel.png';

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Full-Stack' | 'Frontend' | 'Cross-Platform';
  summary: string;
  architectureDetail: string;
  techStack: string[];
  githubUrl: string;
  image: string;
  imageAlt: string;
  highlights: string[];
}

export interface SkillCategory {
  id: string;
  label: string;
  description: string;
  skills: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  focus: string;
}

export interface AchievementItem {
  title: string;
  event: string;
  metric: string;
  detail: string;
}

export const PROFILE = {
  name: 'Hitesh M',
  role: 'B.Tech CSE (AI & ML) Student | Full-Stack & Backend Developer',
  tagline:
    'Undergraduate Computer Science (AI & ML) student at REVA University, Bengaluru, building scalable backend systems, real-time applications, and full-stack web/mobile platforms.',
  location: 'Bengaluru, India',
  email: 'hitesh2114c@gmail.com',
  githubUrl: 'https://github.com/hitesh2114c-cmd',
  linkedinUrl: 'https://www.linkedin.com/in/hitesh-m-2b8464384/',
  heroImage: '/src/assets/images/hitesh_profile.jpg',
};

export const EDUCATION = {
  degree: 'B.Tech in Computer Science & Engineering (AI & ML)',
  institution: 'REVA University, Bengaluru',
  expectedGraduation: '2029',
  srn: 'R25EA091',
  focusAreas: [
    'Data Structures & Algorithms',
    'Object-Oriented Systems',
    'Database Management Systems',
    'Artificial Intelligence & Machine Learning Foundations',
  ],
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Python for Data Science',
    issuer: 'IBM SkillsBuild',
    focus: 'Foundational Python workflows, NumPy structures, and data manipulation pipelines.',
  },
  {
    title: 'Data Analysis with Python',
    issuer: 'IBM SkillsBuild',
    focus: 'Exploratory analysis, Pandas dataframe modeling, and statistical validation.',
  },
  {
    title: 'Data Visualization with Python',
    issuer: 'IBM SkillsBuild',
    focus: 'Analytical plotting, multi-dimensional visual encoding, and insight presentation.',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'Smart India Hackathon (SIH) 2026 Participant',
    event: 'Sovereign On-Premise Agentic AI Workbench',
    metric: 'SIH 2026',
    detail:
      'Engineered an air-gapped, privacy-preserving agentic AI workflow tailored for secure on-premise institutional deployments.',
  },
  {
    title: 'NPTEL Coursework Excellence',
    event: 'National Programme on Technology Enhanced Learning',
    metric: '94% Assignment Score',
    detail:
      'Achieved a 94% cumulative assignment score across rigorous algorithmic and computer science coursework.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    label: 'Programming',
    description: 'Core systems, scripting, typed application logic, and relational querying.',
    skills: ['C', 'Python', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    id: 'frontend',
    label: 'Frontend & Cross-Platform',
    description: 'Responsive web interfaces, mobile runtimes, and native desktop wrappers.',
    skills: [
      'HTML',
      'CSS',
      'React.js',
      'Vite',
      'Tailwind CSS',
      'Flutter',
      'Capacitor',
      'Electron',
    ],
  },
  {
    id: 'backend',
    label: 'Backend & Cloud',
    description: 'Low-latency APIs, bi-directional sockets, and managed cloud backends.',
    skills: ['FastAPI', 'REST APIs', 'WebSockets', 'Supabase'],
  },
  {
    id: 'databases',
    label: 'Databases',
    description: 'Schema normalization, indexing, and transactional integrity.',
    skills: ['PostgreSQL', 'MySQL'],
  },
  {
    id: 'tools',
    label: 'Tools & Deployment',
    description: 'Version control, API verification, and production edge hosting.',
    skills: ['Git', 'GitHub', 'Postman', 'Vercel', 'VS Code'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'digital-threat-intelligence-platform',
    title: 'Digital Threat Intelligence Platform',
    category: 'Full-Stack',
    summary:
      'Cyber threat inspection platform for analyzing suspicious messages, links, emails, QR payloads, files, and payment requests with explainable risk scoring.',
    architectureDetail:
      'Built on a zero-dependency Python standard-library HTTP backend and SQLite database (/api/investigations), paired with a static HTML/CSS/JS frontend that automatically falls back to localStorage for serverless deployments.',
    techStack: ['Python', 'SQLite', 'HTML', 'CSS', 'JavaScript', 'REST API'],
    githubUrl: 'https://github.com/hitesh2114c-cmd/digital-threat-intelligence-platform',
    image: projectThreatIntelImg,
    imageAlt: 'Digital Threat Intelligence Platform interface showing heuristic indicator extraction, risk score, and incident response steps',
    highlights: [
      'Explainable heuristic engine extracting URLs, domains, emails, phone numbers, and UPI IDs with matched risk reasons',
      'Zero-dependency Python http.server + SQLite backend with automatic localStorage fallback on static hosts',
      'Guided incident response planner generating tailored recovery steps and managing up to 60 saved investigations',
    ],
  },
  {
    id: 'campus-connect',
    title: 'Campus Connect',
    category: 'Full-Stack',
    summary:
      'AI-powered university collaboration platform with real-time WebSocket chat, nearby student discovery, and interest-based matching.',
    architectureDetail:
      'Built on an asynchronous FastAPI service layer paired with PostgreSQL for relational matching profiles and persistent WebSocket channels for low-latency peer messaging across campus.',
    techStack: ['Flutter', 'Python', 'FastAPI', 'PostgreSQL', 'WebSockets'],
    githubUrl: 'https://github.com/hitesh2114c-cmd',
    image: '/src/assets/images/project_campus_connect_1796397797658.jpg',
    imageAlt: 'Campus Connect mobile and tablet interface showing real-time student chat and campus map grid',
    highlights: [
      'Bi-directional WebSocket rooms for instant study group messaging',
      'Interest-vector matching & proximity-aware student discovery',
      'Cross-platform Flutter client backed by FastAPI + PostgreSQL',
    ],
  },
  {
    id: 'cadence-task-manager',
    title: 'Cadence Task Manager',
    category: 'Frontend',
    summary:
      'Responsive CRUD task management dashboard with priority/category filters, completion tracking, and localStorage persistence.',
    architectureDetail:
      'Deterministic client-side state engine written in strict TypeScript with instant priority segmentation, category indexing, and zero-latency localStorage synchronization.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
    githubUrl: 'https://github.com/hitesh2114c-cmd',
    image: '/src/assets/images/project_cadence_tasks_1796397798588.jpg',
    imageAlt: 'Cadence Task Manager web application showing categorized task columns and progress indicators',
    highlights: [
      'Full CRUD lifecycle with instant priority & category filtering',
      'Real-time completion rate analytics and progress summaries',
      'Automatic localStorage persistence across browser sessions',
    ],
  },
  {
    id: 'car-repair-booking',
    title: 'Car Repair Booking System',
    category: 'Full-Stack',
    summary:
      'Full-stack vehicle service platform with separate customer and owner portals and live appointment tracking.',
    architectureDetail:
      'Dual-portal architecture powered by Supabase Auth and Row-Level Security, isolating customer booking workflows from workshop owner bay scheduling and live repair status updates.',
    techStack: ['React', 'Vite', 'Supabase', 'Vercel'],
    githubUrl: 'https://github.com/hitesh2114c-cmd',
    image: '/src/assets/images/project_car_repair_1796397798472.jpg',
    imageAlt: 'Car Repair Booking System desktop and tablet portals showing vehicle diagnostic scheduling',
    highlights: [
      'Dedicated customer booking flow and workshop owner management console',
      'Live appointment status tracking from intake to service completion',
      'Deployed on Vercel with Supabase backend & relational schema',
    ],
  },
  {
    id: 'college-attendance-app',
    title: 'College Attendance Management App',
    category: 'Cross-Platform',
    summary:
      'Cross-platform Web, Android, and Desktop attendance system with role-based logins and time-locked windows.',
    architectureDetail:
      'Single React codebase compiled seamlessly to Web, Android via Capacitor, and Desktop via Electron, enforcing server-validated time-locked attendance windows and faculty/student RBAC.',
    techStack: ['React', 'Supabase', 'Capacitor', 'Electron'],
    githubUrl: 'https://github.com/hitesh2114c-cmd',
    image: '/src/assets/images/project_college_attendance_1796397798885.jpg',
    imageAlt: 'College Attendance Management App running simultaneously on desktop, Android smartphone, and tablet',
    highlights: [
      'Unified Web, Android (Capacitor), and Desktop (Electron) distribution',
      'Role-based access control for administrators, faculty, and students',
      'Time-locked attendance submission windows to prevent proxy entries',
    ],
  },
];
