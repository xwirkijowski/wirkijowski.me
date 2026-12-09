"use client";

import {
  ASCII_CHARACTERS_GLYPH,
  loadMonoFont,
} from "@/components/gl/shared";
import { Canvas, type CanvasProps } from "@react-three/fiber";
import { ASCII, EffectComposer } from "@react-three/postprocessing";
import clsx from "clsx";
import { useEffect, useRef, useState } from "react";

type AsciiSettings = {
  characters: string;
  cellSize: number;
  fontSize: number;
};

export type AsciiCanvasProps =Pick<CanvasProps, "camera" | "children" | "className" | "dpr" | "orthographic"> & {
  ascii?: Partial<AsciiSettings>;
};

const DEFAULT_ASCII: AsciiSettings = {
  characters: ASCII_CHARACTERS_GLYPH,
  cellSize: 8,
  fontSize: 72,
};

export const AsciiCanvas = ({ ascii, camera, children, className, dpr = 1, orthographic }: AsciiCanvasProps) => {
  const container = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [font, setFont] = useState<string>();

  useEffect(() => {
    loadMonoFont().then(setFont);
  }, []);

  useEffect(() => {
    if (!container.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={container}
      aria-hidden
      className={clsx("invert dark:invert-0 dark:mix-blend-screen", className)}
    >
      {font && (
        <Canvas linear flat dpr={dpr} orthographic={orthographic} camera={camera} frameloop={visible ? "always" : "never"}>
          <EffectComposer>
            <ASCII font={font} {...DEFAULT_ASCII} {...ascii} />
          </EffectComposer>
          {children}
        </Canvas>
      )}
    </div>
  );
};
