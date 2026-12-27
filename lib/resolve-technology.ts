import { TECHNOLOGIES } from "@/data/technologies";

function loadIcon (id: string): string | undefined {
  try {
    return require(`@/assets/icons/${id}.svg`).default.src;
  } catch {
    return undefined;
  }
}

export function resolveTechnology (id: keyof typeof TECHNOLOGIES) {
  return { id, label: TECHNOLOGIES[id], src: loadIcon(id) };
}
