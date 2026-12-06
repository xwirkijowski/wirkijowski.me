"use client";

import {
  ASCII_CHARACTERS_GLYPH,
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

type AsciiCanvasProps = Pick<CanvasProps, "camera" | "children" | "className" | "dpr"> & {
  ascii?: Partial<AsciiSettings>;
};

const DEFAULT_ASCII: AsciiSettings = {
  characters: ASCII_CHARACTERS_GLYPH,
  cellSize: 8,
  fontSize: 72,
};

export const AsciiCanvas = ({ ascii, camera, children, className, dpr = 1 }: AsciiCanvasProps) => {
  const container = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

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
      <Canvas linear flat dpr={dpr} camera={camera} frameloop={visible ? "always" : "never"}>
        <EffectComposer>
          <ASCII font={"monospace"} {...DEFAULT_ASCII} {...ascii} />
        </EffectComposer>
        {children}
      </Canvas>
    </div>
  );
};
