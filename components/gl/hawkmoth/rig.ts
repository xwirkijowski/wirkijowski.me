import {
  AnimationMixer, Box3, CanvasTexture, Color, DoubleSide, Group, MathUtils, Matrix4, Mesh, Object3D, PerspectiveCamera,
  Scene, ShaderMaterial, Vector2, Vector3, WebGLRenderer, WebGLRenderTarget,
} from "three";
import type { GLTF } from "three/addons/loaders/GLTFLoader.js";
import { createAtlas } from "./atlas";
import { CONFIG, LOOKS, type Look } from "./config";
import { Input } from "./input";
import { asciiFragment, quadVertex, surfaceFragment, surfaceVertex } from "./shaders";
import { Trail } from "./trail";

type Frame = {
  renderer: WebGLRenderer;
  scene: WebGLRenderTarget;
  trail: WebGLRenderTarget;
  width: number;
  height: number;
  progress: number;
  elapsed: number;
  delta: number;
};

const easeInOutQuart = (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);

function viewFrame(eye: Vector3, target: Vector3) {
  return new Matrix4()
    .lookAt(eye, target, Object3D.DEFAULT_UP)
    .scale(new Vector3().setScalar(eye.distanceTo(target)))
    .setPosition(target);
}

function fixed(matrix: Matrix4) {
  const group = new Group();
  group.matrixAutoUpdate = false;
  group.matrix.copy(matrix);
  return group;
}

export class HawkmothRig {
  readonly input = new Input();
  readonly ascii: ShaderMaterial;
  private stage = new Scene();
  private camera = new PerspectiveCamera(CONFIG.fov.desktop, 1, 0.1, 1000);
  private startCamera = new PerspectiveCamera(CONFIG.fov.desktop, 1, 0.1, 1000);
  private startCenter = new Vector3();
  private rise = new Group();
  private sway = new Group();
  private trail = new Trail();
  private atlas: Record<"dark" | "light", CanvasTexture>;
  private reveal = { value: 0 };
  private materials: { look: Look; material: ShaderMaterial }[] = [];
  private mixer: AnimationMixer;
  private duration: number;
  private follow: Object3D;
  private lookAt: Object3D;
  private wings: Object3D[];
  private flapPhase = 0;
  private swayPhase = 0;

  constructor(gltf: Pick<GLTF, "scene" | "animations">, font: string) {
    this.atlas = {
      dark: createAtlas(CONFIG.ascii.ink.dark.weight, font),
      light: createAtlas(CONFIG.ascii.ink.light.weight, font),
    };
    const model = gltf.scene.clone(true);
    const find = (name: string) => {
      const object = model.getObjectByName(name);
      if (!object) throw new Error(`Missing node: ${name}`);
      return object;
    };
    const paint = (object: Object3D, material: ShaderMaterial) =>
      object.traverse((child) => {
        if (child instanceof Mesh) child.material = material;
      });

    const branch = this.surface(LOOKS.branch);
    paint(find("Mint"), branch);
    paint(find("Foliage"), branch);
    paint(find("Moth"), this.surface(LOOKS.moth));
    paint(find("Body"), this.surface(LOOKS.body));
    paint(find("Skull"), this.surface(LOOKS.skull));
    const flowers = model.getObjectByName("Flowers");
    if (flowers) paint(flowers, this.surface(LOOKS.flowers));

    this.follow = find("camera-follow");
    this.lookAt = find("camera-lookAt");
    this.wings = ["FrontWing-L", "FrontWing-R", "BackWing-L", "BackWing-R"].map(find);

    const clip = gltf.animations[0];
    this.duration = clip.duration;
    this.mixer = new AnimationMixer(model);
    this.mixer.clipAction(clip).play();

    this.mixer.setTime(0);
    const { follow, lookAt } = CONFIG.originalStartView;
    const pivot = viewFrame(this.follow.position, this.lookAt.position).multiply(
      viewFrame(new Vector3(...follow), new Vector3(...lookAt)).invert(),
    );
    const anchor = fixed(pivot);
    const restore = fixed(pivot.clone().invert());

    restore.add(model);
    this.sway.add(restore);
    anchor.add(this.sway);
    this.rise.add(anchor);
    this.stage.add(this.rise);

    this.stage.updateMatrixWorld(true);
    const bounds = new Box3().setFromObject(find("Moth")).union(new Box3().setFromObject(find("Body")));
    bounds.getCenter(this.startCenter);
    this.startCamera.position.copy(this.follow.position);
    this.startCamera.lookAt(this.lookAt.position);

    this.ascii = new ShaderMaterial({
      vertexShader: quadVertex,
      fragmentShader: asciiFragment,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      uniforms: {
        tDiffuse: { value: null },
        tMouseTrail: { value: null },
        tAtlas: { value: this.atlas.dark },
        uResolution: { value: new Vector2(1, 1) },
        uGranularity: { value: CONFIG.ascii.granularity },
        uCharactersLimit: { value: CONFIG.ascii.charLimit },
        uTime: { value: 0 },
        uMatrix: { value: false },
        uColor: { value: new Color(CONFIG.ascii.color) },
        uInkGain: { value: CONFIG.ascii.ink.dark.gain },
        uAccentColor: { value: new Color() },
        uInvert: { value: false },
      },
    });
  }

