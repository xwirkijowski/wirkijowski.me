import { Bookshelf } from "@/components/bookshelf";
import { HawkmothScene } from "@/components/gl/hawkmoth/hawkmoth-scene";
import { SectionTag } from "@/components/section-tag";
import { SectionWidget } from "@/components/section-widget";
import type { Metadata } from "next";
import { Hero } from "@/app/_components/hero";

export const metadata: Metadata = {
  title: "Sebastian Wirkijowski - Software Engineer"
}

export default function Home() {
  return (
    <>
      <SectionWidget />
      <Hero />
      <HawkmothScene />

      <main className={"pt-12 pb-4 px-4 mt-[23px]"}>
        <div className={"flex gap-4 flex-col max-w-6xl mx-auto"}>
          <SectionTag index={1} label={"Short introduction"} />
          <div className={"flex flex-col md:flex-row bg-background/10 backdrop-blur-sm border"}>

            <div className={"flex max-w-sm not-md:border-b md:border-r p-8"}>
            </div>
            <div className={"flex flex-col flex-1 p-8"}>
              <span>Hello there,</span>
              <p>nothing to see here yet, I'm just trying some stuff out</p>
              <p></p>
            </div>
          </div>
          <SectionTag index={2} label={"Products I've built"} />
          <SectionTag index={3} label={"Personal projects"} />
          <SectionTag index={6} label={"My tech stack"} />
          <SectionTag index={7} label={"Interests"} />
          <SectionTag index={4} label={"My Spotify playlist"} />
          <SectionTag index={5} label={"Bookshelf"} />
          <Bookshelf />
        </div>
      </main>

    </>
  );
}
