import type { Diagram, Icon } from "@/components/flow-diagram/types";
import { observability } from "./observability";

const box = (id: string, x: number, y: number, label: string, icon?: Icon) => ({ id, x, y, label, icon });

const monitoring = observability({ source: "core", anchor: "right", x: 1180, y: 330 });

export const EMBEDBASE: Diagram = {
  groups: [
    { id: "core", x: 214, y: 130, width: 526, height: 140, label: "Core service", exits: [15, 50, 85] },
    { id: "vector", x: 384, y: 360, width: 186, height: 140, label: "Vector content service" },
    { id: "providers", x: 650, y: 360, width: 186, height: 240, label: "AI providers" },
    ...monitoring.groups,
  ],
  nodes: [
    box("widget", 220, 0, "Chat widget", "javascript"),
    box("integrations", 40, 0, "Site integrations"),
    box("frontend", 400, 0, "React frontend", "react"),
    box("auth", 660, 0, "Auth0", "auth0"),

    box("api", 400, 165, "API", "express"),
    box("db", 230, 220, "Postgres", "postgres"),
    box("kv", 400, 220, "Redis", "redis"),
    box("mq", 570, 220, "RabbitMQ", "rabbitmq"),

    box("minio", 100, 400, "MinIO (S3)"),
    box("vector-api", 400, 400, "Django API", "python"),
    box("qdrant", 400, 450, "Qdrant", "qdrant"),

    box("anthropic", 666, 400, "Anthropic"),
    box("gemini", 666, 450, "Gemini"),
    box("openai", 666, 500, "OpenAI"),
    box("deepseek", 666, 550, "DeepSeek"),

    box("embeddings", 400, 560, "OpenAI Embeddings API"),
    ...monitoring.nodes,
  ],
  edges: [
    ...monitoring.edges,
    { from: "frontend", to: "api", sides: ["bottom", "top"] },
    { from: "widget", to: "api", sides: ["bottom", "top-left"], label: "Chat" },
    { from: "integrations", to: "api", sides: ["bottom", "left"], label: "Semantic search" },
    { from: "frontend", to: "auth", sides: ["right", "left"] },
    { from: "auth", to: "api", sides: ["bottom", "right"] },
    { from: "core", to: "minio", sides: ["exit-0", "top"] },
    { from: "core", to: "vector", sides: ["exit-1", "top-right"] },
    { from: "core", to: "providers", sides: ["exit-2", "top-right"] },
    { from: "vector", to: "embeddings", sides: ["bottom", "top"] },
  ],
};
