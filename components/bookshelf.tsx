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
import { Range } from "@/components/range";
import Link from "next/link";

type TSortingMode = {
  label: string;
  fn: (a: TBook, b: TBook) => number;
};

const SCALING = 10;
const REFERENCE_H = 24;
const NORMALIZATION_FACTOR = 1;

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
  
  const [normalizeFactor, setNormalizeFactor] = useState<number>(NORMALIZATION_FACTOR);

  const [sortingModeIndex, setSortingModeIndex] = useState(0);
  const sortingMode = SORTING_MODES[sortingModeIndex];

  return (
    <div className={"grid grid-cols-12 border"}>
      <div className={"col-span-12 sm:col-span-9"}>
        <div className={"overflow-x-auto overscroll-x-contain scrollbar-none py-4"}>
          <div className={"flex flex-1 flex-row w-max mx-auto items-end gap-1"}>
            {[...BOOKS].sort(sortingMode.fn).map((book) => (
              <Book
                normalization={normalizeFactor}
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
        {!!active && (
          <div className={"border-t p-2"} style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gridTemplateRows: "repeat(2, auto)",
          }}>
            <p>{active?.title}</p>
            <p className={"text-xs text-foreground/50"}>by {active?.author}</p>
            <div style={{
              display: "flex",
              gridRow: "1 / span 2",
              gridColumn: "2",
              alignItems: "center",
              justifyContent: "end",
            }}>
              {/*<Link className={"flex p-2 bg-foreground text-background text-xs"} data-sfx href={"book/"+active.id}>*/}
              {/*  Check notes →*/}
              {/*</Link>*/}
            </div>
          </div>
        )}
      </div>
      <div className={"max-sm:border-t sm:border-l col-span-12 sm:col-span-3"}>
        <div className={"text-foreground/50 flex uppercase flex-col items-stretch gap-1 p-2"}>
          <div className={"flex w-full flex-row gap-1 text-xs justify-between"}>
            <label htmlFor={"book-scaling"} className={"text-sm"}>Scaling</label>
            <button
              className={"disabled:opacity-50 hover:bg-border hover:text-foreground select-none uppercase text-xs border px-1"} 
              disabled={normalizeFactor === NORMALIZATION_FACTOR}
              data-sfx-hover
              data-sfx-click-disabled
              onClick={() => {
                closeSound();
                setNormalizeFactor(NORMALIZATION_FACTOR);
              }}
            >
              Reset
            </button>
          </div>
          <Range id={"book-scaling"} aria-describedby={"book-scaling-description"} min={0} max={1} step={0.1} value={normalizeFactor} onChange={(v) => {hoverSound(); setNormalizeFactor(parseFloat(v.currentTarget.value))}} />
          <p id={"book-scaling-description"} className={"flex w-full flex-row gap-1 text-xs justify-between"}>
            <span>Real size</span>
            <span className={"text-end"}>Uniform</span>
          </p>
        </div>
        <div role={"group"} aria-labelledby={"book-sorting"} className={"flex flex-col items-start border-t p-2 gap-1"}>
          <span id={"book-sorting"} className={"text-foreground/50 text-sm uppercase"}>Sorting</span>
          {SORTING_MODES.map((mode, index) => (
           <button
             data-sfx
             key={mode.label} 
             disabled={sortingModeIndex === index}
             aria-pressed={sortingModeIndex === index}
             className={clsx(
               "text-sm flex uppercase border flex-row w-full justify-center px-2 py-1 gap-1 hover:bg-foreground hover:text-background", 
               "disabled:opacity-50 disabled:before:content-['['] disabled:after:content-[']']"
             )} 
             onClick={() => setSortingModeIndex(index)}
           >
             {mode.label}
           </button>
          ))}
        </div>
      </div>
    </div>
  )
}
