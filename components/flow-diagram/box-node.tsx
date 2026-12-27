import { resolveTechnology } from "@/lib/resolve-technology";
import { Handle, Position, type Node, type NodeProps } from "@xyflow/react";
import Image from "next/image";
import type { Diagram, Icon } from "./types";

export type BoxNodeType = Node<Diagram["nodes"][number], "box">;

export type GroupNodeType = Node<NonNullable<Diagram["groups"]>[number], "area">;

export type CaptionNodeType = Node<NonNullable<Diagram["groups"]>[number], "caption">;

const SIDES = [Position.Top, Position.Right, Position.Bottom, Position.Left];

function Glyph ({ id }: { id: Icon }) {
  const { src } = resolveTechnology(id);

  return src ? <Image src={src} alt={""} width={16} height={16} unoptimized className={"size-4 object-contain dark:invert"} /> : null;
}

const STACK_STEP = 5;

const LANES = [Position.Top, Position.Bottom].flatMap((position) => [
  { id: `${position}-left`, position, left: "25%" },
  { id: `${position}-right`, position, left: "75%" },
]);

const ANCHORS = [
  ...SIDES.map((position) => ({ id: position as string, position, style: undefined })),
  ...LANES.map(({ id, position, left }) => ({ id, position, style: { left } })),
  { id: "right-lower", position: Position.Right, style: { top: "85%" } },
  { id: "left-lower", position: Position.Left, style: { top: "85%" } },
];

function Handles ({ stacked }: { stacked?: boolean }) {
  return ANCHORS.map(({ id, position, style: anchor }) => {
    const style = stacked && position === Position.Bottom ? { ...anchor, bottom: -2 * STACK_STEP } : anchor;

    return (
    <span key={id}>
      <Handle id={id} type={"source"} position={position} style={style} className={"opacity-0!"} />
      <Handle id={`${id}-in`} type={"target"} position={position} style={style} className={"opacity-0!"} />
    </span>
    );
  });
}

function Exits ({ exits }: { exits?: number[] }) {
  return exits?.map((left, index) => (
    <Handle key={left} id={`exit-${index}`} type={"source"} position={Position.Bottom} style={{ left: `${left}%` }} className={"opacity-0!"} />
  ));
}

export function GroupNode ({ data }: NodeProps<GroupNodeType>) {
  return (
    <div className={"border border-dashed border-foreground/40"} style={{ width: data.width, height: data.height }}>
      <Handles />
      <Exits exits={data.exits} />
    </div>
  );
}

export function CaptionNode ({ data }: NodeProps<CaptionNodeType>) {
  return (
    <div className={"flex items-center gap-2 bg-background px-1 py-0.5 text-xs uppercase"}>
      {data.icon && <Glyph id={data.icon} />}
      {data.label}
    </div>
  );
}

export function BoxNode ({ data }: NodeProps<BoxNodeType>) {
  return (
    <div className={"relative w-44 border border-foreground bg-background px-3 py-2 text-xs"} style={{ width: data.width }}>
      {data.stacked && [2, 1].map((depth) => (
        <span key={depth} aria-hidden className={"absolute -inset-y-px -z-10 border border-foreground bg-background"} style={{ insetInline: depth * 8 - 1, translate: `0 ${depth * STACK_STEP}px` }} />
      ))}
      <div className={"flex items-center justify-center gap-2 uppercase"}>
        {data.icon && <Glyph id={data.icon} />}
        {data.label}
      </div>
      {data.items && (
        <ul className={"mt-2 flex flex-col gap-1 border-t pt-2 text-foreground/70"}>
          {data.items.map((item) => (
            <li key={item.label} className={"flex items-center gap-2"}>
              <span className={"flex size-4 items-center justify-center"}>{item.icon && <Glyph id={item.icon} />}</span>
              {item.label}
            </li>
          ))}
        </ul>
      )}
      <Handles stacked={data.stacked} />
      <Exits exits={data.exits} />
      {data.ports?.map((left, index) => (
        <Handle key={left} id={`port-${index}`} type={"source"} position={Position.Top} style={{ left: `${left}%` }} className={"opacity-0!"} />
      ))}
    </div>
  );
}
