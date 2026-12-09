import { CanvasTexture, NearestFilter, RepeatWrapping } from "three";
import { CONFIG } from "./config";

export function createAtlas(weight: string, font: string) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;
  ctx.font = `${weight} ${CONFIG.ascii.fontSize}px ${font}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "white";
  CONFIG.ascii.characters.split("").forEach((char, i) => {
    ctx.fillText(char, (i % 16) * 64 + 32, Math.floor(i / 16) * 64 + 32);
  });
  const texture = new CanvasTexture(canvas);
  texture.minFilter = texture.magFilter = NearestFilter;
  texture.wrapS = texture.wrapT = RepeatWrapping;
  return texture;
}
