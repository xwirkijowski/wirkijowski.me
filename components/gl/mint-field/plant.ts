import { BufferGeometry, CylinderGeometry, PlaneGeometry } from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { createHeads, createSpike, HEADS, shade, SPIKE } from "./flower";

export const PLANT_HEIGHT = 3;

const NODES = [
  { height: 0.5, leaf: 1.05 },
  { height: 1.05, leaf: 1.1 },
  { height: 1.55, leaf: 1.05 },
  { height: 2, leaf: 0.9 },
  { height: 2.38, leaf: 0.7 },
  { height: 2.68, leaf: 0.45 },
];

const STEM = { bottom: 0.085, sides: 5, segments: 16 };
const LEAF_BASE = 0.08;

type Variety = {
  nodes: { height: number; leaf: number }[];
  stem: { height: number; tip: number };
  flowers?: () => BufferGeometry[];
};

const VARIETIES = {
  leafy: {
    nodes: NODES,
    stem: { height: NODES[NODES.length - 1].height + 0.04, tip: 0.055 },
  },
  spike: {
    nodes: [
      ...NODES.slice(0, -1),
      { height: SPIKE.from - 0.06, leaf: 0.42 },
      { height: SPIKE.from + 0.16, leaf: 0.32 },
    ],
    stem: { height: SPIKE.from + SPIKE.length, tip: 0.02 },
    flowers: createSpike,
  },
  pair: {
    nodes: [...NODES.slice(0, 3), { height: 2.05, leaf: 0.8 }, { height: 3.08, leaf: 0.5 }],
    stem: { height: 3.4, tip: 0.045 },
    flowers: () => createHeads(HEADS.pair),
  },
  tiered: {
    nodes: [
      { height: 0.45, leaf: 1.05 },
      { height: 1.2, leaf: 0.95 },
      { height: 1.9, leaf: 0.75 },
      { height: 2.58, leaf: 0.55 },
      { height: 3.3, leaf: 0.38 },
    ],
    stem: { height: 3.6, tip: 0.04 },
    flowers: () => createHeads(HEADS.tiered),
  },
  branched: {
    nodes: [...NODES.slice(0, 4), { height: 2.55, leaf: 0.6 }, { height: 3.2, leaf: 0.45 }],
    stem: { height: 3.5, tip: 0.045 },
    flowers: () => createHeads(HEADS.branched),
  },
} satisfies Record<string, Variety>;

export type VarietyName = keyof typeof VARIETIES;

function createLeaf(length: number, height: number, angle: number) {
  const leaf = new PlaneGeometry(1, 1, 2, 6);
  const position = leaf.getAttribute("position");

  for (let i = 0; i < position.count; i++) {
    const side = position.getX(i) * 2;
    const along = position.getY(i) + 0.5;
    const halfWidth = Math.sin(Math.PI * along ** 0.75) * 0.38 + LEAF_BASE * (1 - along);
    const arch = along * 0.3 - along ** 2 * 0.65;
    const fold = Math.abs(side) * halfWidth * 0.35;
    position.setXYZ(i, along * length, (arch + fold) * length, side * halfWidth * length);
  }

  leaf.computeVertexNormals();
  return shade(leaf.rotateY(angle).translate(0, height, 0), 1);
}

function createStem({ height, tip }: Variety["stem"]) {
  const stem = new CylinderGeometry(tip, STEM.bottom, height, STEM.sides, STEM.segments).translate(0, height / 2, 0);
  return shade(stem, 1);
}

export function createPlant(name: VarietyName) {
  const { nodes, stem, flowers }: Variety = VARIETIES[name];
  const parts: BufferGeometry[] = [
    createStem(stem),
    ...nodes.flatMap(({ height, leaf }, i) =>
      [0, Math.PI].map((turn) => createLeaf(leaf, height, turn + (i % 2) * (Math.PI / 2))),
    ),
    ...(flowers?.() ?? []),
  ];

  const plant = mergeGeometries(parts);
  parts.forEach((part) => part.dispose());
  return plant;
}
