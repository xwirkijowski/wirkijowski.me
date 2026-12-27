import type { TECHNOLOGIES } from "@/data/technologies";
import { resolveTechnology } from "@/lib/resolve-technology";
import Image from "next/image";

export function TechnologyIcon ({ id }: { id: keyof typeof TECHNOLOGIES }) {
  const { label, src } = resolveTechnology(id);

  return (
    <li tabIndex={0} className={"group/icon relative flex h-5 min-w-5 items-center justify-center"}>
      {src
        ? <Image src={src} alt={""} width={20} height={20} unoptimized className={"size-5 object-contain dark:invert"} />
        : <span aria-hidden className={"text-xs uppercase"}>{label}</span>}
      <span className={"absolute bottom-full left-1/2 -translate-x-1/2 mb-1 w-max z-10 pointer-events-none bg-foreground text-background px-1.5 py-0.5 text-xs opacity-0 group-hover/icon:opacity-100 group-focus-visible/icon:opacity-100 transition-opacity duration-50"}>
        {label}
      </span>
    </li>
  );
}
