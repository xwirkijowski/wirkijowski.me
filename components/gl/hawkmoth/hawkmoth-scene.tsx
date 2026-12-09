"use client";

import { useRef, type ReactNode } from "react";
import { HawkmothStage } from "./hawkmoth-stage";

export function HawkmothScene({ children }: { children?: ReactNode }) {
  const end = useRef<HTMLElement>(null);

  return (
    <>
      <HawkmothStage end={end} />
      <section ref={end} className="h-vh" />
    </>
  );
}
