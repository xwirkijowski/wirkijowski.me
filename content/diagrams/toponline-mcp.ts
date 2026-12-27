import type { Diagram, Icon } from "@/components/flow-diagram/types";
import { observability } from "./observability";

const box = (id: string, x: number, y: number, label: string, icon?: Icon) => ({ id, x, y, label, icon });

const monitoring = observability({ source: "platform", x: 400, y: 370 });

export const TOPONLINE_MCP: Diagram = {
  groups: [
    { id: "platform", x: 214, y: 120, width: 526, height: 180, label: "Monolith" },
    { id: "integrations", x: -116, y: 3, width: 186, height: 414, label: "Integrations" },
    ...monitoring.groups,
  ],
  nodes: [
    box("assistants", 230, 0, "AI assistants"),
    box("web", 400, 0, "Next.js frontend", "nextjs"),

    box("mcp", 230, 165, "MCP Module"),
    box("api", 400, 165, "API", "fastify"),
    box("auth", 570, 165, "Better Auth", "betterauth"),
    box("db", 230, 235, "Postgres", "postgres"),
    box("kv", 400, 235, "Redis", "redis"),

    box("audit", -100, 43, "AI Audit"),
    box("raport", -100, 93, "AI Raport"),
    box("copy", -100, 143, "Copy App"),
    box("google", -100, 193, "Google Workspace"),
    box("notion", -100, 243, "Notion"),
    { ...box("seo", -100, 293, "SEO data providers"), stacked: true },
    { ...box("systems", -100, 348, "Other company systems"), stacked: true },
    ...monitoring.nodes,
  ],
  edges: [
    { from: "assistants", to: "mcp", sides: ["bottom", "top"], label: "MCP", bidirectional: true },
    { from: "web", to: "api", sides: ["bottom", "top"], bidirectional: true },
    { from: "mcp", to: "api", sides: ["right", "left"], bidirectional: true },
    { from: "api", to: "auth", sides: ["right", "left"], bidirectional: true },
    { from: "platform", to: "integrations", sides: ["left", "right"], bidirectional: true },
    ...monitoring.edges,
  ],
};
