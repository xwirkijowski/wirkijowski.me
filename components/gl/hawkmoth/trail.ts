import {
  MathUtils, Mesh, OrthographicCamera, PlaneGeometry, Scene, ShaderMaterial,
  Vector2, WebGLRenderer, WebGLRenderTarget,
} from "three";
import type { Input } from "./input";
import { quadVertex, trailFragment } from "./shaders";

const COUNT = 40;
const vectors = () => Array.from({ length: COUNT }, () => new Vector2());

export class Trail {
  private points = vectors();
  private scene = new Scene();
  private camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private geometry = new PlaneGeometry(2, 2);
  private material = new ShaderMaterial({
    vertexShader: quadVertex,
    fragmentShader: trailFragment,
    uniforms: {
      uTrail: { value: vectors() },
      uTrailStrength: { value: new Array<number>(COUNT).fill(0) },
      uVelocity: { value: 0 },
    },
  });

  constructor() {
    this.scene.add(new Mesh(this.geometry, this.material));
  }

  render(renderer: WebGLRenderer, target: WebGLRenderTarget, input: Input) {
    const { uTrail, uTrailStrength, uVelocity } = this.material.uniforms;
    const strength: number[] = uTrailStrength.value;
    uVelocity.value = input.velocity;

    for (let i = COUNT - 1; i > 0; i--) {
      this.points[i].lerp(this.points[i - 1], 0.499);
      uTrail.value[i].copy(this.points[i]);
      strength[i] = MathUtils.lerp(strength[i], strength[i - 1] * 0.99, 0.499);
    }
    this.points[0].copy(input.uv);
    uTrail.value[0].copy(input.uv);
    strength[0] = Math.min(input.velocity * COUNT, 1);

    renderer.setRenderTarget(target);
    renderer.clear();
    renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.geometry.dispose();
    this.material.dispose();
  }
}
