import { Copyright } from "@/components/copyright";
import { FunFacts } from "@/components/fun-facts";
import { LocalizedPhrase } from "@/components/localized-phrase/localized-phrase";
import { GlyphScene } from "@/components/gl/ascii-glyph";
import { MintFieldScene } from "@/components/gl/mint-field/mint-field-scene";
import clsx from "clsx";
import { AnchorHTMLAttributes } from "react";

const CELL_CLASS = "flex p-4 border-b border-r";
const BUTTON_CLASS = "gap-1 hover:bg-foreground hover:text-background hover:before:content-['>']";

const FooterCellAnchor = ({children, icon, ...props}: AnchorHTMLAttributes<HTMLAnchorElement> & {icon?: string}) => (
  <a {...props} data-sfx className={clsx(CELL_CLASS, BUTTON_CLASS)}>
    {children}
    {icon ? <i className={`ml-auto decorator hn hn-${icon}`}></i> : <span className={"ml-auto decorator"}>↗</span>}
  </a>
)

const FOOTER_DATA = {
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/wirkijowski/", icon: "linkedin" },
    { label: "GitHub", href: "https://github.com/xwirkijowski/", icon: "github" },
    { label: "BlueSky", href: "https://bsky.app/profile/wirkijowski.bsky.social", icon: "bluesky" },
    { label: "Twitter / X", href: "https://x.com/xwirkijowski", icon: "x" },
    // { label: "Instagram", href: "#", icon: "instagram" },
  ],
  facts: [
    "The Death's-head hawkmoth can produce a sharp squeak when alarmed by forcing air through their proboscis. Adults use that short sturdy proboscis to pierce honeycomb and feed on honey, sneaking past guard bees using chemical mimicry.",
    "In 1947, operators of the Harvard Mark II found a moth stuck in a relay and taped it into the logbook as the first actual case of a bug being found.",
    "The moth on the poster for The Silence of the Lambs is a Death's-head hawkmoth.",
    "Mint spreads sideways through runners, which is why gardeners often keep it in pots.",
    "Botanically speaking, a tomato is not just a fruit but a berry.",
    "Adult silkmoths emerge without working mouthparts. They cannot eat, and live only long enough to mate and lay eggs.",
  ]
} satisfies {
  links: {
    label: string
    href: string
    icon?: string
  }[],
  facts: string[]
}

export const Footer = () => {
  return (
    <footer className="p-4 pb-16">
      <div className={"max-w-6xl mx-auto flex flex-col text-sm"}>
        <div className="border border-b-0 overflow-clip bg-background">
          <MintFieldScene />
        </div>
        <div className={"grid sm:grid-cols-2 lg:grid-cols-4 border border-b-0 border-r-0"}>
          {FOOTER_DATA.links.map(({label, href, icon}) => (
            <FooterCellAnchor key={label} href={href} icon={icon} target={"_blank"}>{label}</FooterCellAnchor>
          ))}
        </div>
        <div className="flex items-center justify-center border border-t-0 overflow-clip">
          <GlyphScene />
        </div>
        <FunFacts facts={FOOTER_DATA.facts} />
        <div className={"flex flex-row gap-4 pt-4 justify-between text-xs text-foreground/50"}>
          <p><Copyright /></p>
          <span className={"decorator not-md:hidden"}>+</span>
          <p className={"text-center not-sm:hidden"}><LocalizedPhrase phrase={"thanks"} /></p>
          <span className={"decorator not-md:hidden"}>+</span>
          <p className={"text-end not-sm:hidden"}>Curiosity for better tomorrow</p>
        </div>
      </div>
    </footer>
  )
}