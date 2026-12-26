type Props = {
  index?: boolean
  label: string
}

export const SectionTag = ({ index = true, label }: Props) => (
  <div className={"mt-4 inline-flex flex-row gap-2 w-fit leading-[1.5] items-center"}>
    <span className={"flex flex-row bg-background border"}>
      <span className={"w-3 bg-stripes"} />
      {index && (
        <span className={"flex px-2 border-l text-foreground/50 tabular-nums [counter-increment:section] before:content-[counter(section,decimal-leading-zero)]"} />
      )}
    </span>
    <h2 className={"uppercase"}>{label}</h2>
  </div>
)