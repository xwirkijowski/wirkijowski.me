"use client";

import type { TProject } from "@/lib/projects";
import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import { useState, type PointerEvent } from "react";

const PREVIEW = { width: 320, height: 180, offset: 16 };

export function ProjectRow ({ project }: { project: TProject }) {
  const [cursor, setCursor] = useState<{ x: number, y: number } | null>(null);
  const { slug, title, description, image, hasPage } = project;
  const thumbnail = image ?? "/placeholder.svg";

  const follow = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;

    const { clientX, clientY } = event;
    const { width, height, offset } = PREVIEW;
    setCursor({
      x: clientX + offset + width > document.documentElement.clientWidth ? clientX - offset - width : clientX + offset,
      y: clientY + offset + height > window.innerHeight ? clientY - offset - height : clientY + offset,
    });
  };

  const content = (
    <>
      <Image src={thumbnail} alt={""} width={96} height={54} className={"shrink-0 w-24 aspect-video object-cover border md:[@media(hover:hover)]:hidden"} />
      <span className={"flex flex-col"}>
        <span className={clsx(hasPage && "link w-fit group-hover:decoration-foreground")}>{title}</span>
        {!!description && <span className={"text-foreground/50 text-sm"}>{description}</span>}
      </span>
    </>
  );

  return (
    <li onPointerEnter={follow} onPointerMove={follow} onPointerLeave={() => setCursor(null)} onClick={() => setCursor(null)} className={"border-b"}>
      {hasPage
        ? <Link data-sfx href={`/project/${slug}`} className={"group flex items-center gap-4 py-2"}>{content}</Link>
        : <div className={"flex items-center gap-4 py-2"}>{content}</div>}
      {cursor && (
        <div aria-hidden className={"fixed z-100 pointer-events-none border bg-background not-md:hidden not-[@media(hover:hover)]:hidden"} style={{ left: cursor.x, top: cursor.y, width: PREVIEW.width }}>
          <Image src={thumbnail} alt={""} width={PREVIEW.width} height={PREVIEW.height} className={"w-full aspect-video object-cover bg-[url(/placeholder.svg)] bg-[length:100%_100%]"} />
        </div>
      )}
    </li>
  );
}
