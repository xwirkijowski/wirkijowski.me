import type { Diagram, Icon } from "@/components/flow-diagram/types";
import { observability } from "./observability";

const box = (id: string, x: number, y: number, label: string, icon?: Icon) => ({ id, x, y, label, icon });

const monitoring = observability({ source: "platform", x: 400, y: 370 });

export const AI_AUDIT: Diagram = {
  groups: [
    { id: "platform", x: 214, y: 120, width: 526, height: 180, label: "AI Audit platform" },
    ...monitoring.groups,
  ],
  nodes: [
    box("toponline", 400, 0, "toponline.pl"),

    box("api", 400, 155, "API", "fastify"),
    box("db", 230, 235, "Postgres", "postgres"),
    box("kv", 400, 235, "Redis", "redis"),
    box("mq", 570, 235, "RabbitMQ", "rabbitmq"),

    box("anthropic", -20, 257, "Anthropic Platform"),
    box("dns", -20, 155, "DNS"),
    box("crux", -20, 75, "CrUX API"),
    box("firecrawl", 850, 257, "Firecrawl"),
    { ...box("websites", 1110, 155, "External websites"), stacked: true },
    { ...box("mcp", 1110, 75, "External MCP servers"), stacked: true },
    ...monitoring.nodes,
  ],
  edges: [
    { from: "toponline", to: "platform", sides: ["bottom", "top"], bidirectional: true },
    { from: "api", to: "anthropic", sides: ["left-lower", "right"], bend: 0.82, label: "Summaries" },
    { from: "api", to: "websites", sides: ["right", "left"], label: "Fetch" },
    { from: "api", to: "mcp", sides: ["top-right", "left"], label: "Probe" },
    { from: "api", to: "crux", sides: ["top-left", "right"] },
    { from: "api", to: "dns", sides: ["left", "right"], label: "Lookups" },
    { from: "api", to: "firecrawl", sides: ["right-lower", "left"], bend: 0.8 },
    { from: "firecrawl", to: "websites", sides: ["right", "bottom"], label: "Crawl" },
    ...monitoring.edges,
  ],
};
