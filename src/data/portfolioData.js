/**
 * Centralized Portfolio Data for Ayush Kumar
 * ------------------------------------------------------------
 * Populated with Ayush Kumar's resume details.
 */

export const personalInfo = {
  name: 'Ayush Kumar',
  shortLogo: 'AK',
  role: 'Full Stack & AI Developer',
  headline: "Hi, I'm Ayush Kumar.",
  subheadline:
    'Full Stack & AI Developer building scalable MERN applications and Agentic AI systems with LLMs, RAG, and LangGraph.',
  location: 'Jaipur, Rajasthan, India',
  availability: 'Full Stack & AI Developer · Open to Opportunities',
  phone: '+91-9521857487',
  email: 'ayushkumar240696@gmail.com',
  resumeUrl: '/resume/Ayush_Kumar_Resume.pdf',
  resumeFileName: 'Ayush_Kumar_Resume.pdf',
  socials: [
    {
      label: 'GitHub',
      handle: '@ayushkumar306',
      url: 'https://github.com/ayushkumar306',
      icon: 'Github',
    },
    {
      label: 'LinkedIn',
      handle: 'in/ayush-kumar-a74011417',
      url: 'https://www.linkedin.com/in/ayush-kumar-a74011417/',
      icon: 'Linkedin',
    },
    {
      label: 'LeetCode',
      handle: 'u/ayushkumar9521',
      url: 'https://leetcode.com/u/ayushkumar9521/',
      icon: 'Code2',
    },
    {
      label: 'Email',
      handle: 'ayushkumar240696@gmail.com',
      url: 'mailto:ayushkumar240696@gmail.com',
      icon: 'Mail',
    },
  ],
};

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export const heroData = {
  statusBadge: 'Open to Full Stack & AI Engineering Roles',
  terminalSnippet: {
    fileName: 'profile.json',
    command: 'cat profile.json',
    jsonProfile: {
      name: 'Ayush Kumar',
      role: 'Full Stack & AI Developer',
      university: 'JECRC University',
      cgpa: '8.14',
      core: 'MERN + Agentic AI',
      focus: 'Scalable Systems',
      stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'LangGraph', 'pgvector'],
      location: 'Jaipur, India',
    },
  },
  metrics: [
    { value: '8.14', label: 'B.Tech CSE CGPA', detail: 'JECRC University (2024–Present)' },
    { value: '43', label: 'Vitest Suite', detail: 'CI automated on MockHire AI' },
    { value: '6', label: 'Certifications', detail: 'Google Cloud, IBM, Udemy, 3Skill' },
    { value: '10k+', label: 'Fest Operations', detail: 'JU Rhythm 2025 Coordinator' },
  ],
};

export const aboutData = {
  eyebrow: '01 // About & Education',
  title: 'Combining MERN stack engineering with Agentic AI workflows.',
  paragraphs: [
    'Full Stack & AI Developer with hands-on experience building web applications using React.js, Node.js, Express.js, and MongoDB alongside AI systems powered by LLMs, RAG (pgvector), and LangGraph.',
    'Strong foundation in MERN Stack Development, REST APIs, and Agentic AI workflows through internships and real-world projects. Seeking to contribute to scalable, AI-driven software products while continuously improving engineering and problem-solving skills.',
  ],
  principles: [
    {
      title: 'Full-Stack MERN & REST Craft',
      description: 'End-to-end delivery from responsive React.js interfaces to Express.js APIs, JWT auth, and database persistence.',
    },
    {
      title: 'Agentic AI & Hybrid Retrieval',
      description: 'Building structured LLM workflows with LangGraph state machines, pgvector RAG, and human-in-the-loop gates.',
    },
    {
      title: 'Automated Testing & Containers',
      description: 'Shipping isolated execution environments with Docker and continuous verification via GitHub Actions and Vitest.',
    },
  ],
  education: [
    {
      degree: 'B.Tech in Computer Science Engineering',
      institution: 'JECRC University',
      location: 'Jaipur, Rajasthan, India',
      period: '2024 – Present',
      score: 'CGPA: 8.14',
      highlights: [
        'Core CS Foundations: DSA, OOPS, DBMS, Operating System, and Computer Networks.',
        'Active technical contributor: Core Team Member at AI & ML Community and Event Lead at JU Rhythm Tech Fest.',
      ],
    },
  ],
};

