"use client";

import { Button } from "@/components/button";
import { SectionTag } from "@/components/section-tag";
import { useHydrated } from "@/lib/use-hydrated";
import clsx from "clsx";
import { useEffect, useRef, useState } from "react";

const PAGE_SIZE = 5;

type Experience = {
  id: number
  role: string
  org: string
  parent?: string
  highlight?: string
  location?: string
  description?: string
  start: string
  end?: string
}

const DATA = [
  {
    id: 1,
    role: "Web / PHP Development Intern",
    org: "Goleniów Municipal Office",
    location: "Goleniów, Poland",
    highlight: "First WordPress website",
    description: "Faculty of Administration and Social Affairs. Here I made my first steps into the world of programming and general web development. Gained entry level knowledge of how servers work, what is FTP, SFTP, HTTP, SSH and how to manually deploy websites.",
    start: "Jul 2015",
    end: "Aug 2015",
  }, {
    id: 2,
    role: "Web Developer & Systems Admin",
    org: "Amateur e-Sports",
    location: "Remote",
    highlight: "Self-hosted game servers at 15",
    start: "Jul 2015",
    end: "Jan 2018",
  }, {
    id: 3,
    role: "Web Developer",
    org: "Freelance",
    highlight: "5 years of client sites",
    location: "Remote",
    start: "Aug 2015",
    end: "Aug 2020",
  }, {
    id: 4,
    role: "Web Developer Intern",
    org: "Agenza Studio",
    highlight: "First agency workflow",
    location: "Hybrid",
    start: "May 2019",
    end: "Jun 2019",
  }, {
    id: 5,
    role: "Freelance",
    org: "e-Commerce Stores",
    location: "Remote",
    highlight: "Niche Clothing Dropshipping",
    start: "2020",
    end: "2021",
  }, {
    id: 6,
    role: "IT Specialist",
    org: "Achterland",
    location: "Morgenitz, Germany",
    start: "Jul 2020",
    end: "Aug 2022",
  }, {
    id: 7,
    role: "Software Engineer & Consultant",
    org: "WXGroup",
    location: "Remote",
    highlight: "Own studio since 2020",
    start: "Aug 2020",
  }, {
    id: 8,
    role: "Consultant",
    org: "Achterland",
    location: "Morgenitz, Germany",
    start: "Aug 2022",
    end: "Jul 2024",
  }, {
    id: 9,
    role: "Manager",
    org: "Achterland",
    location: "Morgenitz, Germany",
    start: "Jul 2024",
  }, {
    id: 10,
    role: "Full-Stack Engineer",
    org: "YOSA",
    parent: "Top Online",
    highlight: "Promoted to Principal in 6 mo",
    location: "Remote",
    start: "Mar 2025",
    end: "Sep 2025",
  }, {
    id: 11,
    role: "Founding Engineer",
    org: "EmbedBase",
    parent: "Top Online",
    highlight: "Failed Vectorization Startup",
    location: "Remote",
    start: "Apr 2025",
    end: "Mar 2026"
  }, {
    id: 12,
    role: "Founding Engineer",
    org: "Agent Monitor",
    parent: "Top Online",
    highlight: "0 → 1 in 3.5 weeks",
    location: "Remote",
    start: "Aug 2025",
  }, {
    id: 13,
    role: "Principal Engineer",
    org: "YOSA",
    parent: "Top Online",
    location: "Remote",
    start: "Sep 2025",
  }, {
    id: 14,
    role: "Head of Product Engineering",
    org: "Top Online",
    highlight: "Engineering across 4 products",
    location: "Remote",
    start: "Oct 2025",
  }
].sort((a,b) => b.id - a.id) satisfies Experience[];

const GROUPS = [...DATA.reduce(
  (groups, e) => groups.set(e.org, [...(groups.get(e.org) ?? []), e]),
  new Map<string, Experience[]>(),
)].map(([org, roles]) => ({ org, parent: roles[0].parent, roles }));

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function toMonthMidpoint(value: string, edge: "start" | "end") {
  const [first, second] = value.split(" ");
  if (!second) return Number(first) * 12 + (edge === "start" ? 0 : 11) + 0.5;
  return Number(second) * 12 + MONTHS.indexOf(first) + 0.5;
}

const TIMELINE = DATA
  .map((e) => ({
    ...e,
    from: toMonthMidpoint(e.start, "start"),
    to: e.end ? toMonthMidpoint(e.end, "end") : null,
  }))
  .sort((a, b) => a.from - b.from || a.id - b.id);

function currentMonthMidpoint() {
  const now = new Date();
  return now.getFullYear() * 12 + now.getMonth() + 0.5;
}

const AXIS_START = Math.floor(Math.min(...TIMELINE.map((e) => e.from)) / 12) * 12;

type TimelineProps = {
  hovered: number | null
  onHover: (id: number | null) => void
}

