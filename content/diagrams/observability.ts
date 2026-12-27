import type { Diagram, Side } from "@/components/flow-diagram/types";

type Props = {
  source: string
  anchor?: Side
  x: number
  y: number
}

export function observability ({ source, anchor = "bottom", x, y }: Props) {
  const stores = [
    { id: "loki", label: "Loki", offset: -255 },
    { id: "mimir", label: "Mimir", offset: -85 },
    { id: "tempo", label: "Tempo", offset: 85 },
    { id: "pyroscope", label: "Pyroscope", offset: 255 },
  ];

  return {
    groups: [
      { id: "observability", x: x - 271, y: y + 90, width: 696, height: 200, label: "Observability stack" },
    ],
    nodes: [
      { id: "alloy", x, y, label: "Grafana Alloy" },
      { id: "cadvisor", x: x + 227, y, label: "cAdvisor" },
      ...stores.map(({ id, label, offset }) => ({ id, label, x: x + offset, y: y + 130 })),
      { id: "grafana", x: x - 255, y: y + 230, label: "Grafana", icon: "grafana" as const, width: 664, ports: stores.map(({ offset }) => (offset + 332) / 664 * 100) },
    ],
    edges: [
      { from: source, to: "alloy", sides: [anchor, "top"], animated: true },
      { from: "cadvisor", to: "alloy", sides: ["left", "right"], animated: true },
      { from: "alloy", to: "observability", animated: true },
      ...stores.map(({ id }, index) => ({ from: "grafana", to: id, sides: [`port-${index}`, "bottom"] })),
    ] as Diagram["edges"],
  };
}