export const skillCategories = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Systems, scripting & query languages',
    icon: 'Code2',
    accent: 'emerald',
    colSpan: 'lg:col-span-2',
    skills: ['JavaScript', 'Python', 'Java', 'C++', 'SQL'],
  },
  {
    id: 'dev-ai',
    title: 'Development & AI',
    subtitle: 'Full-stack frameworks & agentic AI workflows',
    icon: 'Cpu',
    accent: 'indigo',
    colSpan: 'lg:col-span-4',
    skills: ['React.js', 'Node.js', 'Express.js', 'LLMs', 'RAG', 'LangGraph'],
  },
  {
    id: 'devops-tools',
    title: 'DevOps & Tools',
    subtitle: 'Containers, CI/CD & API workflows',
    icon: 'Terminal',
    accent: 'indigo',
    colSpan: 'lg:col-span-2',
    skills: ['Docker', 'GitHub Actions', 'Git', 'Postman'],
  },
  {
    id: 'databases-auth',
    title: 'Databases & Auth',
    subtitle: 'Relational, NoSQL, vector & session layers',
    icon: 'Database',
    accent: 'emerald',
    colSpan: 'lg:col-span-2',
    skills: ['PostgreSQL (pgvector)', 'MongoDB', 'Redis', 'JWT'],
  },
  {
    id: 'core-cs',
    title: 'Core CS',
    subtitle: 'Computer science fundamentals',
    icon: 'Layers',
    accent: 'emerald',
    colSpan: 'lg:col-span-2',
    skills: ['DSA', 'OOPS', 'DBMS', 'Operating System', 'Computer Networks'],
  },
];