  connectTheme() {
    const root = document.documentElement;
    const apply = () => {
      const theme = root.dataset.theme === "light" ? "light" : "dark";
      const accent = getComputedStyle(root).getPropertyValue(CONFIG.ascii.accentProperty).trim();
      const { uniforms } = this.ascii;
      uniforms.tAtlas.value = this.atlas[theme];
      uniforms.uInkGain.value = CONFIG.ascii.ink[theme].gain;
      uniforms.uInvert.value = theme === "light";
      uniforms.uAccentColor.value.set(accent).convertLinearToSRGB();
    };
    const observer = new MutationObserver(apply);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    apply();
    return () => observer.disconnect();
  }

  private surface(look: Look) {
    const material = new ShaderMaterial({
      vertexShader: surfaceVertex,
      fragmentShader: surfaceFragment,
      side: DoubleSide,
      transparent: true,
    });
    material.uniforms = {
      uTint: { value: new Vector3(...look.tint) },
      uLightDir: { value: new Vector3(...look.lightDir) },
      uBrightness: { value: look.brightness },
      uNormalStrength: { value: look.normalStrength },
      uReveal: this.reveal,
    };
    this.materials.push({ look, material });
    return material;
  }

  update({ renderer, scene, trail, width, height, progress, elapsed, delta }: Frame) {
    const desktop = innerWidth > CONFIG.breakpoint;
    const out = MathUtils.clamp((progress - 0.5) * 2, 0, 1);
    this.input.update(delta);

    this.mixer.setTime(Math.min(progress * this.duration, this.duration - 0.001));
    this.flap(progress * this.duration, delta);
    this.drift(progress > 0.15 ? 0.85 : 0, delta);
    this.pulse(elapsed);

    this.rise.position.y = desktop ? out * CONFIG.rise : 0;
    this.reveal.value = easeInOutQuart(out);
    this.ascii.uniforms.uTime.value = 0.2 * easeInOutQuart(out);
    this.ascii.uniforms.uMatrix.value = progress > 0.5;

    this.camera.fov = desktop ? CONFIG.fov.desktop : CONFIG.fov.mobile;
    this.camera.aspect = width / height;
    this.camera.position.copy(this.follow.position);
    this.camera.lookAt(this.lookAt.position);
    this.frameHero(desktop, progress, width, height);

    this.trail.render(renderer, trail, this.input);
    renderer.setRenderTarget(scene);
    renderer.clear();
    renderer.render(this.stage, this.camera);
    renderer.setRenderTarget(null);

    this.ascii.uniforms.tDiffuse.value = scene.texture;
    this.ascii.uniforms.tMouseTrail.value = trail.texture;
    this.ascii.uniforms.uResolution.value.set(width, height);
  }

  private frameHero(desktop: boolean, progress: number, width: number, height: number) {
    const { camera, startCamera } = this;
    startCamera.fov = camera.fov;
    startCamera.aspect = camera.aspect;
    startCamera.updateProjectionMatrix();
    startCamera.updateMatrixWorld();
    const ndc = this.startCenter.clone().project(startCamera);

    const hold = 1 - MathUtils.smoothstep(progress, 0, CONFIG.hero.releaseAt);
    const lift = CONFIG.hero.lift[desktop ? "desktop" : "mobile"];
    const shiftX = -ndc.x * hold;
    const shiftY = lift * hold;
    camera.setViewOffset(width, height, (-shiftX * width) / 2, (shiftY * height) / 2, width, height);
  }

  private flap(seconds: number, delta: number) {
    const rev = MathUtils.smoothstep(seconds, 1.5, 2.6);
    const air = MathUtils.smoothstep(seconds, 2.85, 3.15);
    const amplitude = MathUtils.degToRad(7 * rev * (1 - air) + 51 * air);
    this.flapPhase += delta * Math.PI * 2 * MathUtils.lerp(11, 3.5, air);

    const front = Math.sin(this.flapPhase) * amplitude;
    const back = Math.sin(this.flapPhase - 0.2) * amplitude * 0.92;
    const [frontL, frontR, backL, backR] = this.wings;
    frontL.rotation.z = front;
    frontR.rotation.z = -front;
    backL.rotation.z = back;
    backR.rotation.z = -back;
  }

  private drift(boost: number, delta: number) {
    this.swayPhase += delta * MathUtils.lerp(0.5, 20, 0.5);
    const w = this.swayPhase * 0.15 * boost * 2;
    const amplitude = MathUtils.lerp(0.2, 1, boost);
    const { position, rotation } = this.sway;
    position.x = MathUtils.lerp(position.x, Math.sin(w * 1.7) * 0.025 * amplitude, 0.05);
    position.y = MathUtils.lerp(position.y, Math.sin(w * 1.1) * 0.025 * 0.6 * amplitude, 0.05);
    rotation.y = MathUtils.lerp(rotation.y, this.input.mouse.x * 0.0025, 0.1);
    rotation.x = MathUtils.lerp(rotation.x, -this.input.mouse.y * 0.0015, 0.1);
  }

  private pulse(elapsed: number) {
    const k = MathUtils.pingpong(elapsed / CONFIG.pulseSeconds);
    for (const { look, material } of this.materials) {
      if (look.pulseTo === undefined) continue;
      material.uniforms.uBrightness.value = MathUtils.lerp(look.brightness, look.pulseTo, k);
    }
  }

  dispose() {
    this.trail.dispose();
    this.atlas.dark.dispose();
    this.atlas.light.dispose();
    this.ascii.dispose();
    this.materials.forEach(({ material }) => material.dispose());
  }
}
