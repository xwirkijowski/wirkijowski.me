import type { Diagram } from "@/components/flow-diagram/types";
import { observability } from "./observability";

const monitoring = observability({ source: "platform", anchor: "right", x: 1300, y: 330 });

export const AGENT_MONITOR: Diagram = {
  groups: [
    { id: "integrations", x: -66, y: -130, width: 526, height: 160, label: "Integrations" },
    { id: "aggregation", x: 684, y: -130, width: 186, height: 160, label: "Data aggregation" },
    { id: "platform", x: 224, y: 110, width: 646, height: 235, label: "Agent Monitor platform" },
    { id: "pipeline", x: 134, y: 420, width: 786, height: 100, label: "Ingest pipeline" },
    ...monitoring.groups,
  ],
  nodes: [
    { id: "plugins", x: -50, y: -90, label: "Plugins", items: [{ label: "WordPress", icon: "wordpress" }, { label: "PrestaShop", icon: "prestashop" }] },
    { id: "edge", x: 120, y: -90, label: "Edge", items: [{ label: "Cloudflare Worker", icon: "cloudflare" }, { label: "GCP Load Balancer", icon: "gcp" }] },
    { id: "code", x: 290, y: -90, label: "Code", items: [{ label: "NodeSDK", icon: "nodejs" }, { label: "Custom integrations" }] },
    { id: "mcp", x: 490, y: 0, label: "AI assistants (MCP)" },
    { id: "gsc", x: 700, y: -90, label: "Google Search Console" },
    { id: "bing", x: 700, y: -35, label: "Bing Webmaster Tools" },
    { id: "dashboard", x: 930, y: 0, label: "React frontend", icon: "react" },

    { id: "ingest", x: 240, y: 170, label: "Ingest API", icon: "fastify" },
    { id: "api", x: 700, y: 170, label: "Core API", icon: "fastify" },
    { id: "mq", x: 240, y: 270, label: "RabbitMQ", icon: "rabbitmq" },
    { id: "redis", x: 470, y: 270, label: "Redis", icon: "redis" },
    { id: "db", x: 700, y: 270, label: "Postgres with TimescaleDB", icon: "postgres" },

    { id: "auth", x: 930, y: 170, label: "Auth0", icon: "auth0" },
    { id: "stripe", x: 930, y: 270, label: "Stripe", icon: "stripe" },

    { id: "queue", x: 150, y: 460, label: "Ingest queue" },
    { id: "workers", x: 350, y: 460, label: "Classify events" },
    { id: "insert-queue", x: 550, y: 460, label: "Insert queue" },
    { id: "insert", x: 750, y: 460, label: "Batch insert" },
    ...monitoring.nodes,
  ],
  edges: [
    ...monitoring.edges,
    { from: "integrations", to: "ingest", sides: ["bottom", "top"], animated: true, bend: 0.3 },
    { from: "mcp", to: "api", sides: ["bottom", "top-left"], bend: 0.75 },
    { from: "aggregation", to: "api", sides: ["bottom", "top"], label: "Data sync" },
    { from: "dashboard", to: "api", sides: ["bottom-left", "top-right"], bend: 0.75 },
    { from: "dashboard", to: "auth", sides: ["bottom", "top"] },
    { from: "auth", to: "api", sides: ["left", "right"] },
    { from: "stripe", to: "api", sides: ["left", "right-lower"] },

    { from: "ingest", to: "mq", sides: ["bottom", "top"], animated: true },
    { from: "ingest", to: "redis", sides: ["right", "top-left"] },
    { from: "api", to: "redis", sides: ["left", "top-right"] },
    { from: "api", to: "db", sides: ["bottom", "top"] },

    { from: "mq", to: "queue", sides: ["bottom", "top"], animated: true },
    { from: "queue", to: "workers", sides: ["right", "left"], animated: true },
    { from: "workers", to: "insert-queue", sides: ["right", "left"], animated: true },
    { from: "insert-queue", to: "insert", sides: ["right", "left"], animated: true },
    { from: "insert", to: "db", sides: ["top", "bottom"], animated: true },
  ],
};
