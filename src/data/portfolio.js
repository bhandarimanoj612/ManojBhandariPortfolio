export const profile = {
  name: "Manoj Bhandari",
  role: "Full-stack developer",
  location: "Scotland, United Kingdom",
  intro: "I build reliable digital products — from expressive interfaces to the systems that power them.",
  email: "bhandarimanoj612@gmail.com",
  github: "https://github.com/bhandarimanoj612",
  linkedin: "https://linkedin.com/in/manoj-bhandari-532864276/",
  portfolio: "https://manojbhandari.vercel.app/",
  education: "MSc Information Technology with Web Development",
  university: "University of the West of Scotland"
};

export const experience = [
  {
    period: "2023 — 2025",
    role: "Frontend Developer",
    company: "Sitoula Tech Solution",
    detail: "Contributed to restaurant-management software, building and refining responsive product interfaces and customer-facing workflows.",
    stack: ["JavaScript", "React", "React Native", "TypeScript"]
  },
  {
    period: "Jun — Aug 2023",
    role: "Frontend Developer Intern",
    company: "PL Multimedia",
    detail: "Built frontend features for a digital news platform, working with React and reusable interface components.",
    stack: ["React", "JavaScript", "CSS"]
  }
];

export const skills = [
  { name: "JavaScript", group: "Core language", level: "Primary" },
  { name: "Java", group: "Core language", level: "Primary" },
  { name: "React", group: "Frontend", level: "Core" },
  { name: "Spring Boot", group: "Backend", level: "Core" },
  { name: "React Native", group: "Mobile", level: "Core" },
  { name: "TypeScript", group: "Language", level: "Working" },
  { name: "PostgreSQL", group: "Database", level: "Working" },
  { name: "REST APIs", group: "Backend", level: "Working" },
  { name: "Tailwind CSS", group: "UI", level: "Working" },
  { name: "Zustand", group: "State management", level: "Working" },
  { name: "Git & GitHub", group: "Tooling", level: "Working" },
  { name: "Three.js / R3F", group: "3D web", level: "Exploring" }
];

export const projects = [
  {
    number: "01",
    name: "Sajilo Tayaar",
    type: "MULTI-TENANT REPAIR MANAGEMENT SAAS",
    description: "A repair-service management platform connecting electronics shops, customers and technicians. Includes appointment requests, repair estimates, job tracking, invoicing and stock workflows.",
    impact: "MSc dissertation project",
    stack: ["Java", "Spring Boot", "React", "TypeScript", "PostgreSQL", "JWT"],
    links: [
      { label: "Frontend", url: "https://github.com/bhandarimanoj612/sajilo-frontend" },
      { label: "Backend", url: "https://github.com/bhandarimanoj612/sajilo-backend" }
    ]
  },
  {
    number: "02",
    name: "Gym Udaan",
    type: "GYM MANAGEMENT · MOBILE APP",
    description: "Contributed to a React Native and Expo mobile application for a gym-management platform serving more than 25 gyms, focusing on a practical mobile experience.",
    impact: "Mobile application contribution",
    stack: ["JavaScript", "React Native", "Expo", "Zustand"],
    links: [{ label: "Company website", url: "https://udaantechsolution.com/" }]
  },
  {
    number: "03",
    name: "Sitoula Restaurant Software",
    type: "PROFESSIONAL PRODUCT WORK",
    description: "Frontend development contributions to restaurant-management software at Sitoula Tech Solution, including responsive interfaces and product workflows.",
    impact: "Professional experience · 2023–2025",
    stack: ["JavaScript", "React", "React Native", "TypeScript"],
    links: []
  }
];

export const socialLinks = [
  { label: "GitHub", url: profile.github },
  { label: "LinkedIn", url: profile.linkedin },
  { label: "Email", url: `mailto:${profile.email}` }
];