"use client";

import { useSound } from "@/hooks/use-sound";
import { useEffect } from "react";

import hover from "@/assets/sound-effects/ui-hover.mp3";
import click from "@/assets/sound-effects/ui-click.mp3";
import clickDisabled from "@/assets/sound-effects/ui-click-disabled.mp3";

const COOLDOWN_MS = 20;

type ListenOptions = {
  cooldownMs?: number;
  skipRepeat?: boolean;
}

function listen(
  type: "pointerover" | "click",
  onMatch: (el: Element) => void,
  { cooldownMs = 0, skipRepeat = true }: ListenOptions = {},
) {
  let last: Element | null = null;
  let lastAt = 0;

  const handler = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const el = target.closest("[data-hover-sfx]");
    if (skipRepeat) {
      if (el === last) return;
      last = el;
    }
    if (!el) return;

    const now = performance.now();
    if (now - lastAt < cooldownMs) return;
    lastAt = now;

    onMatch(el);
  };

  document.addEventListener(type, handler);
  return () => document.removeEventListener(type, handler);
}

export function HoverSfx() {
  const playHover = useSound(hover);
  const playClick = useSound(click);
  const playClickDisabled = useSound(clickDisabled);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    return listen("pointerover", playHover, { cooldownMs: COOLDOWN_MS});
  }, [playHover]);

  useEffect(() => {
    return listen("click", (el) => {
      if (el.matches("[aria-disabled='true'], :disabled")) playClickDisabled();
      else playClick();
    });
  }, [playClick, playClickDisabled]);

  return null;
}
