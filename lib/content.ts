export type Project = {
  name: string;
  /** Live site URL. Only set it when the site is online. */
  href?: string;
  stack?: string[];
  recent?: boolean;
};

export const projects: Project[] = [
  {
    name: "Kandid",
    href: "https://kandid-nine.vercel.app",
    stack: ["Next.js", "React", "TypeScript"],
    recent: true,
  },
  { name: "Tawssil" },
  { name: "ChopChop", href: "https://chopchop-coral.vercel.app" },
  { name: "Cabyoo" },
  { name: "My_RH" },
  { name: "Maison Aura" },
  { name: "Campus Talents", href: "https://campustalents.vercel.app" },
  { name: "MDT", href: "https://mdtwebsite.vercel.app" },
  { name: "Blipzy", href: "https://blipzy-ecru.vercel.app" },
  { name: "Routin" },
  { name: "Zahra", href: "https://zahra-ten-mu.vercel.app" },
  { name: "Luxirious", href: "https://luxirious.vercel.app" },
  { name: "Dortho", href: "https://dortho.vercel.app" },
  { name: "DKS Store", href: "https://dksstore.vercel.app" },
  { name: "Karim24", href: "https://karim24.vercel.app" },
];

export const skills = [
  "NestJS",
  "Laravel",
  "Flutter",
  "React / Next.js",
  "TypeScript",
  "PostgreSQL / MySQL",
  "Prisma",
  "Docker",
  "CI/CD",
  "Stripe",
  "Socket.io",
  "JWT",
  "Firebase",
];

export const contact = [
  {
    label: "Email",
    value: "kantchiezeckiel@gmail.com",
    href: "mailto:kantchiezeckiel@gmail.com",
  },
  {
    label: "GitHub",
    value: "github.com/ezeckiel004",
    href: "https://github.com/ezeckiel004",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/ezéckiel-kantchi-17b9882b9",
    href: "https://linkedin.com/in/ez%C3%A9ckiel-kantchi-17b9882b9",
  },
  {
    label: "Portfolio",
    value: "ezeckielk.vercel.app",
    href: "https://ezeckielk.vercel.app/",
  },
];
