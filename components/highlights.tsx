type Highlight = {
  value: string
  label: string
}

export function Highlights ({ items }: { items: Highlight[] }) {
  return (
    <dl className={"grid grid-flow-col auto-cols-fr gap-4 border-b pb-4"}>
      {items.map(({ value, label }, index) => (
        <div key={index} className={"flex flex-col-reverse justify-end gap-1"}>
          <dt className={"text-sm text-foreground/50"}>{label}</dt>
          <dd className={"text-3xl font-bold font-pixel"}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
