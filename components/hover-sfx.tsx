"use client";

import { useSound } from "@/hooks/use-sound";
import { useEffect } from "react";

import hover from "@/assets/sound-effects/ui-hover.mp3";
import click from "@/assets/sound-effects/ui-click.mp3";
import clickDisabled from "@/assets/sound-effects/ui-click-disabled.mp3";

const COOLDOWN_MS = 20;

type ListenOptions = {
  cooldownMs?: number;
  capture?: boolean;
}

function listen(
  type: "pointerover" | "pointerdown" | "click",
  selector: string,
  onMatch: (el: Element) => void,
  { cooldownMs = 0, capture = false }: ListenOptions = {},
) {
  let lastAt = 0;

  const handler = (event: MouseEvent) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const el = target.closest(selector);
    if (!el) return;
    if (el.contains(event.relatedTarget as Node | null)) return;

    const now = performance.now();
    if (now - lastAt < cooldownMs) return;
    lastAt = now;

    onMatch(el);
  };

  document.addEventListener(type, handler, { capture });
  return () => document.removeEventListener(type, handler, { capture });
}

export function HoverSfx() {
  const playHover = useSound(hover);
  const playClick = useSound(click);
  const playClickDisabled = useSound(clickDisabled);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    return listen("pointerover", "[data-sfx], [data-sfx-hover]", playHover, { cooldownMs: COOLDOWN_MS});
  }, [playHover]);

  useEffect(() => {
    const CLICK = "[data-sfx], [data-sfx-click]";
    const CLICK_DISABLED = "[data-sfx], [data-sfx-click-disabled]";

    const offClick = listen("click", `${CLICK}, ${CLICK_DISABLED}`, (el) => {
      if (el.matches("[aria-disabled='true']")) {
        if (el.matches(CLICK_DISABLED)) playClickDisabled();
      } else if (el.matches(CLICK)) {
        playClick();
      }
    }, { capture: true });

    const offDisabled = listen("pointerdown", CLICK_DISABLED, (el) => {
      if (el.matches(":disabled")) playClickDisabled();
    }, { capture: true });

    return () => {
      offClick();
      offDisabled();
    };
  }, [playClick, playClickDisabled]);

  return null;
}
