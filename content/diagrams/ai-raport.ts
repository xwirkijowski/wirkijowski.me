import type { Diagram, Icon } from "@/components/flow-diagram/types";
import { observability } from "./observability";

const box = (id: string, x: number, y: number, label: string, icon?: Icon) => ({ id, x, y, label, icon });

const monitoring = observability({ source: "core", anchor: "exit-0", x: 1140, y: 520 });

export const AI_RAPORT: Diagram = {
  groups: [
    { id: "core", x: 214, y: 120, width: 696, height: 320, label: "Monolith", exits: [95] },
    { id: "pipeline", x: 16, y: 510, width: 922, height: 90, label: "Research pipeline" },
    ...monitoring.groups,
  ],
  nodes: [
    box("assistants", 230, 0, "AI assistants"),
    box("frontend", 400, 0, "Next.js frontend", "nextjs"),
    box("posthog", 660, 0, "PostHog", "posthog"),

    box("mcp", 230, 165, "MCP module"),
    { ...box("api", 400, 165, "API", "fastify"), exits: [65, 88] },
    box("summary", 740, 255, "Summary module"),
    box("anthropic", 1000, 255, "Anthropic Platform"),
    box("index-module", 400, 255, "Index module"),
    box("research-module", 570, 255, "Research module"),
    box("clickhouse", 400, 345, "ClickHouse", "clickhouse"),
    box("db", 230, 240, "Postgres + pgvector", "postgres"),
    box("kv", 230, 295, "Redis (jobs)", "redis"),
    box("cache", 230, 345, "Redis (read cache)", "redis"),
    box("mq", 230, 395, "RabbitMQ", "rabbitmq"),
    box("auth", 570, 165, "Better Auth", "betterauth"),

    box("stripe", 20, 264, "Stripe", "stripe"),
    box("resend", 20, 376, "Resend", "resend"),

    box("cron", 32, 538, "Cron queues scheduled prompts"),
    box("scrape", 216, 545, "Issue scrape jobs"),
    box("fetch", 400, 545, "Fetch responses"),
    box("extract", 584, 545, "Extract entities"),
    box("index", 768, 545, "Update index"),

    box("seo", 308, 660, "SEO data provider"),
    box("openai", 1000, 320, "OpenAI Platform"),
    box("classifier", 500, 660, "Decision model"),
    box("llm", 680, 660, "LLM classification"),
    ...monitoring.nodes,
  ],
  edges: [
    ...monitoring.edges,
    { from: "frontend", to: "api", sides: ["bottom", "top"], label: "REST", bidirectional: true },
    { from: "assistants", to: "mcp", sides: ["bottom", "top"], label: "MCP" },
    { from: "mcp", to: "api", sides: ["right", "left"], bidirectional: true },
    { from: "frontend", to: "posthog", sides: ["right", "left"] },
    { from: "core", to: "posthog", sides: ["top-right", "bottom"] },
    { from: "stripe", to: "core", sides: ["right", "left"] },
    { from: "core", to: "resend", sides: ["left-lower", "right"] },
    { from: "api", to: "index-module", sides: ["bottom", "top"], bidirectional: true },
    { from: "index-module", to: "clickhouse", sides: ["bottom", "top"] },
    { from: "api", to: "research-module", sides: ["exit-0", "top"], bend: 0.75, bidirectional: true },
    { from: "api", to: "summary", sides: ["exit-1", "top"], bend: 0.25, bidirectional: true },
    { from: "summary", to: "anthropic", sides: ["right", "left"] },
    { from: "summary", to: "openai", sides: ["bottom", "left"] },
    { from: "api", to: "auth", sides: ["right", "left"], bidirectional: true },
    { from: "research-module", to: "pipeline", sides: ["bottom", "top"] },
    { from: "cron", to: "scrape", sides: ["right", "left"], animated: true },
    { from: "scrape", to: "fetch", sides: ["right", "left"], animated: true },
    { from: "fetch", to: "extract", sides: ["right", "left"], animated: true },
    { from: "extract", to: "index", sides: ["right", "left"], animated: true },
    { from: "scrape", to: "seo", sides: ["bottom", "top-left"] },
    { from: "seo", to: "fetch", sides: ["top-right", "bottom"] },
    { from: "extract", to: "llm", sides: ["bottom", "top"] },
    { from: "extract", to: "classifier", sides: ["bottom", "top"] },
  ],
};
