import type { TBook } from "@/lib/books";
import clsx from "clsx";
import type { CSSProperties } from "react";

import styles from "./book.module.css";

const SCALING = 10;
const REFERENCE_H = 24;
const PERSPECTIVE = 1500;
export const NORMALIZATION_FACTOR = 1;

function getSize( { height, width, thickness }: TBook["cover"], normalization: number ) {
  const h = (REFERENCE_H + (height - REFERENCE_H) * (1 - normalization)) * SCALING;
  const w = h * (width / height);
  const t = h * (thickness / height);

  return {
    height: h,
    width: w,
    thickness: t,
  }
}

export function Book ({ book, open, onToggle, onHover, normalization = NORMALIZATION_FACTOR }: {
  book: TBook,
  open: boolean,
  onToggle: (v: TBook) => void,
  onHover?: () => void,
  normalization?: number
}) {
  const { height, width, thickness } = getSize(book.cover, normalization);

  return (
    <div style={{
      "--height": height + "px",
      "--width": width + "px",
      "--thickness": thickness + "px",
      "--w": width,
      "--t": thickness,
      "--p": PERSPECTIVE,
      "--angle": open ? "90deg" : "0deg",
      "--cover-image": book.cover.image ? `url(${book.cover.image.src})` : undefined,
      "--cover-color": book.cover.background,
      "--text-color": book.cover.color || '#000000',
    } as CSSProperties} className={styles.slot} data-open={open}>
      <div
        className={styles.book}
        onClick={() => onToggle(book)}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") onHover?.();
        }}
      >
        <div className={styles.spine}>
          <span className={clsx(styles.spineText, "font-sans")}>{book.title}</span>
        </div>
        <div className={styles.cover} />
      </div>
    </div>
  )
}
