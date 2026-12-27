import type { Diagram, Icon } from "@/components/flow-diagram/types";
import { observability } from "./observability";

const box = (id: string, x: number, y: number, label: string, icon?: Icon) => ({ id, x, y, label, icon });

const monitoring = observability({ source: "platform", x: 400, y: 370 });

export const TOPONLINE_COPY: Diagram = {
  groups: [
    { id: "platform", x: 214, y: 120, width: 526, height: 180, label: "Copy App platform" },
    { id: "internal", x: 874, y: 260, width: 186, height: 140, label: "Internal systems" },
    ...monitoring.groups,
  ],
  nodes: [
    box("frontend", 400, 0, "React frontend", "react"),

    box("api", 400, 155, "API", "fastify"),
    box("auth", 570, 155, "Better Auth", "betterauth"),
    box("db", 230, 235, "Postgres", "postgres"),
    box("kv", 400, 235, "Redis", "redis"),

    box("yosa", 890, 193, "YOSA"),
    box("mcp", 890, 300, "Top Online MCP"),
    box("other", 890, 350, "Other systems"),
    box("anthropic", -100, 193, "Anthropic Platform"),
    { ...box("ppn", -100, 257, "Publishing network"), stacked: true },
    ...monitoring.nodes,
  ],
  edges: [
    { from: "frontend", to: "platform", sides: ["bottom", "top"], bidirectional: true },
    { from: "api", to: "auth", sides: ["right", "left"], bidirectional: true },
    { from: "platform", to: "yosa", sides: ["right", "left"], bidirectional: true },
    { from: "platform", to: "internal", sides: ["right-lower", "left"], bidirectional: true },
    { from: "platform", to: "anthropic", sides: ["left", "right"], label: "Evaluations" },
    { from: "platform", to: "ppn", sides: ["left-lower", "right"], label: "Linkbuilding" },
    ...monitoring.edges,
  ],
};
