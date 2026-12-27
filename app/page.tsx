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

            <div className={"flex max-w-sm not-md:border-b md:border-r p-8"}>
            </div>
            <div className={"flex flex-col flex-1 p-8"}>
              <span>Hello there,</span>
              <p>nothing to see here yet, I'm just trying some stuff out</p>
              <p></p>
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
