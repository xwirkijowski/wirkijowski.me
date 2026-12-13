import { existsSync, readdirSync } from "node:fs";
import path from "node:path";

const CONTENT_DIR = path.join(process.cwd(), "content");

export function getSlugs(collection: string) {
  const dir = path.join(CONTENT_DIR, collection);
  if (!existsSync(dir)) return [];

  return readdirSync(dir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.slice(0, -".mdx".length));
}

export function toStaticParams(slugs: string[]) {
  return slugs.length > 0 ? slugs.map((slug) => ({ slug })) : [{ slug: "__none__" }];
}

export function byOrder<T extends { order?: number; title: string }>(a: T, b: T) {
  return (a.order ?? Infinity) - (b.order ?? Infinity) || a.title.localeCompare(b.title, "en");
}
