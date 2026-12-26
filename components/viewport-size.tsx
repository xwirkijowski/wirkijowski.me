"use client";

import { useEffect, useRef } from "react";

export function ViewportSize () {
  const sizeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const onResize = () => {
      if (sizeRef.current) sizeRef.current.textContent = `${window.innerWidth}×${window.innerHeight}`;
    };

    onResize();
    window.addEventListener("resize", onResize);

    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <div aria-hidden className={"flex items-center px-2 text-xs tabular-nums not-md:hidden"}>
      <span><span className={"text-foreground/50"}>VP </span><span ref={sizeRef}>0×0</span></span>
    </div>
  );
}
