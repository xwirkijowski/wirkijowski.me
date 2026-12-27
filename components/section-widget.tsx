"use client";

import clsx from "clsx";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const FOOTER_GAP = 16;

type Section = {
  element: HTMLElement;
  label: string;
};

export function SectionWidget() {
  const [sections, setSections] = useState<Section[]>([]);
  const [active, setActive] = useState(0);
  const [hidden, setHidden] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const isHome = usePathname() === "/";

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("main h2")).filter((element) => element.checkVisibility());
    setSections(elements.map((element) => ({ element, label: element.textContent ?? "" })));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(elements.indexOf(entry.target as HTMLElement));
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const hasSections = sections.length > 0;

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!hasSections || !footer) return;

    const update = () => {
      const nav = navRef.current;
      if (!nav) return;
      setHidden(nav.getBoundingClientRect().bottom + FOOTER_GAP >= footer.getBoundingClientRect().top);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [hasSections]);

  if (!isHome || !hasSections) return null;

  return (
    <nav
      ref={navRef}
      aria-label="Sections"
      aria-hidden={hidden}
      inert={hidden}
      className={clsx(
        "not-xl:hidden fixed left-4 top-1/2 -translate-y-1/2 z-99 flex flex-col gap-2 transition-opacity",
        hidden && "opacity-0",
      )}
    >
      {sections.map(({ element, label }, index) => (
        <button
          key={label}
          type={"button"}
          onClick={() => element.scrollIntoView({ behavior: "smooth", block: "center" })}
          className={clsx(
            "flex gap-2 text-left uppercase transition-colors",
            index === active ? "text-foreground" : "text-foreground/50 hover:text-foreground",
          )}
        >
          <span className={"tabular-nums"}>{(index + 1).toString().padStart(2, "0")}</span>
          {/*<span>{label}</span>*/}
        </button>
      ))}
    </nav>
  );
}
