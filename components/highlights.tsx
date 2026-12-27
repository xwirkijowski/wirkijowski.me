type Highlight = {
  value: string
  label: string
}

export function Highlights ({ items, compact = false }: { items: Highlight[], compact?: boolean }) {
  return (
    <dl className={`grid grid-flow-col auto-cols-fr border-b ${compact ? "divide-x group-hover:border-foreground group-hover:divide-foreground transition-colors duration-50" : "gap-4 pb-4"}`}>
      {items.map(({ value, label }, index) => (
        <div key={index} className={`flex flex-col-reverse justify-end gap-1 ${compact ? "px-4 py-3 transition-colors duration-50" : ""}`}>
          <dt className={`text-foreground/50 ${compact ? "text-xs" : "text-sm"}`}>{label}</dt>
          <dd className={`font-bold font-pixel ${compact ? "text-xl" : "text-3xl"}`}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
