"use client";

import { useEffect, useState } from "react";

type BatteryManager = EventTarget & {
  level: number
  charging: boolean
}

const EVENTS = ["levelchange", "chargingchange"];

export function BatteryLevel () {
  const [battery, setBattery] = useState<{ level: number, charging: boolean } | null>(null);

  useEffect(() => {
    const nav = navigator as Navigator & { getBattery?: () => Promise<BatteryManager> };
    const controller = new AbortController();

    nav.getBattery?.().then((manager) => {
      if (controller.signal.aborted) return;

      const update = () => {
        const { level, charging } = manager;
        setBattery(charging && level === 1 ? null : { level: Math.round(level * 100), charging });
      };

      update();
      EVENTS.forEach((event) => manager.addEventListener(event, update, { signal: controller.signal }));
    }).catch(() => {});

    return () => controller.abort();
  }, []);

  if (!battery) return null;

  return (
    <span className={"flex items-center gap-1 px-2 text-xs tabular-nums"} aria-label={`Battery ${battery.level}%${battery.charging ? ", charging" : ""}`}>
      <span aria-hidden className={"text-foreground/50"}>{battery.charging ? "⚡" : "B"}</span>
      <span aria-hidden>{battery.level}%</span>
    </span>
  );
}
