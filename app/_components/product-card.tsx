"use client";

import { Highlights } from "@/components/highlights";
import type { TProject } from "@/lib/projects";
import Image from "next/image";
import Link from "next/link";

const pixelLoader = ({ src }: { src: string }) => `/_next/image?url=${encodeURIComponent(src)}&w=64&q=75`;

export function ProductCard ({ product }: { product: TProject }) {
  return (
    <li className={"flex"}>
      <Link data-sfx href={`/project/${product.slug}`} className={"group flex flex-col w-full border bg-background/10 backdrop-blur-sm hover:border-foreground transition-colors duration-50"}>
        <div className={"relative border-b group-hover:border-foreground transition-colors duration-50"}>
          <Image src={product.image ?? "/placeholder.svg"} alt={""} width={640} height={360} unoptimized className={"w-full aspect-video object-cover bg-[url(/placeholder.svg)] bg-[length:100%_100%]"} />
          {product.image && <Image loader={pixelLoader} src={product.image} alt={""} width={64} height={36} className={"absolute inset-0 size-full object-cover grayscale [image-rendering:pixelated] transition-opacity duration-100 group-hover:opacity-0 group-focus-visible:opacity-0 not-[@media(hover:hover)]:hidden"} />}
        </div>
        {!!product.highlights && <Highlights items={product.highlights} compact />}
        <div className={"flex flex-col gap-1 p-4"}>
          <h3 className={"font-medium"}>{product.title}</h3>
          {!!product.description && <p className={"text-sm text-foreground/50"}>{product.description}</p>}
        </div>
      </Link>
    </li>
  );
}
