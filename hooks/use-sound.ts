"use client";

import {
  useCallback,
  useEffect,
  useRef,
} from "react";

type Options = {
  volume?: number;
}

export function useSound(src: string, { volume }: Options = {}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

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
    audio.currentTime = 0;
    audio.play().catch(() => console.error("Failed to play audio"))
  }, [])
}