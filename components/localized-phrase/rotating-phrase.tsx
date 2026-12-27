"use client";

import type { TLocalizedText } from "@/components/localized-phrase/phrases";
import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const HOLD_MS = 3000;
const ROLL_MS = 300;

export function RotatingPhrase ({ options, className }: { options: TLocalizedText[], className?: string }) {
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState<number>();
  const sizer = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (options.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setInterval(() => setIndex((i) => (i + 1) % options.length), HOLD_MS + ROLL_MS);
    return () => clearInterval(id);
  }, [options.length]);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(entry.borderBoxSize[0].inlineSize));
    observer.observe(sizer.current!);
    return () => observer.disconnect();
  }, []);

  const { lang, text } = options[index % options.length];
  const transition = { duration: ROLL_MS / 1000, ease: "easeOut" } as const;

  return (
    <motion.span initial={false} animate={{ width }} transition={transition} className={clsx("relative inline-block overflow-hidden whitespace-nowrap align-bottom", className)}>
      <span ref={sizer} lang={lang} aria-hidden className={"invisible inline-block"}>{text}</span>
      <AnimatePresence initial={false}>
        <motion.span
          key={lang}
          lang={lang}
          dir={"auto"}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={transition}
          className={"absolute left-0 top-0"}
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  );
}
