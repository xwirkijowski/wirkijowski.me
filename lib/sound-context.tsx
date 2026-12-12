"use client";

import { useHydrated } from "@/lib/use-hydrated";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";

const STORAGE_KEY = "wxme_sound";

type SoundContextValue = {
  enabled: boolean;
  ready: boolean;
  toggle: () => void;
}

const SoundContext = createContext<SoundContextValue | null>(null);

const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
};

const getSnapshot = () => localStorage.getItem(STORAGE_KEY) !== "off";
const getServerSnapshot = () => true;

export function SoundProvider({ children }: { children: ReactNode }) {
  const enabled = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const ready = useHydrated();

  const setEnabled = useCallback((value: boolean) => {
    localStorage.setItem(STORAGE_KEY, value ? "on" : "off");
    listeners.forEach((listener) => listener());
  }, []);

  const toggle = useCallback(() => setEnabled(!getSnapshot()), [setEnabled]);

  const value = useMemo(() => ({ enabled, ready, toggle }), [enabled, ready, toggle]);

  return <SoundContext value={value}>{children}</SoundContext>;
}

export function useSoundSettings() {
  const context = useContext(SoundContext);
  if (!context) throw new Error("useSoundSettings must be used within a SoundProvider");
  return context;
}