export const projectsData = [
  {
    id: 'mockhire-ai',
    title: 'MockHire AI – Autonomous Technical Interview Platform',
    tagline: 'Agentic Interview Orchestration & Sandboxed Code Evaluation',
    category: 'Agentic AI / System Architecture',
    year: 'Nov 2026 – Dec 2026',
    status: '43 Vitest Tests · CI/CD',
    summary:
      'An autonomous full-stack technical interview platform combining a cyclic LangGraph state machine, Hybrid RAG (RRF) on PostgreSQL pgvector, live SSE telemetry, HITL review gates, and isolated Dockerode code execution sandboxes.',
    metrics: [
      { label: 'Sandboxes', value: 'Py 3.12 / C++20 / Java 21' },
      { label: 'Test Suite', value: '43 Vitest Tests' },
      { label: 'Scoring', value: '5-Axis SVG Scorecard' },
    ],
    techStack: [
      'React',
      'Express.js',
      'PostgreSQL (pgvector)',
      'Redis BullMQ',
      'LangGraph',
      'Hybrid RAG',
      'Dockerode',
      'GitHub Actions',
      'Vitest',
    ],
    highlights: [
      'Architected a full-stack AI interview platform using React, Express, PostgreSQL (pgvector), Redis BullMQ, and a cyclic LangGraph state machine with Hybrid RAG (RRF), live SSE telemetry, and HITL review gates for adaptive 5-axis SVG scorecards.',
      'Built isolated multi-language code sandboxes (Python 3.12, C++20, Java 21) via Dockerode, secured candidate profiles with JWT/scrypt auth, and automated deployment via GitHub Actions (43 Vitest tests).',
    ],
    githubUrl: 'https://github.com/ayushkumar306',
    liveUrl: '#',
    architecture: {
      summary:
        'React UI (SSE + SVG Scorecard) <-> Express API (JWT/scrypt) -> Redis BullMQ -> LangGraph State Machine + Hybrid RAG (pgvector) + Dockerode Sandboxes',
      nodes: [
        {
          id: 'client',
          label: 'React Control UI',
          layer: 'Frontend',
          protocol: 'SSE Telemetry · SVG',
          detail:
            'Streams live interview state over Server-Sent Events and renders adaptive 5-axis SVG scorecards with Human-in-the-Loop (HITL) review gates.',
        },
        {
          id: 'api',
          label: 'Express.js API',
          layer: 'Backend & Auth',
          protocol: 'REST · JWT / scrypt',
          detail:
            'Manages authenticated candidate profiles with scrypt password hashing, JWT tokens, and job dispatch into Redis BullMQ.',
        },
        {
          id: 'agent',
          label: 'LangGraph + Hybrid RAG',
          layer: 'Agentic AI Core',
          protocol: 'Cyclic State · RRF',
          detail:
            'Orchestrates adaptive interview turns using a cyclic LangGraph state machine backed by Reciprocal Rank Fusion (RRF) Hybrid RAG on PostgreSQL (pgvector).',
        },
        {
          id: 'sandbox',
          label: 'Dockerode Sandboxes',
          layer: 'Code Execution',
          protocol: 'Isolated Containers',
          detail:
            'Executes candidate code inside isolated Python 3.12, C++20, and Java 21 Docker containers managed programmatically via Dockerode.',
        },
      ],
      decisions: [
        'Paired PostgreSQL (pgvector) Hybrid RAG with Reciprocal Rank Fusion (RRF) to ground technical follow-up questions across semantic and keyword signals.',
        'Decoupled long-running AI evaluation and container execution via Redis BullMQ while streaming progress back to React over SSE.',
      ],
    },
  },
  {
    id: 'fitzone',
    title: 'FitZone – Full-Stack Gym Membership Platform',
    tagline: 'Role-Based Member Portal & Verified Razorpay Checkout',
    category: 'Full-Stack MERN / Payments',
    year: 'Sep 2026 – Oct 2026',
    status: 'Live on Vercel',
    summary:
      'A responsive MERN gym membership and operations platform featuring role-based dashboards, verified Razorpay checkout with webhook idempotency, and automated membership scheduling.',
    metrics: [
      { label: 'Payments', value: 'Razorpay Verified' },
      { label: 'Auth', value: 'JWT / bcrypt RBAC' },
      { label: 'Deployment', value: 'Live Production' },
    ],
    techStack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT',
      'Razorpay',
    ],
    highlights: [
      'Developed a responsive MERN platform with JWT/bcrypt role-based auth, member dashboards (validity tracking, history, renewals), and an admin panel for managing users, plans, payments, and contact queries.',
      'Implemented secure Razorpay payment processing with backend signature verification, webhook idempotency, and automated membership scheduling to prevent overlapping or unverified activations.',
    ],
    githubUrl: 'https://github.com/ayushkumar306/Fitzone.git',
    liveUrl: 'https://fitzone-chi-two.vercel.app',
    architecture: {
      summary:
        'React.js Member & Admin Portals -> Express.js + JWT/bcrypt RBAC -> Razorpay Signature & Webhook Verifier -> MongoDB Membership Scheduler',
      nodes: [
        {
          id: 'ui',
          label: 'React.js Portals',
          layer: 'Member & Admin UI',
          protocol: 'Responsive SPA',
          detail:
            'Provides member dashboards (validity tracking, history, renewals) alongside an admin panel for users, plans, payments, and contact queries.',
        },
        {
          id: 'auth',
          label: 'Express.js RBAC API',
          layer: 'API & Security',
          protocol: 'JWT · bcrypt',
          detail:
            'Enforces role-based access control between members and administrators using JWT sessions and bcrypt credential hashing.',
        },
        {
          id: 'payments',
          label: 'Razorpay Verifier',
          layer: 'Payment Integrity',
          protocol: 'Signature + Idempotency',
          detail:
            'Validates Razorpay payment signatures on the backend and enforces webhook idempotency before confirming any plan activation.',
        },
        {
          id: 'scheduler',
          label: 'MongoDB Scheduler',
          layer: 'Persistence',
          protocol: 'Non-Overlapping Rules',
          detail:
            'Persists users, plans, and payment records while automating renewal scheduling to prevent overlapping or unverified activations.',
        },
      ],
      decisions: [
        'Verified Razorpay signatures server-side and enforced idempotent webhook handling so duplicate network events cannot double-activate memberships.',
        'Automated membership start/end date scheduling in the backend to eliminate overlapping active plans during renewals.',
      ],
    },
  },
];

