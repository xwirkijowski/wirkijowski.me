import { Bookshelf } from "@/components/bookshelf";
import { HawkmothScene } from "@/components/gl/hawkmoth/hawkmoth-scene";
import { SectionTag } from "@/components/section-tag";
import { SectionWidget } from "@/components/section-widget";
import type { Metadata } from "next";
import { Products } from "@/app/_components/products";
import { Hero } from "@/app/_components/hero";
import { getBooks } from "@/lib/books";
import { getProjects } from "@/lib/projects";
import { WorkLife } from "@/app/_components/work-life";
import { Age } from "@/app/_components/age";
import { LocalizedPhrase } from "@/components/localized-phrase/localized-phrase";

export const metadata: Metadata = {
  title: "Sebastian Wirkijowski - Software Engineer",
  robots: { index: true },
}

const HOME_PRODUCTS = ["agent-monitor", "yosa", "ai-raport", "hyperbny-os"];

export default async function Home() {
  const books = await getBooks();
  const products = await getProjects("product");

  return (
    <>
      <SectionWidget />
      <Hero />
      <HawkmothScene />
      <main className={"pt-12 pb-4 px-4 mt-[23px]"}>
        <div className={"flex gap-4 flex-col max-w-6xl mx-auto [counter-reset:section]"}>
          <SectionTag label={"Short introduction"} />
          <div className={"flex flex-col md:flex-row bg-background/10 backdrop-blur-sm border"}>
            <div aria-hidden className={"relative flex flex-1 not-md:border-b md:border-r p-8"}>
              <svg className={"absolute inset-0 size-full stroke-border pointer-events-none"}>
                <line x1={"0"} y1={"0"} x2={"100%"} y2={"100%"} />
                <line x1={"100%"} y1={"0"} x2={"0"} y2={"100%"} />
              </svg>
            </div>
            <div className={"flex flex-col flex-1 p-8 gap-2"}>
              <p><LocalizedPhrase />,</p>
              <p>I'm Sebastian, a <span className={"tabular-nums"}><Age /></span> y/o developer from Poland.</p>
              <p>My first contact with coding was in 2013, when I started tinkering with HTML, CSS and simple JavaScript. In my teens I've built websites, own apps and grew my little gaming news website.</p>
              <p>Now I'm a generalist who loves solving problems through code, architecture and design. The only thing that drives me is curiosity.</p>
            </div>
          </div>
          <Products products={HOME_PRODUCTS.flatMap((slug) => products.filter((product) => product.slug === slug))} />
          <WorkLife />
          <SectionTag label={"Interests"} />
          <SectionTag label={"My Spotify playlist"} />
          <Bookshelf books={books} />
        </div>
      </main>

    </>
  );
}
