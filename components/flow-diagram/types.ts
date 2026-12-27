import type { TECHNOLOGIES } from "@/data/technologies";

export type Icon = keyof typeof TECHNOLOGIES;

export type Side = "top" | "right" | "bottom" | "left" | `${"top" | "bottom"}-${"left" | "right"}` | `exit-${number}` | `port-${number}` | "right-lower" | "left-lower";

export type Diagram = {
  groups?: { id: string, x: number, y: number, width: number, height: number, label: string, icon?: Icon, exits?: number[] }[]
  nodes: { id: string, x: number, y: number, label: string, icon?: Icon, items?: { label: string, icon?: Icon }[], exits?: number[], width?: number, ports?: number[], stacked?: boolean }[]
  edges: { from: string, to: string, sides?: [Side, Side], animated?: boolean, label?: string, bidirectional?: boolean, bend?: number }[]
}