export const experienceData = [
  {
    id: 'exp-1',
    role: 'AI/ML Intern',
    organization: '3Skill',
    location: 'Remote',
    period: 'May 2026 – July 2026',
    type: 'Internship',
    summary:
      'Built and evaluated ML models using Pandas, NumPy, and Scikit-learn, integrating workflows with the MERN stack.',
    highlights: [],
    techStack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'MongoDB', 'Express.js', 'React.js', 'Node.js'],
  },
  {
    id: 'pos-1',
    role: 'Event Coordinator – Paintball Arena, JU Rhythm 2025',
    organization: 'JECRC University',
    location: 'Jaipur, India (On-Site)',
    period: '2025',
    type: 'Leadership',
    impactBadge: '10,000+ Attendees',
    summary:
      'Led on-ground operations and logistics for the Paintball Arena at JU Rhythm 2025, managing crowd flow and participant safety for a 10,000+ attendee tech fest while coordinating volunteer teams, equipment, and scheduled game slots.',
    highlights: [],
    techStack: ['10,000+ Crowd Ops', 'Safety & Logistics', 'Volunteer Coordination', 'Slot Scheduling'],
  },
];

export const certificationsDriveUrl =
  'https://drive.google.com/drive/folders/1Yn4syAPLJ4FmfAA1vD-2qrdKCyssay09';

export const certificationsData = [
  {
    id: 'cert-1',
    title: 'Google Cloud Engineering Certificate',
    issuer: 'Google Cloud',
    date: 'Nov 13, 2026',
  },
  {
    id: 'cert-2',
    title: 'Full Stack AI Engineer: Generative AI and LLMs',
    issuer: 'Udemy',
    date: 'Oct 10, 2026',
  },
  {
    id: 'cert-3',
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'IBM',
    date: 'Oct 6, 2026',
  },
  {
    id: 'cert-4',
    title: 'Object-Oriented Programming',
    issuer: 'Udemy',
    date: 'Oct 6, 2026',
  },
  {
    id: 'cert-5',
    title: 'AI & ML Internship Certificate',
    issuer: '3Skill',
    date: 'May 5, 2026',
  },
  {
    id: 'cert-6',
    title: 'GenAI-Powered Analytics Job Simulation',
    issuer: 'Forage-Tata',
    date: 'Mar 2, 2026',
  },
];

export const extracurricularsData = [
  {
    id: 'extra-1',
    title: 'Event Lead – JU Rhythm Tech Fest, JECRC University',
    meta: '2026',
    badge: 'Leadership',
  },
  {
    id: 'extra-2',
    title: 'Core Team Member – AI & ML Community, JECRC University',
    meta: '2026',
    badge: 'Community',
  },
  {
    id: 'extra-3',
    title: 'Participant – Smart India Hackathon (SIH)',
    meta: '2025',
    badge: 'Hackathon',
  },
];

export const contactData = {
  eyebrow: '07 // Get In Touch',
  title: "Let's build something scalable together",
  description:
    'Open to Full Stack & AI Developer internships, full-time roles, and collaborative engineering builds. Reach out directly via email, phone, or any of the profiles below.',
  responseSla: 'Jaipur, Rajasthan, India · Typically responds within 24 hours',
  footerNote: '© 2026 Ayush Kumar. Built with React & Tailwind CSS.',
};
