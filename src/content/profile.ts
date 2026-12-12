export interface SkillCategory {
  id: string;
  label: string;
  items: string[];
}

export interface EducationEntry {
  institution: string;
  degree: string;
  location: string;
  dates: string;
  notes?: string;
}

export const PROFILE = {
  name: "Faheem Mukri",
  monogram: "FM",
  role: "Backend Engineer / Software Developer",
  location: "India",
  philosophy:
    "I enjoy learning by building. I like taking ideas, turning them into working software and understanding the engineering decisions behind the systems I create.",
  about: {
    headline:
      "I'm a software developer interested in backend engineering, system architecture and building practical software products.",
    body: [
      "I enjoy learning through implementation, exploring how applications work internally and experimenting with technologies beyond traditional web development.",
      "My work focuses on relational and document database design, RESTful APIs, background job processing, and understanding machine learning systems from the ground up.",
    ],
  },
  interests: [
    "Backend Engineering",
    "Software Architecture",
    "System Design",
    "Database Engineering",
    "AI/ML",
    "DevOps and Infrastructure",
  ],
  skills: [
    {
      id: "backend",
      label: "Backend",
      items: ["Node.js", "Express.js", "REST APIs"],
    },
    {
      id: "frontend",
      label: "Frontend",
      items: ["React", "Next.js", "TypeScript"],
    },
    {
      id: "databases",
      label: "Databases",
      items: ["PostgreSQL", "MongoDB", "Redis"],
    },
    {
      id: "infrastructure",
      label: "Infrastructure",
      items: ["Docker", "Git", "Linux", "Vercel", "Render"],
    },
    {
      id: "background-processing",
      label: "Background Processing",
      items: ["BullMQ"],
    },
    {
      id: "ai-ml",
      label: "AI / ML",
      items: ["Python", "PyTorch", "Transformers", "Ollama"],
    },
  ] satisfies SkillCategory[],
  education: {
    institution: "Chhatrapati Shivaji Maharaj University",
    degree: "B.Tech Computer Science (AI/ML)",
    location: "Panvel, Maharashtra, India",
    dates: "To be confirmed",
    notes: "Academic timeline and coursework details to be confirmed.",
  } satisfies EducationEntry,
  contact: {
    headline: "Have something interesting to build?",
    email: "faheem.work.dev@gmail.com",
    github: "https://github.com/faheem-mukri",
    // Verify exact LinkedIn handle if different
    linkedin: "https://www.linkedin.com/in/faheem-mukri",
    resumePdf: "/faheem-mukri-resume.pdf",
    resumePage: "/resume",
  },
} as const;
