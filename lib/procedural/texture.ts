import type { PlanetSpec } from "@/types/planet";

import { mixHexColors } from "./colors";
import { fractalNoise2D } from "./noise";

interface TextureOptions {
  readonly size?: number;
}

function createCanvas(size: number): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  return canvas;
}

function getContext(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("Canvas 2D context is unavailable");
  }

  return context;
}

export function createPlanetTexture(
  spec: PlanetSpec,
  { size = 768 }: TextureOptions = {}
): HTMLCanvasElement {
  const canvas = createCanvas(size);
  const context = getContext(canvas);
  const image = context.createImageData(size, size);
  const data = image.data;
  const oceanColor = spec.palette.ocean ?? spec.palette.secondary;
  const landThreshold = 1 - spec.terrain.landRatio;
  const oceanThreshold = spec.ocean.enabled ? 1 - spec.ocean.coverage : 1;

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const u = x / size;
      const v = y / size;
      const longitudeWarp = Math.sin(v * Math.PI) * 0.35;
      const noise = fractalNoise2D(
        (u + longitudeWarp) * spec.terrain.noiseScale,
        v * spec.terrain.noiseScale,
        spec.seed,
        5
      );
      const ridges = fractalNoise2D(
        u * spec.terrain.noiseScale * 2.2,
        v * spec.terrain.noiseScale * 2.2,
        `${spec.seed}:ridges`,
        3
      );
      const craterMask = fractalNoise2D(u * 18, v * 18, `${spec.seed}:craters`, 2);
      const isOcean =
        spec.ocean.enabled && (noise < oceanThreshold || noise < landThreshold);
      const mountainLift = Math.max(0, ridges - 0.55) * spec.terrain.mountainIntensity;
      const craterShade =
        craterMask > 1 - spec.terrain.craterDensity * 0.35
          ? spec.terrain.craterDensity * 0.28
          : 0;
      const color = isOcean
        ? mixHexColors(oceanColor, spec.palette.accent, Math.max(0, noise - 0.55) * 0.45)
        : mixHexColors(
            spec.palette.primary,
            spec.palette.secondary,
            Math.min(1, noise + mountainLift - craterShade)
          );
      const accentBlend = ridges > 0.72 ? spec.palette.accent : color;
      const finalColor = mixHexColors(color, accentBlend, Math.max(0, ridges - 0.72));
      const rgb = finalColor
        .slice(1)
        .match(/.{2}/g)
        ?.map((value) => Number.parseInt(value, 16));

      if (!rgb) {
        throw new Error("Generated invalid texture color");
      }

      const index = (y * size + x) * 4;
      data[index] = rgb[0];
      data[index + 1] = rgb[1];
      data[index + 2] = rgb[2];
      data[index + 3] = 255;
    }
  }

  context.putImageData(image, 0, 0);
  return canvas;
}

export function createCloudTexture(
  spec: PlanetSpec,
  { size = 768 }: TextureOptions = {}
): HTMLCanvasElement {
  const canvas = createCanvas(size);
  const context = getContext(canvas);
  const image = context.createImageData(size, size);
  const data = image.data;
  const cloudColor = spec.palette.clouds ?? "#ffffff";

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const u = x / size;
      const v = y / size;
      const noise = fractalNoise2D(u * 7, v * 7, `${spec.seed}:clouds`, 5);
      const alpha = Math.max(0, (noise - (1 - spec.clouds.density)) * 255);
      const rgb = cloudColor
        .slice(1)
        .match(/.{2}/g)
        ?.map((value) => Number.parseInt(value, 16));

      if (!rgb) {
        throw new Error("Generated invalid cloud color");
      }

      const index = (y * size + x) * 4;
      data[index] = rgb[0];
      data[index + 1] = rgb[1];
      data[index + 2] = rgb[2];
      data[index + 3] = Math.min(190, alpha);
    }
  }

  context.putImageData(image, 0, 0);
  return canvas;
}
