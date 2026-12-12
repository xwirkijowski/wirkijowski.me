"use client";

import { useSoundSettings } from "@/lib/sound-context";
import {
  useCallback,
  useEffect,
  useRef,
} from "react";

type Options = {
  volume?: number;
  ignoreMute?: boolean;
}

export function useSound(src: string, { volume = 0.4, ignoreMute = false }: Options = {}) {
  const { enabled } = useSoundSettings();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const enabledRef = useRef(enabled);

  useEffect(() => {
    enabledRef.current = enabled;
  }, [enabled]);

  useEffect(() => {
    const audio = new Audio(src);
    audioRef.current = audio;
    return () => {
      audio.pause();
      audioRef.current = null;
    }
  }, [src])

  useEffect(() => {
    if (audioRef.current && volume !== undefined) audioRef.current.volume = volume;
  }, [src, volume]);

  return useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!enabledRef.current && !ignoreMute) return;
    audio.currentTime = 0;
    audio.play().catch(() => console.error("Failed to play audio"))
  }, [ignoreMute])
}
