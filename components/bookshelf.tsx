"use client";

import {
  BOOKS,
  TBook,
} from "@/data/books";
import clsx from "clsx";
import {
  type CSSProperties,
  useState,
} from "react";

import bookSelectSound from "@/assets/sound-effects/book-select.mp3";
import bookCloseSound from "@/assets/sound-effects/book-close.mp3";
import bookHoverSound from "@/assets/sound-effects/ui-hover.mp3";

import styles from "./bookshelf.module.css";
import { useSound } from "@/hooks/use-sound";

type TSortingMode = {
  label: string;
  fn: (a: TBook, b: TBook) => number;
};

const SCALING = 10;
const REFERENCE_H = 24;
const NORMALIZATION_FACTOR = 0.2;

function getSize( { height, width, thickness }: TBook["cover"], normalization: number ) {
  const h = (REFERENCE_H + (height - REFERENCE_H) * (1 - normalization)) * SCALING;

  return {
    height: h,
    width: h * (width / height),
    thickness: h * (thickness / height),
  }
}

function Book ({ book, open, onToggle, onHover, normalization = NORMALIZATION_FACTOR }: {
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

// title.replace(/^the /i, "")

const SORTING_MODES: TSortingMode[] = [
  { label: "Default", fn: () => 0 },
  { label: "Alphabetical", fn: (a, b) => a.title.localeCompare(b.title, "en") },
  { label: "Alphabetical (desc)", fn: (a, b) => b.title.localeCompare(a.title, "en") },
  { label: "Height", fn: (a, b) => a.cover.height - b.cover.height },
  { label: "Height (desc)", fn: (a, b) => b.cover.height - a.cover.height },
];

export function Bookshelf() {
  const [active, setActive] = useState<TBook|null>(BOOKS[1]);

  const selectSound = useSound(bookSelectSound);
  const closeSound = useSound(bookCloseSound);
  const hoverSound = useSound(bookHoverSound);
  
  const [normalize, setNormalize] = useState<boolean>(false);
  const [normalizeFactor, setNormalizeFactor] = useState<number>(NORMALIZATION_FACTOR);

  const [sortingModeIndex, setSortingModeIndex] = useState(0);
  const sortingMode = SORTING_MODES[sortingModeIndex];

  return (
    <div className={"flex flex-row border"}>
      <div className={"flex-1 min-w-0 overflow-x-auto overscroll-x-contain scrollbar-none py-4"}>
        <div className={"flex flex-1 flex-row w-max mx-auto items-end gap-1"}>
          {[...BOOKS].sort(sortingMode.fn).map((book) => (
            <Book
              normalization={normalize ? normalizeFactor : undefined}
              key={book.id}
              book={book}
              open={active?.id === book.id}
              onHover={hoverSound}
              onToggle={(value) => {
                setActive((previousValue) => {
                  if (value?.id !== previousValue?.id) {
                    selectSound();
                    return value;
                  } else {
                    closeSound();
                    return null;
                  }
                })
              }}
            />
          ))}
        </div>
      </div>
      <div className={"shrink-0 border-l w-64"}>
        <div className={"flex flex-col gap-1 items-start p-1"}>
          <span className={"text-foreground/50 text-sm uppercase"}>Settings</span>
          <button onClick={() => setNormalize(v => !v)}>Control Normalization</button>
          <input type={"range"} disabled={!normalize} min={0} max={1} step={0.1} value={normalizeFactor} onChange={(v) => setNormalizeFactor(parseFloat(v.currentTarget.value))} />
        </div>
        <div className={"flex flex-col items-start border-t p-1 gap-1"}>
          <span className={"text-foreground/50 text-sm uppercase"}>Sorting</span>
          {SORTING_MODES.map((mode, index) => (
           <button key={mode.label} className={clsx("cursor-pointer flex flex-row w-full justify-center px-2 gap-1 hover:bg-foreground/20", sortingModeIndex === index && "before:content-['['] after:content-[']']")} onClick={() => setSortingModeIndex(index)}>{mode.label}</button>
          ))}
        </div>
      </div>
    </div>
  )
}
