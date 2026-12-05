"use client";

import { ASCII_CHARACTERS } from "@/components/gl/shared";
import {
  Canvas,
  useFrame,
} from "@react-three/fiber";
import {
  ASCII,
  EffectComposer,
} from "@react-three/postprocessing";
import React, {
  Suspense,
  useRef,
} from "react";
import {
  Center,
  Resize,
  useGLTF,
} from "@react-three/drei";
import {
  Group,
  Mesh,
} from "three";

export function Glyph() {
  const { nodes, materials } = useGLTF('/glyph.gltf');

  const meshRef = useRef<Group>(null);
  const deltaMultiplier = 0.25;

  useFrame((_, delta) => {
    const group = meshRef.current;
    if (!group) return;

    group.rotation.y += delta * deltaMultiplier;

    if (group.rotation.y >= Math.PI / 2) group.rotation.y -= Math.PI;
  });

  return (
    <group ref={meshRef}>
      <Resize scale={10}>
        <Center>
          <mesh
            geometry={(nodes.mesh_0 as Mesh).geometry}
            rotation={[Math.PI, 0, 0]}
          >
            <meshLambertMaterial />
          </mesh>
        </Center>
      </Resize>
    </group>
  )
}

useGLTF.preload('/glyph.gltf')

export const GlyphScene = () => {
  return (
    <div className={"h-64 w-128 invert dark:invert-0 dark:mix-blend-screen"}>
      <Canvas
        linear
        flat
        dpr={1}
        camera={{
          fov: 27,
          position: [0,0,17.5],
        }}
      >
        <EffectComposer>
          <ASCII
            font={"monospace"}
            cellSize={8}
            characters={ASCII_CHARACTERS}
            fontSize={72}
          />
        </EffectComposer>
        <Suspense fallback={null}>
          <Glyph />
        </Suspense>
        <ambientLight intensity={1.4} />
        <directionalLight position={[0, 3, 2]} intensity={2} />
      </Canvas>
    </div>
  )
}