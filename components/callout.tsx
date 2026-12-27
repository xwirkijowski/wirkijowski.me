import type { ReactNode } from "react";

type Props = {
  title?: string
  children: ReactNode
}

export function Callout ({ title = "Note", children }: Props) {
  return (
    <aside className={"flex border"}>
      <span aria-hidden className={"w-3 shrink-0 border-r bg-stripes"} />
      <div className={"flex flex-col gap-2 p-4"}>
        <span className={"text-sm uppercase text-foreground/50"}>{title}</span>
        {children}
      </div>
    </aside>
  );
}
