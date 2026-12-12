"use client";

import { useSound } from "@/hooks/use-sound";

type Props = {
  active: boolean
  onToggle: (v: boolean) => void
  offLabel?: string
  label?: string
}

import switchOn from "@/assets/sound-effects/switch-on.mp3";
import switchOff from "@/assets/sound-effects/switch-off.mp3";
import { useCallback } from "react";

export function Switch ({ active, onToggle, offLabel, label}: Props) {
  const switchOnSound = useSound(switchOn);
  const switchOffSound = useSound(switchOff);
  
  const handleSwitch = useCallback(() => {
    if (active) {
      switchOffSound();
    } else {
      switchOnSound();
    }
    onToggle(!active);
  }, [active])
  
  return (
    <div>
      {!!offLabel && (<span>{offLabel}</span>)}
      <input type={"checkbox"} checked={active} onChange={handleSwitch} />
      <span>{label}</span>
    </div>
  )
}