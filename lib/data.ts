// Edit this file to personalise the whole site.
export const profile = {
  name: "Your Name",
  role: "Full-Stack Developer | Software Engineer",
  intro: "I build fast, accessible web products end to end, from database schema to the last pixel of motion.",
  email: "hello@yourdomain.dev",
  github: "https://github.com/yourname",
  linkedin: "https://linkedin.com/in/yourname",
  facebook: "https://facebook.com/yourname",
  about: [
    "I started with small scripts and grew into building complete products: APIs, data models, and interfaces people enjoy using.",
    "I care about clean architecture, measurable performance, and details that make software feel considered.",
    "Right now I'm focused on real-time web apps and immersive interfaces, and I'm looking for teams that value craft.",
  ],
  stats: [
    { label: "Years of experience", value: 4 },
    { label: "Projects completed", value: 30 },
    { label: "Technologies mastered", value: 16 },
  ],
};

export const skills: { category: string; items: string[] }[] = [
  { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { category: "Backend", items: ["Python", "FastAPI", "Java", "Spring Boot", "Node.js"] },
  { category: "Database", items: ["PostgreSQL", "MySQL", "MongoDB"] },
  { category: "Tools", items: ["Git", "GitHub", "Docker", "VS Code"] },
];

export type Project = { title: string; desc: string; category: "Web" | "Backend" | "3D"; tags: string[]; demo: string; repo: string; hue: number };
export const projects: Project[] = [
  { title: "Orbit Dashboard", desc: "Real-time analytics dashboard with live charts and role-based access.", category: "Web", tags: ["Next.js", "TypeScript", "PostgreSQL"], demo: "#", repo: "#", hue: 210 },
  { title: "Ledger API", desc: "Spring Boot REST service with JWT auth, pagination and OpenAPI docs.", category: "Backend", tags: ["Java", "Spring Boot", "Docker"], demo: "#", repo: "#", hue: 270 },
  { title: "Nebula Viewer", desc: "In-browser 3D model viewer with PBR lighting and orbit controls.", category: "3D", tags: ["Three.js", "R3F", "Drei"], demo: "#", repo: "#", hue: 185 },
  { title: "Taskflow", desc: "Collaborative task board with optimistic updates and offline support.", category: "Web", tags: ["React", "Node.js", "MongoDB"], demo: "#", repo: "#", hue: 240 },
  { title: "Insight Service", desc: "FastAPI service that turns raw events into queryable reports.", category: "Backend", tags: ["Python", "FastAPI", "MySQL"], demo: "#", repo: "#", hue: 160 },
  { title: "Aurora Landing", desc: "Scroll-driven 3D marketing page with sub-second load time.", category: "3D", tags: ["Next.js", "Framer Motion", "Three.js"], demo: "#", repo: "#", hue: 300 },
];

export const timeline: { kind: "Work" | "Education" | "Certification" | "Achievement"; title: string; org: string; period: string; text: string }[] = [
  { kind: "Work", title: "Full-Stack Developer", org: "Company Name", period: "2023 – Present", text: "Own features from schema to UI across a Next.js and Spring Boot platform." },
  { kind: "Work", title: "Junior Software Engineer", org: "Previous Company", period: "2021 – 2023", text: "Built internal tools and REST APIs; cut report generation time by 60%." },
  { kind: "Education", title: "B.Sc. Computer Science", org: "University Name", period: "2017 – 2021", text: "Focus on software engineering and databases." },
  { kind: "Certification", title: "Cloud & Docker Certification", org: "Provider", period: "2022", text: "Container orchestration and deployment fundamentals." },
  { kind: "Achievement", title: "Hackathon Winner", org: "Event Name", period: "2022", text: "First place out of 40 teams for a real-time collaboration tool." },
];

export const sections = ["home", "about", "skills", "projects", "experience", "contact"] as const;
