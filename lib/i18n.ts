export type Lang = "en" | "fr";

export type Dict = {
  meta: { title: string; description: string };
  nav: {
    about: string;
    skills: string;
    projects: string;
    contact: string;
    cta: string;
    sections: string;
    language: string;
  };
  hero: {
    eyebrow: string;
    role: string;
    tail: string;
    sub: string;
    seeProjects: string;
    oldPortfolio: string;
    hint: string;
  };
  about: {
    heading: string;
    paragraphs: string[];
    facts: { label: string; value: string }[];
  };
  theme: {
    label: string;
    light: string;
    dark: string;
    toLight: string;
    toDark: string;
  };
  skills: { heading: string; lead: string };
  projects: {
    heading: string;
    lead: string;
    role: string;
    note: string;
    viewSite: string;
    recent: string;
  };
  contact: { heading: string; lead: string; cta: string };
  footer: { line: string };
};

export const dict: Record<Lang, Dict> = {
  en: {
    meta: {
      title: "Kantchi Ezéckiel — Full Stack & Mobile Developer",
      description:
        "Kantchi Ezéckiel is a full stack and mobile developer in Cotonou, Bénin. NestJS, Laravel, Flutter and React.",
    },
    nav: {
      about: "About",
      skills: "Skills",
      projects: "Projects",
      contact: "Contact",
      cta: "Get in touch",
      sections: "Sections",
      language: "Language",
    },
    hero: {
      eyebrow: "Cotonou, Bénin — available",
      role: "builder",
      tail: "of web & mobile.",
      sub: "Full stack and mobile developer. I build APIs, web apps and mobile apps with NestJS, Laravel, Flutter and React.",
      seeProjects: "See projects",
      oldPortfolio: "Old portfolio ↗",
      hint: "Move your pointer over the shape",
    },
    about: {
      heading: "About",
      paragraphs: [
        "I am Kantchi Ezéckiel, a full stack and mobile developer in Cotonou, Bénin.",
        "I build APIs and web apps with NestJS, Laravel, React and Next.js.",
        "I build mobile apps with Flutter and Firebase.",
        "I ship with TypeScript, PostgreSQL, Docker and CI/CD, and I take payments with Stripe.",
      ],
      facts: [
        { label: "Based in", value: "Cotonou, Bénin" },
        { label: "Focus", value: "Full stack & mobile" },
        { label: "Stack", value: "NestJS, Laravel, Flutter, React" },
        { label: "Status", value: "Open to work" },
      ],
    },
    theme: {
      label: "Theme",
      light: "Light",
      dark: "Dark",
      toLight: "Switch to light theme",
      toDark: "Switch to dark theme",
    },
    skills: {
      heading: "Skills",
      lead: "Tools I use to build and ship web and mobile products.",
    },
    projects: {
      heading: "Projects",
      lead: "Products I work on as a developer.",
      role: "Full stack & mobile developer",
      note: "Projects with a button open their live site in a new tab. The other projects are not online yet, so they have no link.",
      viewSite: "View site",
      recent: "Recent",
    },
    contact: {
      heading: "Contact",
      lead: "Have a project, a role or a question? Write to me. I answer fast.",
      cta: "Send an email",
    },
    footer: { line: "Cotonou, Bénin · Built with Next.js and React Three Fiber" },
  },

  fr: {
    meta: {
      title: "Kantchi Ezéckiel — Développeur full stack et mobile",
      description:
        "Kantchi Ezéckiel est développeur full stack et mobile à Cotonou, au Bénin. NestJS, Laravel, Flutter et React.",
    },
    nav: {
      about: "À propos",
      skills: "Compétences",
      projects: "Projets",
      contact: "Contact",
      cta: "Me contacter",
      sections: "Sections",
      language: "Langue",
    },
    hero: {
      eyebrow: "Cotonou, Bénin — disponible",
      role: "créateur",
      tail: "de web et de mobile.",
      sub: "Développeur full stack et mobile. Je crée des API, des applications web et des applications mobiles avec NestJS, Laravel, Flutter et React.",
      seeProjects: "Voir les projets",
      oldPortfolio: "Ancien portfolio ↗",
      hint: "Déplacez le pointeur sur la forme",
    },
    about: {
      heading: "À propos",
      paragraphs: [
        "Je suis Kantchi Ezéckiel, développeur full stack et mobile à Cotonou, au Bénin.",
        "Je crée des API et des applications web avec NestJS, Laravel, React et Next.js.",
        "Je crée des applications mobiles avec Flutter et Firebase.",
        "Je livre avec TypeScript, PostgreSQL, Docker et CI/CD, et j'encaisse les paiements avec Stripe.",
      ],
      facts: [
        { label: "Basé à", value: "Cotonou, Bénin" },
        { label: "Spécialité", value: "Full stack et mobile" },
        { label: "Stack", value: "NestJS, Laravel, Flutter, React" },
        { label: "Statut", value: "Ouvert aux projets" },
      ],
    },
    theme: {
      label: "Thème",
      light: "Clair",
      dark: "Sombre",
      toLight: "Passer au thème clair",
      toDark: "Passer au thème sombre",
    },
    skills: {
      heading: "Compétences",
      lead: "Les outils que j'utilise pour créer et livrer des produits web et mobile.",
    },
    projects: {
      heading: "Projets",
      lead: "Des produits sur lesquels je travaille comme développeur.",
      role: "Développeur full stack et mobile",
      note: "Les projets avec un bouton ouvrent leur site en ligne dans un nouvel onglet. Les autres projets ne sont pas encore en ligne, ils n'ont donc pas de lien.",
      viewSite: "Voir le site",
      recent: "Récent",
    },
    contact: {
      heading: "Contact",
      lead: "Un projet, un poste ou une question ? Écrivez-moi. Je réponds vite.",
      cta: "Envoyer un email",
    },
    footer: {
      line: "Cotonou, Bénin · Créé avec Next.js et React Three Fiber",
    },
  },
};

export const hrefFor: Record<Lang, string> = { en: "/", fr: "/fr" };
export const storageKey = "lang";
