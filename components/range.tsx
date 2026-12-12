import clsx from "clsx";
import type { CSSProperties, InputHTMLAttributes } from "react";

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "value" | "min" | "max" | "className"> & {
  value: number;
  min?: number;
  max?: number;
  className?: string;
};

const THUMB_CLASS = clsx(
  "[&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:size-(--thumb)",
  "[&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:size-(--thumb)",
);

const TRAVEL = "calc(var(--progress) * (100% - var(--thumb)))";

export function Range({ value, min = 0, max = 100, className, ...props }: Props) {
  const progress = max > min ? Math.min(1, Math.max(0, (value - min) / (max - min))) : 0;

  return (
    <div
      className={clsx("relative border h-[calc(var(--thumb)+2px)] [--thumb:0.75rem]", className)}
      style={{ "--progress": progress } as CSSProperties}
    >
      <input
        {...props}
        type={"range"}
        min={min}
        max={max}
        value={value}
        className={clsx(
          "peer absolute inset-0 z-10 m-0 size-full appearance-none opacity-0 cursor-pointer disabled:cursor-not-allowed",
          THUMB_CLASS,
        )}
      />
      <span
        className={"decorator absolute inset-0 bg-stripes peer-disabled:opacity-50"}
        style={{ clipPath: `inset(0 calc(100% - ${TRAVEL}) 0 0)` }}
      />
      <span
        className={"decorator absolute inset-y-0 w-(--thumb) bg-foreground outline-offset-1 outline-foreground peer-focus-visible:outline peer-disabled:opacity-50"}
        style={{ left: TRAVEL }}
      />
    </div>
  );
}
