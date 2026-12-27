import Link from "next/link";
import { buttonVariants } from "@/components/button";
import { ProductCard } from "@/app/_components/product-card";
import { SectionTag } from "@/components/section-tag";
import type { TProject } from "@/lib/projects";

export function Products ({ products }: { products: TProject[] }) {
  
  return (
    <>
      <SectionTag label={"Products I've built"} />
      <ul className={"grid gap-4 sm:grid-cols-2"}>
        {products.map((product) => <ProductCard key={product.slug} product={product} />)}
      </ul>
      <div className={"flex justify-end"}>
        <Link data-sfx href={"/projects"} className={buttonVariants({ size: "sm" })}>See more</Link>
      </div>
    </>
  )
}