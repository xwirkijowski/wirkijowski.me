import { BufferGeometry, CylinderGeometry, Float32BufferAttribute, MathUtils, PlaneGeometry, SphereGeometry } from "three";

export const SPIKE = { from: 2.55, length: 1.15, whorls: 7 };

type Head = { height: number; radius: number; florets: number; offset?: number };

export const HEADS = {
  pair: [
    { height: 2.3, radius: 0.36, florets: 34 },
    { height: 3.4, radius: 0.44, florets: 46 },
  ],
  tiered: [
    { height: 1.45, radius: 0.25, florets: 20 },
    { height: 2.15, radius: 0.29, florets: 24 },
    { height: 2.85, radius: 0.32, florets: 28 },
    { height: 3.6, radius: 0.37, florets: 36 },
  ],
  branched: [
    { height: 2.65, radius: 0.3, florets: 26, offset: -0.85 },
    { height: 2.9, radius: 0.3, florets: 26, offset: 0.8 },
    { height: 3.5, radius: 0.42, florets: 42 },
  ],
} satisfies Record<string, Head[]>;

const BRANCH = { drop: 0.95, tip: 0.035, base: 0.05, segments: 6 };
const LOWEST = -0.75;
const AROUND_STEM = 0.9;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const RADIUS = 0.3;
const PETALS = 4;
const OPEN_UNTIL = 0.65;
const SHADE = { core: 0.35, calyx: 0.5, bud: 0.8, petal: 1.05, stamen: 1.2 };

export function shade(geometry: BufferGeometry, value: number) {
  const { count } = geometry.getAttribute("position");
  return geometry.setAttribute("color", new Float32BufferAttribute(new Float32Array(count * 3).fill(value), 3));
}

function createPetal(size: number, turn: number) {
  const petal = new PlaneGeometry(1, 1, 2, 2);
  const position = petal.getAttribute("position");

  for (let i = 0; i < position.count; i++) {
    const side = position.getX(i) * 2;
    const along = position.getY(i) + 0.5;
    const halfWidth = 0.07 + Math.sin(Math.PI * along ** 1.3) * 0.11;
    const flare = 0.95 + along * 0.4 - along ** 2 * 0.35;
    position.setXYZ(i, flare * size, (0.12 + along * 0.36) * size, side * halfWidth * size);
  }

  petal.computeVertexNormals();
  return shade(petal.rotateX(turn), SHADE.petal);
}

function createFloret(size: number, open: boolean) {
  const calyx = new CylinderGeometry(0.17 * size, 0.09 * size, size, 5, 1, true)
    .rotateZ(-Math.PI / 2)
    .translate(size / 2, 0, 0);

  const head = open
    ? Array.from({ length: PETALS }, (_, i) => createPetal(size, ((i + 0.5) * Math.PI * 2) / PETALS))
    : [shade(new SphereGeometry(0.36 * size, 6, 4).scale(1.3, 1, 1).translate(size * 0.8, 0, 0), SHADE.bud)];

  return [shade(calyx, SHADE.calyx), ...head];
}

export function createSpike() {
  return Array.from({ length: SPIKE.whorls }, (_, i) => {
    const rise = i / (SPIKE.whorls - 1);
    const size = RADIUS * MathUtils.lerp(0.95, 0.4, rise);
    const height = SPIKE.from + rise ** 0.75 * SPIKE.length;
    const florets = Math.round(MathUtils.lerp(9, 6, rise));
    const open = rise < OPEN_UNTIL;
    const core = new SphereGeometry(size * (open ? 0.45 : 0.8), 6, 4).scale(1, open ? 0.7 : 1.3, 1).translate(0, height, 0);

    return [
      shade(core, open ? SHADE.core : SHADE.calyx),
      ...Array.from({ length: florets }, (_, j) => {
        const tilt = j % 2 ? 0.4 : 0;
        const turn = (j / florets) * Math.PI * 2 + i * 0.7;
        return createFloret(size, open).map((part) =>
          part.rotateZ(tilt).rotateY(turn).translate(0, height, 0),
        );
      }).flat(),
    ];
  }).flat();
}

function createStamen(size: number, turn: number) {
  const filament = new CylinderGeometry(0.025 * size, 0.025 * size, size, 3, 1, true)
    .rotateZ(-Math.PI / 2 + 0.12)
    .translate(size * 1.3, size * 0.08, 0);
  const anther = new SphereGeometry(0.09 * size, 3, 2).translate(size * 1.8, size * 0.14, 0);
  return [filament, anther].map((part) => shade(part.rotateX(turn), SHADE.stamen));
}

function createBranch(height: number, offset: number) {
  const length = Math.hypot(offset, BRANCH.drop);
  const branch = new CylinderGeometry(BRANCH.tip, BRANCH.base, length, 5, BRANCH.segments)
    .translate(0, length / 2, 0)
    .rotateZ(-Math.atan2(offset, BRANCH.drop))
    .translate(0, height - BRANCH.drop, 0);
  return shade(branch, 1);
}

function createHead({ height, radius, florets, offset = 0 }: Head, highest: number) {
  const size = radius * 0.55;
  const core = new SphereGeometry(radius * 0.5, 8, 6).translate(offset, height, 0);

  return [
    shade(core, SHADE.core),
    ...(offset ? [createBranch(height, offset)] : []),
    ...Array.from({ length: florets }, (_, i) => {
      const rise = MathUtils.lerp(Math.sin(LOWEST), Math.sin(highest), (i + 0.5) / florets);
      const parts = [...createFloret(size, true), ...createStamen(size, i), ...createStamen(size, i + 2.4)];
      return parts.map((part) =>
        part
          .translate(radius * 0.35, 0, 0)
          .rotateZ(Math.asin(rise))
          .rotateY(i * GOLDEN_ANGLE)
          .translate(offset, height, 0),
      );
    }).flat(),
  ];
}

export function createHeads(heads: Head[]) {
  return heads.flatMap((head, i) =>
    createHead(head, head.offset || i === heads.length - 1 ? Math.PI / 2 : AROUND_STEM),
  );
}
