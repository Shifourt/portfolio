// ─────────────────────────────────────────────────────────────
// All site content lives here. Edit this file to update the site.
// No phone number or home address is listed anywhere on purpose:
// this is a public site — city and country only.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Shifat Hossain",
  role: "Full Stack Developer",
  location: "Shariatpur, Dhaka, Bangladesh",
  email: "shifatwhere@gmail.com",
  github: "https://github.com/Shifourt",
  linkedin: "https://www.linkedin.com/in/shifathere",
  liveUrl: "https://shifathossain.vercel.app",
  tagline:
    "Full stack developer building fast, smooth web apps with React, TypeScript, Tailwind and Django.",
  availability: "Open to remote full stack roles",
};

export const about = {
  paragraphs: [
    "I'm a full stack developer from Bangladesh who cares about speed, polish and the small details that make a website feel alive.",
    "I built a complete learning-management platform end to end — frontend and backend — and I'm now looking for remote full stack roles where I can keep building fast, smooth products.",
  ],
  facts: [
    { label: "Location", value: "Shariatpur, Dhaka, Bangladesh" },
    { label: "Focus", value: "Frontend · React · TypeScript" },
    { label: "English", value: "IELTS 7.0 (Academic)" },
    { label: "Status", value: "Open to remote full stack roles" },
  ],
};

export const skillGroups = [
  {
    title: "Frontend",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Vite",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "Framer Motion",
      "TanStack Query",
      "Zustand",
    ],
  },
  {
    title: "Backend — secondary",
    skills: [
      "Django",
      "Django REST Framework",
      "PostgreSQL",
      "Redis",
      "REST APIs",
    ],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Nginx", "Linux VPS"],
  },
];

export const experience = [
  {
    role: "Junior Web Developer",
    type: "Contract",
    company: "GradLeap",
    period: "Dec 2025 – May 2026",
    location: "Dhaka, Bangladesh",
    points: [
      "Built the complete GradLeap LMS end to end — frontend and backend.",
      "Course marketplace, live batches, books and a My Learning dashboard.",
      "Auth, dashboards and REST APIs for the whole platform.",
    ],
  },
];

export type Project = {
  title: string;
  /** Short mono label shown under the title, e.g. "Full-stack · LMS". */
  category: string;
  description: string;
  tags: string[];
  /** Preview screenshot under /public, e.g. "/projects/gradleap-lms.webp". */
  image: string;
  /** Optional demo video under /public — shows a Demo button in the preview frame. */
  video?: string;
  /** Bare domain shown in the preview's browser bar. */
  domain: string;
  featured?: boolean;
  privateRepo?: boolean;
  link?: string;
  github?: string;
  /** Outcome/scale chips shown on featured cards, e.g. { value: "336", label: "commits" }. */
  metrics?: { value: string; label: string }[];
  /** Internal case-study route, e.g. "/case-study/gradleap". */
  caseStudy?: string;
};

export const projects: Project[] = [
  {
    title: "GradLeap LMS",
    category: "Full-stack · Learning platform",
    description:
      "Course marketplace, live batches, books and a My Learning dashboard. I built it end to end — the React frontend and the Django backend.",
    tags: ["React 19", "TypeScript", "Tailwind CSS", "Django 5", "PostgreSQL", "Redis"],
    image: "/projects/gradleap-lms.webp",
    domain: "gradleap.org",
    featured: true,
    github: "https://github.com/Shifourt/Gradleap-Website",
    caseStudy: "/case-study/gradleap",
    metrics: [
      { value: "336", label: "commits" },
      { value: "184", label: "React components" },
      { value: "51", label: "API endpoints" },
      { value: "32", label: "data models" },
    ],
  },
  {
    title: "A Class Education & Consultancy",
    category: "Client website · Study abroad",
    description:
      "Study and work-abroad consultancy site built at GradLeap: country and course directories with detail pages, consultation booking and lead forms.",
    tags: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "React Router", "Django"],
    image: "/projects/a-class.webp",
    domain: "aclasseducationconsultancy.com",
    featured: true,
    privateRepo: true,
    link: "https://aclasseducationconsultancy.com/",
    metrics: [
      { value: "2", label: "country directories" },
      { value: "5", label: "course pages" },
      { value: "4", label: "office locations" },
      { value: "Live", label: "client website" },
    ],
  },
  // ── Real projects — live on Vercel, code on GitHub. ────────────────
  {
    title: "Task Board",
    category: "Web app · Productivity",
    description:
      "A task board to plan work. Drag tasks between To Do, Doing and Done, filter by priority, search, and everything is saved in your browser.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Drag & Drop", "localStorage"],
    image: "/projects/task-board.webp",
    domain: "task-board-one-mauve.vercel.app",
    link: "https://task-board-one-mauve.vercel.app/",
    github: "https://github.com/Shifourt/task-board",
  },
  {
    title: "Weather Dashboard",
    category: "Web app · Live data",
    description:
      "Search any city for the current weather, today's hourly temperatures and the 7-day forecast. Live data from Open-Meteo — no API key needed.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "TanStack Query", "Open-Meteo"],
    image: "/projects/weather-dashboard.webp",
    domain: "weather-dashboard-pi-lac.vercel.app",
    link: "https://weather-dashboard-pi-lac.vercel.app/",
    github: "https://github.com/Shifourt/weather-dashboard",
  },
  {
    title: "Mini Shop",
    category: "eCommerce demo · Storefront",
    description:
      "A small storefront demo. Browse 14 products, search, filter by category, sort by price, and manage a cart that remembers your items.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Zustand"],
    image: "/projects/mini-shop.webp",
    domain: "mini-shop-amber.vercel.app",
    link: "https://mini-shop-amber.vercel.app/",
    github: "https://github.com/Shifourt/mini-shop",
  },
];

export const education = [
  {
    title: "Bachelor's in Management (Honours)",
    school: "National University | Bangladesh",
    period: "2022 – Present",
    detail: "Management",
  },
  {
    title: "HSC — Business Studies",
    school: "Arambag High School and College, Dhaka",
    period: "2021",
    detail: "GPA 4.42 / 5.00",
  },
  {
    title: "SSC — Business Studies",
    school: "Motijheel Model School and College, Dhaka",
    period: "2019",
    detail: "GPA 3.89 / 5.00",
  },
];

export const certification = {
  title: "IELTS Academic",
  result: "Overall Band 7.0",
  bands: [
    { label: "Listening", value: "8.5" },
    { label: "Reading", value: "6.5" },
    { label: "Writing", value: "6.0" },
    { label: "Speaking", value: "6.5" },
  ],
  date: "November 2026",
};

export const languages = [
  { name: "Bengali", level: "Native" },
  { name: "English", level: "IELTS 7.0" },
  { name: "Hindi", level: "Conversational (spoken only)" },
  { name: "Urdu", level: "Conversational (spoken only)" },
];

export const marqueeItems = [
  "React",
  "TypeScript",
  "Next.js",
  "Tailwind CSS",
  "Framer Motion",
  "Vite",
  "Django",
  "PostgreSQL",
];
