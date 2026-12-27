import type { Diagram, Icon } from "@/components/flow-diagram/types";
import { observability } from "./observability";

const WIDTH = 186;

const box = (id: string, x: number, y: number, label: string, icon?: Icon) => ({ id, x, y, label, icon });

const monitoring = observability({ source: "platform", anchor: "exit-0", x: 723, y: 760 });

export const YOSA: Diagram = {
  groups: [
    { id: "platform", x: -18, y: 110, width: 1098, height: 600, label: "YOSA Platform", exits: [74.5] },
    { id: "files", x: 220, y: 170, width: WIDTH, height: 250, label: "File service" },
    { id: "core", x: 460, y: 170, width: 360, height: 200, label: "Core service", exits: [16.7, 55, 72, 90] },
    { id: "keywords", x: 380, y: 450, width: WIDTH, height: 140, label: "Keywords service" },
    { id: "knowledge", x: 600, y: 450, width: WIDTH, height: 180, label: "Knowledge service" },
    { id: "index", x: 860, y: 450, width: WIDTH, height: 240, label: "Web index service" },
    { id: "providers", x: 1125, y: 430, width: WIDTH, height: 190, label: "AI providers" },
    ...monitoring.groups,
  ],
  nodes: [
    box("frontend", 563, 0, "Next.js frontend", "nextjs"),
    box("auth", 880, 0, "Auth0", "auth0"),
    box("admin", -270, 394, "React admin app", "react"),
    box("stripe", 1140, 170, "Stripe", "stripe"),

    box("media", 16, 210, "Media service", "hono"),

    box("files-api", 236, 210, "API", "fastify"),
    box("files-db", 236, 260, "Postgres", "postgres"),
    box("files-kv", 236, 310, "Redis", "redis"),
    box("files-scan", 236, 360, "ClamAV"),

    box("core-api", 563, 210, "API", "fastify"),
    box("core-db", 474, 260, "Postgres + TimescaleDB", "postgres"),
    box("core-kv", 652, 260, "Redis", "redis"),
    box("core-mq", 474, 318, "RabbitMQ", "rabbitmq"),
    box("core-workers", 652, 318, "Generation workers"),

    box("keywords-api", 396, 490, "API", "fastify"),
    box("keywords-kv", 396, 540, "Redis", "redis"),

    { ...box("knowledge-api", 616, 490, "API", "python"), items: [{ label: "FastAPI" }, { label: "Alembic" }] },
    box("knowledge-db", 616, 575, "Postgres + pgvector", "postgres"),

    box("index-api", 876, 490, "Scraper API", "fastify"),
    box("index-db", 876, 540, "Postgres", "postgres"),
    box("index-kv", 876, 590, "Redis", "redis"),
    box("index-mq", 876, 640, "RabbitMQ", "rabbitmq"),

    box("posthog", 1140, 80, "PostHog", "posthog"),


    box("resend", 1140, 324, "Resend", "resend"),
    box("firecrawl", 1140, 638, "Firecrawl"),
    box("openai", 1141, 465, "OpenAI Platform"),
    box("anthropic", 1141, 515, "Anthropic Platform"),
    box("gemini", 1141, 565, "Gemini Platform"),
    box("s3", 140, 560, "S3 storage"),
    { ...box("seo", 396, 750, "SEO data providers"), stacked: true },
    ...monitoring.nodes,
  ],
  edges: [
    ...monitoring.edges,
    { from: "index", to: "firecrawl", sides: ["right-lower", "left"] },
    { from: "core", to: "resend", sides: ["right-lower", "left"] },
    { from: "frontend", to: "posthog", sides: ["top-right", "top"] },
    { from: "core", to: "posthog", sides: ["top-right", "left"] },
    { from: "frontend", to: "core-api", sides: ["bottom-left", "top-left"], label: "REST" },
    { from: "frontend", to: "core-api", sides: ["bottom-right", "top-right"], label: "WebSockets", animated: true, bidirectional: true },
    { from: "frontend", to: "files", sides: ["top-left", "top-right"], label: "Uploads" },
    { from: "media", to: "frontend", sides: ["top-right", "left"], label: "Images" },
    { from: "frontend", to: "auth", sides: ["right", "left"] },
    { from: "auth", to: "core", sides: ["bottom", "right"] },
    { from: "stripe", to: "core", sides: ["left", "right"] },
    { from: "admin", to: "platform", sides: ["right", "left"] },
    { from: "core", to: "files", sides: ["left", "right"] },
    { from: "core", to: "keywords", sides: ["exit-0", "top-right"] },
    { from: "core", to: "knowledge", sides: ["exit-1", "top-right"], bend: 0.85 },
    { from: "core", to: "index", sides: ["exit-2", "top-right"], bend: 0.5 },
    { from: "core", to: "providers", sides: ["exit-3", "top-right"], bend: 0.15 },
    { from: "index", to: "knowledge", sides: ["left", "right"], animated: true },
    { from: "files", to: "s3" },
    { from: "s3", to: "media", sides: ["left", "bottom"] },
    { from: "keywords", to: "seo", sides: ["bottom", "top"] },
  ],
};
