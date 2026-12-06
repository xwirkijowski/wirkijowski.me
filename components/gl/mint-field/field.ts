import { Color, DoubleSide, Group, InstancedMesh, MathUtils, Matrix4, MeshLambertMaterial, Object3D } from "three";
import { createPlant, PLANT_HEIGHT, type VarietyName } from "./plant";

type Kind = "leafy" | "spike" | "heads";

const HEAD_FORMS = ["tiered", "pair", "branched"] as const;
const FLOWERING: Kind[] = ["spike", "heads", "leafy"];
const MIXED: Kind[] = ["spike", "heads", "leafy", "leafy"];

const LAYERS = [
  { depth: 0, spacing: 2.3, shade: 1, mix: FLOWERING },
  { depth: 2.5, spacing: 1.9, shade: 0.55, mix: MIXED },
  { depth: 5, spacing: 1.3, shade: 0.2, mix: MIXED },
  { depth: 7, spacing: 1.3, shade: 0.2, mix: MIXED },
  { depth: 9, spacing: 1.3, shade: 0.2, mix: MIXED },
  { depth: 11, spacing: 1.3, shade: 0.2, mix: MIXED },
  { depth: 13, spacing: 1.3, shade: 0.2, mix: MIXED },
];

const HALF_WIDTH = 24;
const SEED = 262;

const WIND = { strength: 0.55, flutter: 0.035 };

type Plant = { matrix: Matrix4; shade: number };

const windPars = /* glsl */ `
uniform float uTime;
varying float vShade;

float gustAt(vec2 p) {
  float front = sin(p.x * 0.55 + p.y * 0.3 - uTime * 1.5);
  float swell = sin(p.x * 0.23 - p.y * 0.41 - uTime * 0.7);
  return smoothstep(-1.2, 1.6, front + swell * 0.6);
}`;

const windVertex = /* glsl */ `
vec3 root = instanceMatrix[3].xyz;
float size = length(instanceMatrix[0].xyz);
float stem = position.y / ${PLANT_HEIGHT.toFixed(1)};
float gust = gustAt(root.xz);
float flutter = sin(uTime * 5.0 + root.x * 3.7 + root.z * 2.3 + position.y * 2.0) * ${WIND.flutter} * (0.3 + gust);
float lean = (gust * ${WIND.strength} + flutter) * stem * stem / (0.4 + 0.6 * stem);
vec3 bend = vec3(lean, -lean * lean * 0.3, flutter * stem);
transformed += transpose(mat3(instanceMatrix)) * bend / size;
vShade = mix(0.3, 1.0, smoothstep(0.1, 0.8, stem)) * mix(0.75, 1.2, gust);`;

export class MintField extends Group {
  private time = { value: 0 };
  private material = new MeshLambertMaterial({ side: DoubleSide, vertexColors: true });
  private meshes: InstancedMesh[];

  constructor() {
    super();

    this.material.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = this.time;
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", `#include <common>\n${windPars}`)
        .replace("#include <begin_vertex>", `#include <begin_vertex>\n${windVertex}`);
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", "#include <common>\nvarying float vShade;")
        .replace("#include <color_fragment>", "#include <color_fragment>\ndiffuseColor.rgb *= vShade;");
    };

    const plants: Record<VarietyName, Plant[]> = { leafy: [], spike: [], pair: [], tiered: [], branched: [] };
    const random = () => MathUtils.seededRandom();
    const placement = new Object3D();
    MathUtils.seededRandom(SEED);

    for (const { depth, spacing, shade, mix } of LAYERS) {
      let bag: Kind[] = [];
      let heads = 0;
      for (let x = -HALF_WIDTH; x < HALF_WIDTH; x += spacing) {
        placement.position.set(x + (random() - 0.5) * spacing * 0.7, 0, -depth + (random() - 0.5) * 1.2);
        placement.rotation.y = random() * Math.PI * 2;
        placement.scale.setScalar(MathUtils.lerp(0.8, 1.15, random()));
        placement.updateMatrix();
        if (bag.length === 0) bag = [...mix];
        const [kind] = bag.splice(Math.floor(random() * bag.length), 1);
        const variety = kind === "heads" ? HEAD_FORMS[heads++ % HEAD_FORMS.length] : kind;
        plants[variety].push({ matrix: placement.matrix.clone(), shade });
      }
    }

    this.meshes = (Object.keys(plants) as VarietyName[]).map((variety) => this.plant(variety, plants[variety]));
    this.add(...this.meshes);
  }

  private plant(variety: VarietyName, plants: Plant[]) {
    const mesh = new InstancedMesh(createPlant(variety), this.material, plants.length);
    const color = new Color();
    plants.forEach(({ matrix, shade }, i) => {
      mesh.setMatrixAt(i, matrix);
      mesh.setColorAt(i, color.setScalar(shade));
    });
    mesh.frustumCulled = false;
    return mesh;
  }

  update(delta: number) {
    this.time.value += delta;
  }

  dispose() {
    this.material.dispose();
    this.meshes.forEach((mesh) => {
      mesh.geometry.dispose();
      mesh.dispose();
    });
  }
}
