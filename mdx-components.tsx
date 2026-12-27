import { Callout } from "@/components/callout";
import type { MDXComponents } from "mdx/types";
import Link from "next/link";

const components: MDXComponents = {
  Callout,
  a: ({ href = "", ...props }) => <Link data-sfx {...props} href={href} className={"link"} />,
  h2: (props) => <h2 {...props} className={"text-2xl font-bold font-pixel"} />,
  h3: (props) => <h3 {...props} className={"text-lg font-bold font-pixel"} />,
  ul: (props) => <ul {...props} className={"list-disc pl-5 flex flex-col gap-1"} />,
}

export function useMDXComponents(): MDXComponents {
  return components
}
