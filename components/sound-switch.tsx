"use client";

import { useSound } from "@/hooks/use-sound";
import { useSoundSettings } from "@/lib/sound-context";
import clsx from "clsx";

import click from "@/assets/sound-effects/button-click-1.wav";

export const SoundSwitch = () => {
  const { enabled, ready, toggle } = useSoundSettings();
  const playClick = useSound(click, { ignoreMute: true });

  return (
    <div className={"flex flex-row"}>
      <button
        type="button"
        aria-label={`Enable sound`}
        aria-pressed={enabled}
        disabled={!ready}
        onClick={() => {
          toggle();
          if (!enabled) playClick();
        }}
        className={clsx(
          "cursor-pointer transition-opacity",
          "p-1 border-l flex items-center"
        )}
      >
        <i aria-hidden className={clsx(
         "hn",
         enabled ? "hn-sound-on-solid" : "hn-sound-mute",
        )}></i>
      </button>
    </div>
  )
}
