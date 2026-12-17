import { ExternalLink } from "@/components/external-link";

export function Hero () {
  return (
    <section className={"p-4 pb-32 sm:pb-16 h-screen"}>
      <div className={"max-w-6xl w-full h-full mx-auto flex flex-col gap-4 items-start justify-end"}>
        <div className={"flex flex-col gap-4 items-start"}>
          <div className={"flex flex-row gap-2"}>
            <span className={"bg-foreground text-background border p-2 uppercase"}>Open to new roles</span>
            <a data-sfx className={"bg-background border p-2 uppercase"} target={"_blank"} href={"https://cal.com/wirkijowski/intro"}>Book a call</a>
          </div>
          <h1 className={"text-6xl font-bold font-pixel uppercase"}>Sebastian Wirkijowski</h1>
          <p className={"text-lead"}>Software Engineer</p>
        </div>
        
        <div style={{ display: "grid", gridTemplateColumns: "repeat(12, 1fr)"}} className={"w-full gap-2 border-t pt-4"}>
          <p className={"col-span-12 sm:col-span-5"}>
            I take SaaS products from idea, through architecture to production, and lead the teams that build them.
          </p>
          <p className={"col-span-12 sm:col-span-5"}>
            Head of Product Engineering at <ExternalLink href={"https://toponline.pl"}>Top Online</ExternalLink>. Principal Engineer at <ExternalLink href={"https://airaport.pl"}>AI Raport</ExternalLink> and <ExternalLink href={"https://agentmonitor.io"}>Agent Monitor</ExternalLink>.
          </p>
          <p className={"col-span-12 sm:col-span-2"}>Exploring code since since I was 12 years old.</p>
        </div>
      </div>
    </section>
  )
}