function Timeline ({ hovered, onHover }: TimelineProps) {
  const hydrated = useHydrated();
  const axisEnd = hydrated ? currentMonthMidpoint() : AXIS_START + 12;
  const span = axisEnd - AXIS_START;
  const toPercent = (month: number) => `${((month - AXIS_START) / span) * 100}%`;

  const years = Array.from({ length: Math.ceil(span / 12) }, (_, i) => AXIS_START / 12 + i);
  const months = Array.from({ length: Math.ceil(span) }, (_, i) => AXIS_START + i);
  const active = TIMELINE.find((e) => e.id === hovered);

  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (hydrated && scroller) scroller.scrollLeft = scroller.scrollWidth;
  }, [hydrated]);

  return (
    <div className={clsx("flex flex-col gap-2 py-3 border-y transition-opacity duration-100", !hydrated && "opacity-0")}>
      <div className={"flex justify-between gap-4 text-sm"}>
        <span className={clsx(!active && "opacity-50")}>{active ? `${active.org} — ${active.role}` : "Hover a block"}</span>
        <span className={"opacity-50 tabular-nums"}>{active ? `${active.start} - ${active.end || "present"}` : `${AXIS_START / 12} - present`}</span>
      </div>
      <div ref={scrollerRef} className={"overflow-x-auto"}>
        <div className={"flex flex-col gap-2 min-w-[40rem] md:min-w-0"}>
          <div className={"relative"}>
            <div aria-hidden className={"absolute inset-0 pointer-events-none"}>
              {years.map((year) => (
                <div key={year} className={"absolute inset-y-0 border-l"} style={{ left: toPercent(year * 12) }} />
              ))}
            </div>
            <div className={"relative flex flex-col py-0.5"} onPointerLeave={() => onHover(null)}>
              {TIMELINE.map((e) => (
                <div
                  key={e.id}
                  data-sfx-hover
                  aria-label={`${e.org}, ${e.role}, ${e.start} - ${e.end || "present"}`}
                  onPointerEnter={() => onHover(e.id)}
                  className={"relative h-4"}
                >
                  <div
                    className={clsx(
                      "absolute inset-y-0.5 min-w-1.5 bg-foreground transition-opacity duration-100",
                      hovered !== null && hovered !== e.id && "opacity-20",
                    )}
                    style={{ left: toPercent(e.from), width: toPercent(AXIS_START + (e.to ?? axisEnd) - e.from) }}
                  />
                </div>
              ))}
            </div>
          </div>
          <div aria-hidden className={"flex flex-col"}>
            <div className={"relative h-2 border-t"}>
              {months.map((month) => (
                <div
                  key={month}
                  className={clsx(
                    "absolute top-0 w-px bg-border",
                    month % 12 === 0 ? "h-2" : month % 3 === 0 ? "h-1.5" : "h-1 not-md:hidden",
                  )}
                  style={{ left: toPercent(month) }}
                />
              ))}
            </div>
            <div className={"relative h-4 text-xs opacity-50 tabular-nums"}>
              {years.map((year) => (
                <span key={year} className={"absolute pl-1"} style={{ left: toPercent(year * 12) }}>
                  &apos;{String(year).slice(2)}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function WorkLife () {
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [hover, setHover] = useState<{ id: number, source: "chart" | "table" } | null>(null);
  const chartHovered = hover?.source === "chart" ? hover.id : null;
  const hoveredOrg = hover ? DATA.find((e) => e.id === hover.id)?.org : undefined;
  const isCompanyDimmed = (org: string) => hoveredOrg !== undefined && org !== hoveredOrg;


  return (
    <>
      <SectionTag label={"Work life"} />
      <Timeline hovered={hover?.id ?? null} onHover={(id) => setHover(id === null ? null : { id, source: "chart" })} />
      <div className={"flex flex-col md:grid md:grid-cols-[minmax(10rem,2fr)_minmax(0,3fr)_minmax(0,2.5fr)_auto]"}>
        {GROUPS.slice(0, visible).map((group) => (
          <div className={"flex flex-col border-b md:grid md:grid-cols-subgrid md:col-span-full"} key={group.org}>
            <div className={clsx("flex flex-col justify-center py-3 md:col-start-1 md:row-start-1 md:border-r md:pr-4 transition-colors duration-100", group.roles.length > 1 ? "border-b" : "not-md:border-b", isCompanyDimmed(group.org) && "text-foreground/30")}>
              <span className={"font-medium"}>{group.org}</span>
              {group.parent && <span className={"text-xs opacity-50"}>{group.parent}</span>}
            </div>
            {group.roles.length > 1 && (
              <div aria-hidden className={"relative not-md:hidden md:col-start-1 md:border-r"} style={{ gridRow: `2 / span ${group.roles.length - 1}` }}>
                <svg className={"absolute inset-0 size-full stroke-border pointer-events-none"}>
                  <line x1={"0"} y1={"0"} x2={"100%"} y2={"100%"} vectorEffect={"non-scaling-stroke"} />
                </svg>
              </div>
            )}
            {group.roles.map((e) => (
              <div
                key={e.id}
                data-sfx-hover
                onPointerEnter={() => setHover({ id: e.id, source: "table" })}
                onPointerLeave={() => setHover(null)}
                className={clsx(
                  "group flex flex-wrap gap-x-4 gap-y-1 items-center py-3 not-last:border-b md:grid md:grid-cols-subgrid md:col-start-2 md:col-span-3 md:pl-4 hover:bg-foreground hover:text-background transition-colors duration-50",
                  chartHovered === e.id && "bg-foreground text-background",
                  isCompanyDimmed(e.org) && "text-foreground/30",
                )}
              >
                <span className={clsx("opacity-50 group-hover:opacity-100", chartHovered === e.id && "opacity-100")}>{e.role}</span>
                <span className={"md:text-right"}>{e.highlight}</span>
                <span className={clsx("text-sm opacity-50 tabular-nums md:text-right group-hover:opacity-100", chartHovered === e.id && "opacity-100")}>{e.start} - {e.end || "present"}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      {GROUPS.length > PAGE_SIZE && (
      <div className={"flex gap-2 justify-end"}>
        {visible < GROUPS.length ? (
          <>
            <Button size={"sm"} variant={"ghost"} onClick={() => setVisible(GROUPS.length)}>Load all</Button>
            <Button size={"sm"}  onClick={() => setVisible((v) => v + PAGE_SIZE)}>Load more</Button>
          </>
        ) : (
          <Button size={"sm"}  onClick={() => setVisible(PAGE_SIZE)}>Collapse</Button>
        )}
      </div>
      )}
    </>
  )
}
