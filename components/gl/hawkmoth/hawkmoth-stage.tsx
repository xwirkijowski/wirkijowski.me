"use client";

import { ScreenQuad, useFBO } from "@react-three/drei";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { Suspense, use, useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { HalfFloatType, MathUtils } from "three";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { loadMonoFont } from "@/components/gl/shared";
import { CONFIG, MODEL_URL } from "./config";
import { HawkmothRig } from "./rig";

const draco = new DRACOLoader();

type SceneProps = { end: RefObject<HTMLElement | null>; onReady: () => void };

function readProgress(end: HTMLElement | null) {
  if (!end) return 0;
  return 1 - MathUtils.clamp(end.getBoundingClientRect().top / end.offsetTop, 0, 1);
}

function Hawkmoth({ end, onReady }: SceneProps) {
  const gltf = useLoader(GLTFLoader, MODEL_URL, (loader) => loader.setDRACOLoader(draco));
  const font = use(loadMonoFont());
  const rig = useMemo(() => new HawkmothRig(gltf, font), [gltf, font]);
  const { width, height } = useThree((state) => state.size);
  const options = { type: HalfFloatType, stencilBuffer: false };
  const sceneTarget = useFBO(width, height, options);
  const trailTarget = useFBO(Math.round(width / 4), Math.round(height / 4), { ...options, depthBuffer: false });
  const progress = useRef<number | null>(null);
  const ready = useRef(false);

  useEffect(() => {
    const disconnectInput = rig.input.connect();
    const disconnectTheme = rig.connectTheme();
    return () => {
      disconnectInput();
      disconnectTheme();
      rig.dispose();
    };
  }, [rig]);

  useFrame(({ gl, scene, camera, clock }, frameDelta) => {
    const delta = Math.min(frameDelta, 0.1);
    const goal = readProgress(end.current);
    progress.current = MathUtils.damp(progress.current ?? goal, goal, CONFIG.scrollDamping, delta);

    rig.update({
      renderer: gl,
      scene: sceneTarget,
      trail: trailTarget,
      width,
      height,
      progress: progress.current,
      elapsed: clock.elapsedTime,
      delta,
    });
    gl.render(scene, camera);

    const fade = MathUtils.smoothstep(progress.current, 0, CONFIG.scrollFade.end);
    gl.domElement.style.opacity = String(MathUtils.lerp(1, CONFIG.scrollFade.opacity, fade));

    if (!ready.current) {
      ready.current = true;
      onReady();
    }
  }, 1);

  return (
    <ScreenQuad>
      <primitive object={rig.ascii} attach="material" />
    </ScreenQuad>
  );
}

export function HawkmothStage({ end }: { end: RefObject<HTMLElement | null> }) {
  const [ready, setReady] = useState(false);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 bg-background">
      <Canvas flat dpr={[1, 2]} gl={{ alpha: false, antialias: false, stencil: false }}>
        <Suspense fallback={null}>
          <Hawkmoth end={end} onReady={() => setReady(true)} />
        </Suspense>
      </Canvas>
      <div
        className={`absolute inset-0 bg-background transition-opacity delay-1000 duration-1000 ease-[cubic-bezier(0.76,0,0.24,1)] ${ready ? "opacity-0" : "opacity-100"}`}
      />
    </div>
  );
}
