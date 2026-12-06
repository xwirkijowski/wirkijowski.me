"use client";

import { useHydrated } from "@/lib/use-hydrated";
import clsx from "clsx";
import { useTheme } from "next-themes";

const THEME_DATA = [
  { label: "Light", value: "light", icon: "sun" },
  { label: "Dark", value: "dark", icon: "moon" },
  { label: "System", value: "system", icon: "retro-pc" },
]

export const ThemeSwitch = () => {
  const { theme, setTheme } = useTheme();
  const hydrated = useHydrated();

  return (
    <div className={"flex flex-row"}>
      {THEME_DATA.map((t) => {
        const isActive = hydrated && theme === t.value;

        return (
          <button
            key={t.value}
            type="button"
            aria-label={`${t.label} theme`}
            aria-pressed={isActive}
            onClick={() => setTheme(t.value)}
            className={clsx(
              !isActive && "cursor-pointer",
              "p-1 border-l flex items-center"
            )}
          >
            <i aria-hidden className={`hn hn-${t.icon}${isActive ? "-solid" : ""}`}></i>
          </button>
        )
      })}
    </div>
  )
}