import type { TECHNOLOGIES } from "@/data/technologies";

export type Experience = {
  id: number
  role: string
  org: string
  parent?: string
  highlight?: string
  location?: string
  description?: string
  technologies?: (keyof typeof TECHNOLOGIES)[]
  start: string
  end?: string
}

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    role: "Web / PHP Development Intern",
    org: "Goleniów Municipal Office",
    location: "Goleniów, Poland",
    highlight: "First WordPress website",
    description: "Faculty of Administration and Social Affairs. Here I made my first steps into the world of programming and general web development. Gained entry level knowledge of how servers work, what is FTP, SFTP, HTTP, SSH and how to manually deploy websites.",
    start: "Jul 2015",
    end: "Aug 2015",
    technologies: ["php", "html","css", "javascript", "wordpress"],
  }, {
    id: 2,
    role: "Web Developer & Systems Admin",
    org: "Amateur e-Sports",
    location: "Remote",
    highlight: "Self-hosted game servers at 15",
    start: "Jul 2015",
    end: "Jan 2018",
  }, {
    id: 3,
    role: "Web Developer",
    org: "Freelance",
    highlight: "5 years of client sites",
    location: "Remote",
    start: "Aug 2015",
    end: "Aug 2020",
  }, {
    id: 4,
    role: "Web Developer Intern",
    org: "Agenza Studio",
    highlight: "First agency workflow",
    location: "Hybrid",
    start: "May 2019",
    end: "Jun 2019",
  }, {
    id: 5,
    role: "Freelance",
    org: "e-Commerce Stores",
    location: "Remote",
    highlight: "Niche Clothing Dropshipping",
    start: "2020",
    end: "2021",
  }, {
    id: 6,
    role: "IT Specialist",
    org: "Achterland",
    location: "Morgenitz, Germany",
    start: "Jul 2020",
    end: "Aug 2022",
  }, {
    id: 7,
    role: "Software Engineer & Consultant",
    org: "WXGroup",
    location: "Remote",
    highlight: "Own studio since 2020",
    start: "Aug 2020",
    description: "My own studio, building websites and software, including wirkijowski.group.",
    technologies: ["typescript", "astro", "react"],
  }, {
    id: 8,
    role: "Consultant",
    org: "Achterland",
    location: "Morgenitz, Germany",
    start: "Aug 2022",
    end: "Jul 2024",
    description: "Built the Pension Achterland website with SvelteKit on top of WordPress content.",
    technologies: ["typescript", "svelte", "graphql"],
  }, {
    id: 9,
    role: "Manager",
    org: "Achterland",
    location: "Morgenitz, Germany",
    start: "Jul 2024",
    description: "Looking after the Pension Achterland web presence, including a new website built with Astro.",
    technologies: ["typescript", "astro", "react", "docker"],
  }, {
    id: 10,
    role: "Full-Stack Engineer",
    org: "YOSA",
    parent: "Top Online",
    highlight: "Promoted to Principal in 6 mo",
    location: "Remote",
    start: "Mar 2025",
    end: "Sep 2025",
    description: "Built YOSA, a product under Top Online, from scratch, across the API and the web app.",
    technologies: ["typescript", "nodejs", "fastify", "nextjs", "react", "postgres", "redis", "rabbitmq"],
  }, {
    id: 11,
    role: "Founding Engineer",
    org: "EmbedBase",
    parent: "Top Online",
    highlight: "Failed Vectorization Startup",
    location: "Remote",
    start: "Apr 2025",
    end: "Mar 2026",
    description: "Built EmbedBase from scratch: search over crawled website content, with an embeddable widget.",
    technologies: ["typescript", "nodejs", "express", "react", "postgres", "redis", "rabbitmq", "docker"],
  }, {
    id: 12,
    role: "Founding Engineer",
    org: "Agent Monitor",
    parent: "Top Online",
    highlight: "0 → 1 in 3.5 weeks",
    location: "Remote",
    start: "Aug 2025",
    description: "Built Agent Monitor from scratch, a product tracking AI and bot traffic on websites, with a Node.js SDK for server-side ingestion.",
    technologies: ["typescript", "nodejs", "fastify", "react", "postgres", "redis", "rabbitmq", "docker"],
  }, {
    id: 13,
    role: "Principal Engineer",
    org: "YOSA",
    parent: "Top Online",
    location: "Remote",
    start: "Sep 2025",
    description: "Continued development of the YOSA platform and its API, app and integrations with AI model providers.",
    technologies: ["typescript", "nodejs", "fastify", "nextjs", "postgres", "redis", "rabbitmq"],
  }, {
    id: 14,
    role: "Head of Product Engineering",
    org: "Top Online",
    highlight: "Engineering across 4 products",
    location: "Remote",
    start: "Oct 2025",
    description: "Leading product engineering across YOSA, Agent Monitor, EmbedBase and AI Raport, each with its own support, policies and billing.",
    technologies: ["typescript", "nodejs", "react", "nextjs", "postgres", "docker"],
  }
];

export function getExperience(id: number) {
  const experience = EXPERIENCE.find((e) => e.id === id);
  if (!experience) throw new Error(`Unknown experience id: ${id}`);
  return { role: experience.role, company: experience.parent ?? experience.org };
}
