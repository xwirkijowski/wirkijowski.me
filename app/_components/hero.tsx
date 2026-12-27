import { ExternalLink } from "@/components/external-link";

export function Hero () {
  return (
    <section className={"p-4 pb-32 sm:pb-16 h-screen"}>
      <div className={"max-w-6xl w-full h-full mx-auto flex flex-col gap-4 items-start justify-end"}>
        <div className={"flex flex-col gap-4 items-start"}>
          <div className={"flex flex-row gap-2"}>
            <span className={"bg-foreground text-background border p-2 uppercase"}>Open to new roles</span>
          </div>
          <h1 className={"text-6xl font-bold font-pixel uppercase"}>Sebastian Wirkijowski</h1>
          <p className={"text-lead"}>Software Engineer</p>
        </div>
        
        <div style={{ display: "grid", gridTemplateColumns: "repeat(12, 1fr)"}} className={"w-full gap-2 border-t pt-4"}>
          <p className={"col-span-12 sm:col-span-5"}>
            I take SaaS products from idea, through architecture to production, and lead the teams that build them.
          </p>
          <p className={"col-span-12 sm:col-span-5"}>
            Head of Product Engineering at <ExternalLink href={"https://toponline.pl"}>Top Online</ExternalLink>. Principal Engineer at <ExternalLink href={"https://yosa.ai"}>YOSA</ExternalLink>, Founding Engineer at <ExternalLink href={"https://agentmonitor.io"}>Agent Monitor</ExternalLink>.
          </p>
        </div>
      </div>
    </section>
  )
}