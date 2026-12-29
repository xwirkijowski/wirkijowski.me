import type { Diagram, Icon } from "@/components/flow-diagram/types";

const box = (id: string, x: number, y: number, label: string, icon?: Icon) => ({ id, x, y, label, icon });

export const HYPERBNY_OS: Diagram = {
  groups: [
    { id: "gcp", x: 116, y: -46, width: 482, height: 349, label: "Google Cloud Platform", icon: "gcp" },
    { id: "platform", x: 134, y: 105, width: 446, height: 180, label: "HyperBNY OS Platform" },
    { id: "neon", x: 134, y: 420, width: 446, height: 110, label: "Neon", icon: "neon" },
    { id: "social", x: 684, y: 75, width: 186, height: 180, label: "Social login" },
  ],
  nodes: [
    box("frontend", 280, 0, "Next.js frontend", "nextjs"),
    box("api", 150, 150, "Core API", "fastify"),
    box("identity", 410, 150, "Identity service", "betterauth"),
    { ...box("notifications", 264, 235, "Notifications service", "fastify"), width: 186 },
    box("google", 700, 115, "Google"),
    box("discord", 700, 165, "Discord"),
    box("facebook", 700, 215, "Facebook"),
    box("core-db", 150, 470, "Core database", "postgres"),
    box("identity-db", 410, 470, "Identity database", "postgres"),
    box("resend", 280, 345, "Resend", "resend"),
  ],
  edges: [
    { from: "frontend", to: "api", sides: ["bottom-left", "top"] },
    { from: "frontend", to: "identity", sides: ["bottom-right", "top"] },
    { from: "api", to: "core-db", sides: ["bottom", "top"] },
    { from: "api", to: "notifications", sides: ["bottom-right", "top-left"] },
    { from: "identity", to: "notifications", sides: ["bottom-left", "top-right"] },
    { from: "notifications", to: "resend", sides: ["bottom", "top"] },
    { from: "identity", to: "social", sides: ["right", "left"] },
    { from: "identity", to: "identity-db", sides: ["bottom", "top"] },
  ],
};
