import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBookSlugsWithNotes, getBookWithNotes } from "@/lib/books";
import { toStaticParams } from "@/lib/collection";
import Image from "next/image";

type Props = {
  params: Promise<{ slug: string }>
};

export async function generateStaticParams() {
  return toStaticParams(await getBookSlugsWithNotes());
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const result = await getBookWithNotes(slug);
  if (!result) return {};

  const { book } = result;
  return {
    title: `${book.title} by ${book.author} - WXME`,
    description: book.subtitle,
  };
}

export default async function BookPage({ params }: Props) {
  const { slug } = await params;
  const result = await getBookWithNotes(slug);
  if (!result) notFound();

  const { book, Content } = result;

  return (
    <main className={"pt-32 pb-16 px-4"}>
      <article className={"flex flex-col gap-4 max-w-3xl mx-auto"}>
        <header className={"flex flex-col gap-2 border-b pb-4"}>
          {!!book.cover.image && <Image src={book.cover.image} width={128} alt={book.title} />}
          <h1 className={"text-4xl font-bold font-sans"}>{book.title}</h1>
          {!!book.subtitle && <p className={"text-lead"}>{book.subtitle}</p>}
          <p className={"text-foreground/50"}>by {book.author}</p>
        </header>
        <Content />
      </article>
    </main>
  );
}
