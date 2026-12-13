import { Copyright } from "@/components/copyright";
import { GlyphScene } from "@/components/gl/ascii-glyph";
import { MintFieldScene } from "@/components/gl/mint-field/mint-field-scene";
import clsx from "clsx";
import Link, { LinkProps } from "next/link";
import {
  AnchorHTMLAttributes,
  HTMLAttributes,
  ReactNode,
} from "react";

const CELL_CLASS = "flex p-4 border-b";
const BUTTON_CLASS = "gap-1 hover:bg-foreground hover:text-background hover:before:content-['>']";

const FooterCell = ({className, children}: HTMLAttributes<HTMLDivElement>) => (
  <div className={clsx(CELL_CLASS, "uppercase bg-foreground/10", className)}>
    {children}
  </div>
)

const FooterCellButton = ({children, href, disabled, ...props}: LinkProps & { children?: ReactNode, disabled?: boolean }) => (
  <Link {...props} data-sfx aria-disabled={disabled || undefined} className={clsx(CELL_CLASS, BUTTON_CLASS)} href={disabled ? "#" : href}>
    {children}
    <span className={"ml-auto decorator"}>[soon]</span>
  </Link>
)

const FooterCellAnchor = ({children, icon, ...props}: AnchorHTMLAttributes<HTMLAnchorElement> & {icon?: string}) => (
  <a {...props} data-sfx className={clsx(CELL_CLASS, BUTTON_CLASS)}>
    {children}
    {icon ? <i className={`ml-auto decorator hn hn-${icon}`}></i> : <span className={"ml-auto decorator"}>↗</span>}
  </a>
)

const FooterColumn = ({ children, className, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div {...props} className={clsx("flex flex-1 flex-col -mb-px border-r", "after:flex-1 after:-mt-px after:border-b after:content-['']", className)}>{children}</div>
)

const FOOTER_DATA = {
  columns: [
    {
      label: "Projects",
      contents: [
        { label: "AI Index", href: "/projects/ai-index/", disabled: true },
        { label: "YOSA", href: "/projects/yosa/", disabled: true },
        { label: "Agent Monitor", href: "/projects/agent-monitor/", disabled: true },
        { label: "EmbedBase", href: "/projects/embedbase/", disabled: true },
        { label: "Hestia", href: "/projects/hestia/", disabled: true },
        { label: "Prometheus", href: "/projects/prometheus/", disabled: true },
        { label: "More...", href: "/projects/", disabled: true },
      ]
    },
    {
      label: "Impact Studies",
      contents: [
        { label: "Top Online", href: "/studies/toponline/", disabled: true },
        { label: "Achterland", href: "/studies/achterland/", disabled: true },
        { label: "More...", href: "/studies/", disabled: true },
      ]
    },
    {
      label: "Free Tools",
      contents: [
        { label: "Color Scale Generator", href: "/tools/color-scale-generator/", disabled: true },
      ]
    },
    { contents: [] },
    {
      label: "Connect",
      contents: [
        { label: "LinkedIn", href: "https://www.linkedin.com/in/wirkijowski/", icon: "linkedin" },
        { label: "GitHub", href: "https://github.com/xwirkijowski/", icon: "github" },
        { label: "BlueSky", href: "https://bsky.app/profile/wirkijowski.bsky.social", icon: "bluesky" },
        { label: "Twitter / X", href: "https://x.com/xwirkijowski", icon: "x" },
        // { label: "Instagram", href: "#", icon: "instagram" },
      ]
    },
  ],
  fact: "The Death's-head hawkmoth can produce a sharp squeak when alarmed by forcing air through their proboscis. Adults use that short sturdy proboscis to pierce honeycomb and feed on honey, sneaking past guard bees using chemical mimicry."
} satisfies {
  columns: {
    label?: string
    contents?: {
      label: string
      href: string
      disabled?: boolean
      icon?: string
    }[]
  }[],
  fact: string
}

export const Footer = () => {
  return (
    <footer className="p-4 pb-16">
      <div className={"max-w-6xl mx-auto flex flex-col text-sm"}>
        <div className="border border-b-0 overflow-clip bg-background">
          <MintFieldScene />
        </div>
        <div className={"grid xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 border border-r-0"}>
          {FOOTER_DATA.columns.map((col, i) => (
            <FooterColumn key={`col-${i}`} className={col.contents.length === 0 ? "not-lg:hidden" : undefined}>
              {!!col.label && <FooterCell>{col.label}</FooterCell>}
              {col.contents.map(({label, href, ...props}) => (
                href.startsWith("http")
                  ? <FooterCellAnchor key={label} href={href} {...props} target={"_blank"}>{label}</FooterCellAnchor>
                  : <FooterCellButton key={label} href={href} {...props}>{label}</FooterCellButton>
              ))}
            </FooterColumn>
          ))}
        </div>
        <div className="flex items-center justify-center border border-t-0 overflow-clip">
          <GlyphScene />
        </div>
        <div className={"flex flex-col gap-2 p-4 border border-t-0"}>
          <span className={"uppercase text-foreground/50"}>Did you know?</span>
          <p>{FOOTER_DATA.fact}</p>
        </div>
        <div className={"flex flex-row gap-4 pt-4 justify-between text-xs text-foreground/50"}>
          <p><Copyright /></p>
          <span className={"decorator not-md:hidden"}>+</span>
          <p className={"text-center not-sm:hidden"}>Made in Wrocław</p>
          <span className={"decorator not-md:hidden"}>+</span>
          <p className={"text-end not-sm:hidden"}>Curiosity for better tomorrow</p>
        </div>
      </div>
    </footer>
  )
}