import type { ComponentType } from "react";
import type { StaticImageData } from "next/image";
import { byOrder, getSlugs } from "@/lib/collection";

const COLLECTION = "books";

type TBookMetadata = {
  order?: number
  title: string
  subtitle?: string
  author: string
  cover: {
    background: string
    image?: StaticImageData
    color?: string
    height: number
    width: number
    thickness: number
  }
  hint?: string
  hasNotes?: boolean
}

export type TBook = TBookMetadata & {
  slug: string
}

async function loadBook(slug: string) {
  const mod: { default: ComponentType; metadata: TBookMetadata } = await import(`@/content/books/${slug}.mdx`);
  const book: TBook = { ...mod.metadata, slug };
  return { book, Content: mod.default };
}

export async function getBooks() {
  const books = await Promise.all(getSlugs(COLLECTION).map(async (slug) => (await loadBook(slug)).book));
  return books.sort(byOrder);
}

export async function getBookSlugsWithNotes() {
  return (await getBooks()).filter((book) => book.hasNotes).map((book) => book.slug);
}

export async function getBookWithNotes(slug: string) {
  if (!getSlugs(COLLECTION).includes(slug)) return null;

  const result = await loadBook(slug);
  return result.book.hasNotes ? result : null;
}
