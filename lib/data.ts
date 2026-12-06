// ─────────────────────────────────────────────────────────────
// All site content lives here. Edit this file to update the site.
// No phone number or home address is listed anywhere on purpose:
// this is a public site — city and country only.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Shifat Hossain",
  role: "Frontend Developer",
  location: "Shariatpur, Dhaka, Bangladesh",
  email: "shifatwhere@gmail.com",
  github: "https://github.com/Shifourt",
  linkedin: "https://www.linkedin.com/in/shif4t",
  liveUrl: "https://shifathossain.vercel.app",
  tagline:
    "Frontend developer building fast, smooth web apps with React, TypeScript and Tailwind.",
  availability: "Open to remote frontend roles",
};

export const about = {
  paragraphs: [
    "I'm a frontend developer from Bangladesh who cares about speed, polish and the small details that make a website feel alive.",
    "I built a complete learning-management platform end to end — frontend and backend — and I'm now looking for remote frontend roles where I can keep building fast, smooth products.",
  ],
  facts: [
    { label: "Location", value: "Shariatpur, Dhaka, Bangladesh" },
    { label: "Focus", value: "Frontend · React · TypeScript" },
    { label: "English", value: "IELTS 7.0 (Academic)" },
    { label: "Status", value: "Open to remote frontend roles" },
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
  description: string;
  tags: string[];
  featured?: boolean;
  privateRepo?: boolean;
  link?: string;
};

export const projects: Project[] = [
  {
    title: "GradLeap LMS",
    description:
      "A full-stack learning platform: course marketplace, live batches, books and a My Learning dashboard. I built it end to end — the React frontend and the Django backend.",
    tags: [
      "React 19",
      "Vite",
      "TypeScript",
      "TanStack Query",
      "Zustand",
      "Framer Motion",
      "Tailwind CSS",
      "Django 5",
      "DRF",
      "PostgreSQL",
      "Redis",
    ],
    featured: true,
    privateRepo: true,
  },
  // ── Sample projects below — dummy data for the portfolio.
  //    Swap them with real work when it's ready. ────────────────
  {
    title: "ShopSphere",
    description:
      "Multi-vendor e-commerce dashboard with live orders, product management and sales analytics for sellers.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Stripe", "PostgreSQL"],
    link: "#",
  },
  {
    title: "Pulseboard",
    description:
      "Real-time analytics dashboard that turns raw product data into live charts, funnels and alerts.",
    tags: [
      "React",
      "TypeScript",
      "TanStack Query",
      "WebSockets",
      "Tailwind CSS",
    ],
    link: "#",
  },
  {
    title: "Ping",
    description:
      "A fast real-time chat app with rooms, typing indicators, file sharing and a clean, quiet interface.",
    tags: ["React", "Zustand", "WebSockets", "Tailwind CSS", "Node.js"],
    link: "#",
  },
];

export const education = [
  {
    title: "Bachelor's in Management (Honours)",
    school: "Habibullah Bahar University College",
    period: "2022 – 2025",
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
  { name: "Hindi", level: "Proficient" },
  { name: "Urdu", level: "Proficient" },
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
