import { SectionTag } from "@/components/section-tag";

type Experience = {
  id: number
  role: string
  org: string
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
    role: "Web Developer & Systems Administrator",
    org: "Amateur e-Sports",
    location: "Remote",
    highlight: "Game & Voice Hosting",
    start: "Jul 2015",
    end: "Jan 2018",
  }, {
    id: 3,
    role: "Web Developer",
    org: "Freelance",
    location: "Remote",
    start: "Aug 2015",
    end: "Aug 2020",
  }, {
    id: 4,
    role: "Web Developer Intern",
    org: "Agenza Studio",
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
    highlight: "Custom Web Solutions",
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
    location: "Remote",
    start: "Mar 2025",
    end: "Sep 2025",
  }, {
    id: 11,
    role: "Founding Engineer",
    org: "EmbedBase",
    highlight: "Failed Vectorization Startup",
    location: "Remote",
    start: "Apr 2025",
    end: "Mar 2026"
  }, {
    id: 12,
    role: "Founding Engineer",
    org: "Agent Monitor",
    highlight: "0 → 1 in 3.5 weeks",
    location: "Remote",
    start: "Aug 2025",
  }, {
    id: 13,
    role: "Principal Engineer",
    org: "YOSA",
    location: "Remote",
    start: "Sep 2025",
  }, {
    id: 14,
    role: "Head of Product Engineering",
    org: "Top Online",
    location: "Remote",
    start: "Sep 2025",
  }
].sort((a,b) => b.id - a.id) satisfies Experience[];

export function WorkLife () {
  return (
    <>
      <SectionTag label={"Work life"} />
      <div className={"flex flex-col"}>
        {DATA.map((e, i) => (
          <div className={"flex gap-4 items-center py-3 not-last:border-b"} key={e.id}>
            {/*<span className={"tabular-nums text-foreground/50"}>{i + 1}</span>*/}
            <div className={"flex gap-4 items-center mr-auto"}>
              <span className={"font-medium"}>{e.org}</span>
              <span className={"text-foreground/50"}>{e.role}</span>
            </div>
            <div className={"flex gap-4 text-right items-center"}>
              <span>{e.highlight}</span>
              <span className={"text-sm text-foreground/50"}>{e.start} - {e.end || "present"}</span>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}