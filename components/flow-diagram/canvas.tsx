"use client";

import { MarkerType, ReactFlow, useReactFlow, ReactFlowProvider } from "@xyflow/react";
import "@xyflow/react/dist/base.css";
import { useMemo, type CSSProperties, type ReactNode } from "react";
import { Button } from "@/components/button";
import { BoxNode, CaptionNode, GroupNode, type BoxNodeType, type CaptionNodeType, type GroupNodeType } from "./box-node";
import type { Diagram } from "./types";

const NODE_TYPES = { box: BoxNode, area: GroupNode, caption: CaptionNode };

const COLORS = {
  "--xy-edge-stroke": "color-mix(in srgb, var(--foreground) 45%, transparent)",
  "--xy-background-color": "transparent",
} as CSSProperties;

const FIT = { padding: "32px" } as const;

type Props = {
  diagram: Diagram
  interactive?: boolean
  title?: string
  onClose?: () => void
}

function Controls ({ title, onClose }: { title: ReactNode, onClose?: () => void }) {
  const { zoomIn, zoomOut, fitView } = useReactFlow();

  return (
    <div className={"flex items-center justify-between gap-4 text-sm"}>
      <span>{title}</span>
      <div className={"flex items-center gap-2"}>
        <Button size={"xs-icon"} aria-label={"Zoom out"} onClick={() => zoomOut()}>−</Button>
        <Button size={"xs-icon"} aria-label={"Zoom in"} onClick={() => zoomIn()}>+</Button>
        <Button size={"xs-icon"} aria-label={"Reset view"} onClick={() => fitView(FIT)}>↺</Button>
        <Button size={"xs-icon"} aria-label={"Close"} onClick={onClose}>✕</Button>
      </div>
    </div>
  );
}

export function FlowCanvas ({ diagram, interactive = false, title, onClose }: Props) {
  const nodes = useMemo<(BoxNodeType | CaptionNodeType | GroupNodeType)[]>(
    () => [
      ...(diagram.groups ?? []).map((group, index, all) => ({ id: group.id, type: "area" as const, position: { x: group.x, y: group.y }, data: group, zIndex: index - all.length })),
      ...(diagram.groups ?? []).map((group) => ({ id: `${group.id}-caption`, type: "caption" as const, position: { x: group.x + 8, y: group.y + 6 }, data: group, zIndex: 1 })),
      ...diagram.nodes.map((node) => ({ id: node.id, type: "box" as const, position: { x: node.x, y: node.y }, data: node })),
    ],
    [diagram]
  );

  const edges = useMemo(
    () => diagram.edges.map(({ from, to, sides = ["bottom", "top"], animated, label, bidirectional, bend }) => ({
      pathOptions: bend === undefined ? undefined : { stepPosition: bend, offset: 8 },
      id: `${from}-${to}-${sides[0]}`,
      label,
      labelStyle: { fill: "var(--foreground)" },
      labelBgStyle: { fill: "var(--background)" },
      source: from,
      target: to,
      sourceHandle: sides[0],
      targetHandle: `${sides[1]}-in`,
      type: "smoothstep",
      animated,
      markerEnd: { type: MarkerType.ArrowClosed },
      markerStart: bidirectional ? { type: MarkerType.ArrowClosed, orient: "auto-start-reverse" } : undefined,
    })),
    [diagram]
  );

  return (
    <ReactFlowProvider>
      {interactive && <Controls title={title} onClose={onClose} />}
      <div className={interactive ? "w-[92vw] h-[80vh] border" : "pointer-events-none aspect-video w-full"}>
        <ReactFlow
          defaultNodes={nodes}
          defaultEdges={edges}
          nodeTypes={NODE_TYPES}
          style={COLORS}
          fitView
          fitViewOptions={FIT}
          proOptions={{ hideAttribution: true }}
          minZoom={0.2}
          maxZoom={4}
          nodesDraggable={false}
          nodesConnectable={false}
          nodesFocusable={false}
          edgesFocusable={false}
          elementsSelectable={false}
          panOnDrag={interactive}
          zoomOnScroll={interactive}
          zoomOnPinch={interactive}
          zoomOnDoubleClick={interactive}
          preventScrolling={interactive}
        />
      </div>
    </ReactFlowProvider>
  );
}
