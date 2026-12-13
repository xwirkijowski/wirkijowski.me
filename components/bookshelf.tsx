"use client";

import type { TBook } from "@/lib/books";
import { toHsl } from "@/lib/color";
import { useState } from "react";

import bookSelectSound from "@/assets/sound-effects/book-select.mp3";
import bookCloseSound from "@/assets/sound-effects/book-close.mp3";
import bookHoverSound from "@/assets/sound-effects/ui-hover.mp3";

import { Book, NORMALIZATION_FACTOR } from "@/components/book";
import { SectionTag } from "@/components/section-tag";
import styles from "./bookshelf.module.css";
import { useSound } from "@/hooks/use-sound";
import { Range } from "@/components/range";
import Link from "next/link";

type TSortingMode = {
  label: string;
  fn: (a: TBook, b: TBook) => number;
};

// title.replace(/^the /i, "")

const NEUTRAL_SATURATION = 0.15;

const SORTING_MODES: TSortingMode[] = [
  { label: "Default", fn: () => 0 },
  { label: "Alphabetical", fn: (a, b) => a.title.localeCompare(b.title, "en") },
  { label: "Height", fn: (a, b) => a.cover.height - b.cover.height },
  { 
    label: "Cover color", 
    fn: (a: TBook, b: TBook)=> {
      const ca = toHsl(a.cover.background);
      const cb = toHsl(b.cover.background);
      const na = ca.s < NEUTRAL_SATURATION;
      const nb = cb.s < NEUTRAL_SATURATION;
  
      if (na !== nb) return na ? 1 : -1;
      if (na) return cb.l - ca.l;
      return ca.h - cb.h;
    }
  },
];

export function Bookshelf({ books }: { books: TBook[] }) {
  const [active, setActive] = useState<TBook|null>(books[1] ?? null);

  const selectSound = useSound(bookSelectSound);
  const closeSound = useSound(bookCloseSound);
  const hoverSound = useSound(bookHoverSound);
  
  const [normalizeFactor, setNormalizeFactor] = useState<number>(NORMALIZATION_FACTOR);

  const [sortingModeIndex, setSortingModeIndex] = useState(0);
  const sortingMode = SORTING_MODES[sortingModeIndex];

  const [optionsOpen, setOptionsOpen] = useState(false);

  return (
    <>
      <div className={styles.header}>
        <SectionTag label={"Bookshelf"} />
        <button
          type={"button"}
          className={styles.optionsToggle}
          aria-expanded={optionsOpen}
          aria-controls={"bookshelf-options"}
          data-sfx
          onClick={() => setOptionsOpen((v) => !v)}
        >
          {optionsOpen ? "Hide options" : "Options"}
        </button>
      </div>
      <div className={styles.bookshelf} data-options={optionsOpen ? "open" : "hidden"}>
        <div className={styles.main}>
          <div className={styles.scroller}>
            <div className={styles.row}>
              {[...books].sort(sortingMode.fn).map((book) => (
                <Book
                  normalization={normalizeFactor}
                  key={book.slug}
                  book={book}
                  open={active?.slug === book.slug}
                  onHover={hoverSound}
                  onToggle={(value) => {
                    setActive((previousValue) => {
                      if (value.slug !== previousValue?.slug) {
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
            <div className={styles.details}>
              <p>{active?.title}</p>
              <p className={styles.author}>by {active?.author}</p>
              <div className={styles.actions}>
                {active.hasNotes && (
                  <Link className={styles.notesLink} data-sfx href={`/book/${active.slug}`}>
                    Check notes →
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>
        <div id={"bookshelf-options"} className={styles.sidebar} hidden={!optionsOpen}>
          <div className={styles.scaling}>
            <div className={styles.scalingHeader}>
              <label htmlFor={"book-scaling"} className={styles.scalingLabel}>Scaling</label>
              <button
                className={styles.resetButton}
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
            <p id={"book-scaling-description"} className={styles.scalingDescription}>
              <span>Real size</span>
              <span className={styles.scalingMax}>Uniform</span>
            </p>
          </div>
          <div role={"group"} aria-labelledby={"book-sorting"} className={styles.sorting}>
            <span id={"book-sorting"} className={styles.sortingLabel}>Sorting</span>
            {SORTING_MODES.map((mode, index) => (
             <button
               data-sfx
               key={mode.label} 
               disabled={sortingModeIndex === index}
               aria-pressed={sortingModeIndex === index}
               className={styles.sortingButton}
               onClick={() => setSortingModeIndex(index)}
             >
               {mode.label}
             </button>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
