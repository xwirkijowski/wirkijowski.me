"use client";

import { useRef, type ReactNode } from "react";
import { HawkmothStage } from "./hawkmoth-stage";

export function HawkmothScene({ children }: { children?: ReactNode }) {
  const end = useRef<HTMLElement>(null);

  return (
    <>
      <HawkmothStage end={end} />
      <section className="h-dvh" />
      <section className="h-[170vh]" />
      {children}
      <section ref={end} className="h-dvh" />
    </>
  );
}
