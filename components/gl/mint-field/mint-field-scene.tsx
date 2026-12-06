"use client";

import { AsciiCanvas } from "@/components/gl/ascii-canvas";
import {
  ASCII_CHARACTERS_MINTS,
} from "@/components/gl/shared";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import { MintField } from "./field";

const Field = () => {
  const field = useMemo(() => new MintField(), []);

  useEffect(() => () => field.dispose(), [field]);

  useFrame((_, delta) => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    field.update(Math.min(delta, 0.1));
  });

  return <primitive object={field} />;
};

export const MintFieldScene = () => (
  <AsciiCanvas
    className={"h-96 w-full"}
    camera={{ fov: 7, position: [0, 8.3, 36.6], rotation: [-0.14, 0, 0] }}
    dpr={2}
    ascii={{ characters: ASCII_CHARACTERS_MINTS, cellSize: 12 }}
  >
    <Field />
    <ambientLight intensity={1.5} />
    <directionalLight position={[-3, 4, 2]} intensity={1.7} />
  </AsciiCanvas>
);
