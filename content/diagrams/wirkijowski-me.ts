import type { Diagram, Icon } from "@/components/flow-diagram/types";

const box = (id: string, x: number, y: number, label: string, icon?: Icon) => ({ id, x, y, label, icon });

export const WIRKIJOWSKI_ME: Diagram = {
  groups: [
    { id: "gcp", x: 244, y: -80, width: 466, height: 372, label: "Google Cloud Platform", icon: "gcp" },
    { id: "build", x: 260, y: -40, width: 186, height: 316, label: "Cloud Build" },
  ],
  nodes: [
    box("github", -20, 23, "GitHub"),

    { ...box("image", 276, 0, "Build image"), items: [{ label: "pnpm install", icon: "nodejs" as const }, { label: "next build", icon: "nextjs" as const }, { label: "Standalone image", icon: "docker" as const }] },
    box("push", 276, 130, "Push image"),
    box("deploy", 276, 230, "Deploy"),

    box("registry", 540, 130, "Artifact Registry"),
    box("run", 540, 230, "Cloud Run"),

    box("visitors", 900, 230, "Visitors"),
  ],
  edges: [
    { from: "github", to: "image", sides: ["right", "left"], label: "Trigger", animated: true },
    { from: "image", to: "push", sides: ["bottom", "top"], animated: true },
    { from: "push", to: "deploy", sides: ["bottom", "top"], animated: true },
    { from: "push", to: "registry", sides: ["right", "left"], animated: true },
    { from: "deploy", to: "run", sides: ["right", "left"], animated: true },
    { from: "registry", to: "run", sides: ["bottom", "top"], label: "Image" },
    { from: "visitors", to: "run", sides: ["left", "right"], label: "wirkijowski.me" },
  ],
};
