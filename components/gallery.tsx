"use client";

import { Button } from "@/components/button";
import clsx from "clsx";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";

type GalleryImage = {
  src: string
  alt: string
}

type Props = {
  images: GalleryImage[]
  width: number
  height: number
  columns?: 1 | 2
}

const INSET = "px-[max(1rem,calc((100%-48rem)/2))]";

export function Gallery ({ images, width, height, columns = 2 }: Props) {
  const [index, setIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const image = images[index];
  const trackRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  const updateEdges = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setEdges({ start: track.scrollLeft <= 1, end: track.scrollLeft + track.clientWidth >= track.scrollWidth - 1 });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(updateEdges);
    observer.observe(track);
    return () => observer.disconnect();
  }, [updateEdges]);

  const scroll = (by: number) => {
    const track = trackRef.current;
    const item = track?.firstElementChild;
    if (!track || !item) return;
    track.scrollBy({ left: by * (item.clientWidth + parseFloat(getComputedStyle(track).columnGap)), behavior: "smooth" });
  };

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = (by: number) => setIndex((i) => (i + by + images.length) % images.length);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  };

  return (
    <>
      <div className={"flex flex-col gap-2 mx-[calc(50%-50cqw-1rem)]"}>
        <ul ref={trackRef} onScroll={updateEdges} className={clsx("flex gap-4 overflow-x-auto py-1 snap-x snap-mandatory [scrollbar-width:none]", INSET, "scroll-px-[max(1rem,calc((100%-48rem)/2))]")}>
          {images.map(({ src, alt }, i) => (
            <li key={src} className={clsx("shrink-0 snap-start", columns === 2 ? "w-[min(23.5rem,80vw)]" : "w-[min(48rem,85vw)]")}>
              <button type={"button"} data-sfx aria-label={`Open image: ${alt}`} onClick={() => open(i)} className={"block w-full border cursor-zoom-in hover:border-foreground transition-colors duration-50"}>
                <Image src={src} alt={alt} width={width} height={height} sizes={columns === 2 ? "(min-width: 768px) 376px, 80vw" : "(min-width: 768px) 768px, 85vw"} className={"w-full h-auto bg-[url(/placeholder.svg)] bg-[length:100%_100%]"} />
              </button>
            </li>
          ))}
        </ul>
        {!(edges.start && edges.end) && (
          <div className={clsx("flex justify-end gap-2", INSET)}>
            <Button size={"xs-icon"} aria-label={"Scroll left"} disabled={edges.start} onClick={() => scroll(-1)}>←</Button>
            <Button size={"xs-icon"} aria-label={"Scroll right"} disabled={edges.end} onClick={() => scroll(1)}>→</Button>
          </div>
        )}
      </div>
      <dialog
        ref={dialogRef}
        aria-label={"Image viewer"}
        onKeyDown={onKeyDown}
        onClick={(event) => event.target === event.currentTarget && close()}
        className={"m-auto max-w-[95vw] max-h-[95vh] border bg-background text-foreground backdrop:bg-black/80"}
      >
        <div className={"flex flex-col gap-2 p-2"}>
          <div className={"flex items-center justify-between gap-4 text-sm"}>
            <span>{image.alt}</span>
            <div className={"flex items-center gap-2"}>
              <span className={"text-xs text-foreground/50 tabular-nums"}>{index + 1}/{images.length}</span>
              <Button size={"xs-icon"} aria-label={"Previous image"} onClick={() => step(-1)}>←</Button>
              <Button size={"xs-icon"} aria-label={"Next image"} onClick={() => step(1)}>→</Button>
              <Button size={"xs-icon"} aria-label={"Close"} onClick={close}>✕</Button>
            </div>
          </div>
          <Image key={image.src} src={image.src} alt={image.alt} width={width} height={height} sizes={"95vw"} style={{ width: `min(90vw, calc(80vh * ${width / height}))`, aspectRatio: width / height }} className={"h-auto max-w-full mx-auto border bg-[url(/placeholder.svg)] bg-[length:100%_100%]"} />
        </div>
      </dialog>
    </>
  );
}
