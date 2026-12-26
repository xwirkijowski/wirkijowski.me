import {
  ASCII_CHARACTERS_MOTH,
} from "@/components/gl/shared";

export type Look = {
  tint: [number, number, number];
  lightDir: [number, number, number];
  brightness: number;
  normalStrength: number;
  pulseTo?: number;
};

export const MODEL_URL = "/hawkmoth.glb";

const RAMP = ASCII_CHARACTERS_MOTH;

export const CONFIG = {
  breakpoint: 800,
  fov: { desktop: 11, mobile: 16 },
  rise: 7.5,
  hero: { lift: { desktop: 0.2, mobile: 0.2 }, releaseAt: 0.5 },
  scrollDamping: 6,
  scrollFade: { opacity: 0.25, end: 0.5 },
  originalStartView: {
    follow: [-10.169, -0.694, -19.362] as [number, number, number],
    lookAt: [-10.624, 7.739, -30.952] as [number, number, number],
  },
  pulseSeconds: 8,
  ascii: {
    characters: RAMP,
    granularity: 8,
    charLimit: RAMP.length,
    fontSize: 72,
    color: "#eeeeee",
    ink: {
      dark: { gain: 1, weight: "normal" },
      light: { gain: 1.4, weight: "bold" },
    },
    accentProperty: "--primary",
  },
};

export const LOOKS = {
  branch: { tint: [0.35, 0.35, 0.35], lightDir: [0, 0.8, 1], brightness: 0.5, normalStrength: 1.5, pulseTo: 2 },
  moth: { tint: [0.9, 0.9, 0.9], lightDir: [0, 2, 1], brightness: 0.4, normalStrength: 0.25, pulseTo: 0.6 },
  body: { tint: [0.65, 0.65, 0.65], lightDir: [0, 2, 1], brightness: 0.4, normalStrength: 0.25, pulseTo: 0.6 },
  skull: { tint: [1, 1, 1], lightDir: [0, 2, 1], brightness: 1, normalStrength: 0.5 },
  flowers: { tint: [0.45, 0.45, 0.45], lightDir: [0, 2, 1], brightness: 0.6, normalStrength: 0.5 },
} satisfies Record<string, Look>;
