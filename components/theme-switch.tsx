"use client";

import { useSound } from "@/hooks/use-sound";
import { useHydrated } from "@/lib/use-hydrated";
import clsx from "clsx";
import { useTheme } from "next-themes";

import click from "@/assets/sound-effects/button-click-1.wav";
import clickDisabled from "@/assets/sound-effects/button-click-1-disabled.wav";

const THEME_DATA = [
  { label: "Light", value: "light", icon: "sun" },
  { label: "Dark", value: "dark", icon: "moon" },
  { label: "System", value: "system", icon: "retro-pc" },
]

export const ThemeSwitch = () => {
  const { theme, setTheme } = useTheme();
  const hydrated = useHydrated();

  const playClick = useSound(click);
  const playClickDisabled = useSound(clickDisabled);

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
            onClick={() => {
              if (isActive) {
                playClickDisabled();
              } else {
                playClick();
              }
              setTheme(t.value)
            }}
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