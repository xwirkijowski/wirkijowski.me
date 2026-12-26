"use client";

import { Button } from "@/components/button";
import { useState } from "react";

export function FunFacts ({ facts }: { facts: string[] }) {
  const [index, setIndex] = useState(0);
  const step = (by: number) => setIndex((i) => (i + by + facts.length) % facts.length);

  return (
    <div className={"flex flex-col gap-2 p-4 border border-t-0"}>
      <div className={"flex items-center justify-between gap-4"}>
        <span className={"uppercase text-foreground/50"}>Did you know?</span>
        <div className={"flex items-center gap-2"}>
          <span className={"text-xs text-foreground/50 tabular-nums"}>{index + 1}/{facts.length}</span>
          <Button size={"xs-icon"} aria-label={"Previous fact"} onClick={() => step(-1)}>←</Button>
          <Button size={"xs-icon"} aria-label={"Next fact"} onClick={() => step(1)}>→</Button>
        </div>
      </div>
      <p aria-live={"polite"} className={"min-h-[3lh] md:min-h-[2lh]"}>{facts[index]}</p>
    </div>
  );
}
