"use client";

import { useEffect, useRef } from "react";

const format = (value: number) => String(Math.round(value)).padStart(4, "0");

export function CursorPosition () {
  const xRef = useRef<HTMLSpanElement>(null);
  const yRef = useRef<HTMLSpanElement>(null);
  const scrollRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      if (xRef.current) xRef.current.textContent = format(event.clientX);
      if (yRef.current) yRef.current.textContent = format(event.clientY);
    };

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const percent = max > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / max) * 100))) : 0;
      if (scrollRef.current) scrollRef.current.textContent = `${String(percent).padStart(3, "0")}%`;
    };

    const observer = new ResizeObserver(onScroll);
    observer.observe(document.body);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div aria-hidden className={"flex items-center gap-3 px-2 text-xs tabular-nums"}>
      <span className={"pointer-coarse:hidden"}><span className={"text-foreground/50"}>X </span><span ref={xRef}>0000</span></span>
      <span className={"pointer-coarse:hidden"}><span className={"text-foreground/50"}>Y </span><span ref={yRef}>0000</span></span>
      <span><span className={"text-foreground/50"}>S </span><span ref={scrollRef}>000%</span></span>
    </div>
  );
}
