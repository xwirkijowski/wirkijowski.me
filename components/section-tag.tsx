type Props = {
  index?: number
  label: string
}

export const SectionTag = ({ index, label }: Props) => (
  <div className={"inline-flex flex-row gap-2 w-fit leading-[1.5] items-center"}>
    <span className={"flex flex-row bg-background border"}>
      <span className={"w-3 bg-[repeating-linear-gradient(-45deg,var(--color-border)0,var(--color-border)_1px,transparent_1px,transparent_3.5px)]"} />
      {!!index && (
        <span className={"flex px-2 border-r text-foreground/50 tabular-nums"}>{index?.toString().padStart(2, "0")}</span>
      )}
    </span>
    <h2 className={"uppercase"}>{label}</h2>
  </div>
)