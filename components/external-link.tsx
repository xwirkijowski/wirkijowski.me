import clsx from "clsx";
import type { AnchorHTMLAttributes } from "react";

const UTM_SOURCE = "wirkijowski.me";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "target"> & {
  href: string;
};

function withUtmSource(href: string) {
  const url = new URL(href);
  if (!url.searchParams.has("utm_source")) url.searchParams.set("utm_source", UTM_SOURCE);
  return url.toString();
}

export function ExternalLink({ href, className, rel = "noopener", ...props }: Props) {
  return <a {...props} data-sfx href={withUtmSource(href)} rel={rel} target={"_blank"} className={clsx("link", className)} />;
}
