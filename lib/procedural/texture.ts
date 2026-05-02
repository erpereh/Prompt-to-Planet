import type { PlanetSpec } from "@/types/planet";

import { hexToRgb, mixHexColors } from "./colors";
import { fractalNoise2D } from "./noise";
import {
  getPlanetVisualGrammar,
  sampleVisualMasks,
  type PlanetVisualSignature,
  type VisualMasks
} from "./visual-grammar";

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

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

function smoothstep(edge0: number, edge1: number, value: number): number {
  const t = clamp01((value - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function hexToChannels(color: string): readonly [number, number, number] {
  const rgb = hexToRgb(color);
  return [rgb.r, rgb.g, rgb.b];
}

function writePixel(
  data: Uint8ClampedArray,
  index: number,
  color: string,
  alpha = 255
): void {
  const [r, g, b] = hexToChannels(color);
  data[index] = r;
  data[index + 1] = g;
  data[index + 2] = b;
  data[index + 3] = alpha;
}

function brighten(color: string, amount: number): string {
  return mixHexColors(color, "#ffffff", amount);
}

function darken(color: string, amount: number): string {
  return mixHexColors(color, "#000000", amount);
}

function lavaCrackMask(u: number, v: number, spec: PlanetSpec, masks: VisualMasks): number {
  const crackA = Math.abs(fractalNoise2D(u * 18, v * 18, `${spec.seed}:lava-a`, 3) - 0.5);
  const crackB = Math.abs(fractalNoise2D(u * 36, v * 22, `${spec.seed}:lava-b`, 2) - 0.5);
  const channel = smoothstep(0.055, 0.012, Math.min(crackA, crackB));
  const lavaSea = spec.ocean.enabled ? smoothstep(0.22, 0.02, masks.baseNoise) * spec.ocean.coverage : 0;
  return clamp01(channel * (0.55 + spec.terrain.mountainIntensity * 0.55) + lavaSea);
}

function auroraMask(u: number, v: number, spec: PlanetSpec, masks: VisualMasks): number {
  const wave = Math.sin((v * 9 + masks.detailNoise * 2.8 + u * 1.2) * Math.PI);
  return clamp01(Math.max(0, wave) * masks.polarMask * (0.4 + masks.bandMask * 0.7));
}

function bioMask(u: number, v: number, spec: PlanetSpec, masks: VisualMasks): number {
  const vein = Math.abs(fractalNoise2D(u * 20, v * 20, `${spec.seed}:bio-veins`, 3) - 0.5);
  return clamp01(smoothstep(0.05, 0.008, vein) * (1 - masks.oceanMask) + masks.oceanMask * 0.62);
}

function stormMask(u: number, v: number, spec: PlanetSpec, masks: VisualMasks): number {
  const swirl = fractalNoise2D(
    u * 10 + Math.sin(v * Math.PI * 6) * 0.45,
    v * 12,
    `${spec.seed}:storm`,
    4
  );
  return clamp01(smoothstep(0.62, 0.9, swirl) * (0.35 + masks.bandMask * 0.8));
}

function mechanicalMask(u: number, v: number): number {
  const gridX = smoothstep(0.985, 1, Math.cos(u * Math.PI * 42) ** 2);
  const gridY = smoothstep(0.985, 1, Math.cos(v * Math.PI * 28) ** 2);
  return clamp01(gridX + gridY);
}

function getSurfaceColor(
  spec: PlanetSpec,
  signature: PlanetVisualSignature,
  masks: VisualMasks,
  u: number,
  v: number
): string {
  const oceanColor = spec.palette.ocean ?? spec.palette.secondary;
  const terrainLift = masks.ridgeMask * spec.terrain.mountainIntensity;
  const craterShade = masks.craterMask * spec.terrain.craterDensity * 0.34;

  switch (signature) {
    case "lava_forge": {
      const plate = darken(mixHexColors("#3a2722", spec.palette.secondary, masks.detailNoise), 0.28);
      const burned = mixHexColors(plate, "#050303", masks.ridgeMask * 0.72 + craterShade);
      const lava = mixHexColors("#ff3b16", spec.palette.accent, masks.bandMask * 0.58);
      return mixHexColors(burned, lava, lavaCrackMask(u, v, spec, masks));
    }
    case "storm_ocean": {
      const waterDepth = mixHexColors(darken(oceanColor, 0.24), brighten(oceanColor, 0.18), masks.baseNoise);
      const island = mixHexColors(spec.palette.primary, brighten(spec.palette.secondary, 0.12), terrainLift);
      const storm = mixHexColors(waterDepth, spec.palette.accent, stormMask(u, v, spec, masks) * 0.52);
      return masks.oceanMask > 0.42
        ? storm
        : mixHexColors(island, spec.palette.accent, masks.ridgeMask * 0.18);
    }
    case "aurora_ice": {
      const iceBase = mixHexColors("#f8fdff", spec.palette.primary, masks.detailNoise * 0.42);
      const bluePlate = mixHexColors(iceBase, spec.palette.secondary, masks.ridgeMask * 0.48);
      const polar = brighten(bluePlate, masks.polarMask * 0.32);
      const aurora = mixHexColors(polar, spec.palette.accent, auroraMask(u, v, spec, masks) * 0.58);
      return mixHexColors(aurora, "#dcecff", masks.oceanMask * 0.34);
    }
    case "bio_jungle": {
      const sea = mixHexColors(darken(oceanColor, 0.1), spec.palette.accent, masks.oceanMask * 0.68);
      const canopy = mixHexColors(darken(spec.palette.primary, 0.08), brighten(spec.palette.primary, 0.24), masks.detailNoise);
      const organic = mixHexColors(canopy, spec.palette.secondary, masks.ridgeMask * 0.5);
      const glow = mixHexColors(organic, spec.palette.accent, bioMask(u, v, spec, masks) * 0.36);
      return masks.oceanMask > 0.48 ? sea : glow;
    }
    case "banded_gas": {
      const band = mixHexColors(spec.palette.primary, spec.palette.secondary, masks.bandMask);
      return mixHexColors(band, spec.palette.accent, masks.detailNoise * 0.18);
    }
    case "toxic_bloom": {
      const toxic = mixHexColors(spec.palette.primary, spec.palette.accent, masks.featureMask);
      return mixHexColors(toxic, oceanColor, masks.oceanMask * 0.48);
    }
    case "machine_grid": {
      const metal = mixHexColors(spec.palette.secondary, spec.palette.primary, masks.baseNoise * 0.42);
      return mixHexColors(metal, spec.palette.accent, mechanicalMask(u, v) * 0.62);
    }
    case "crystal_facets": {
      const facet = Math.floor((masks.baseNoise + masks.detailNoise) * 7) / 7;
      return mixHexColors(spec.palette.primary, spec.palette.accent, facet);
    }
    case "dust_desert":
      return mixHexColors(
        mixHexColors(spec.palette.primary, spec.palette.secondary, masks.baseNoise),
        spec.palette.accent,
        masks.ridgeMask * 0.24
      );
  }
}

function getEmissiveColor(
  spec: PlanetSpec,
  signature: PlanetVisualSignature,
  masks: VisualMasks,
  u: number,
  v: number
): string {
  switch (signature) {
    case "lava_forge":
      return mixHexColors("#000000", mixHexColors("#ff2a12", spec.palette.accent, 0.42), lavaCrackMask(u, v, spec, masks));
    case "storm_ocean":
      return mixHexColors("#000000", spec.palette.accent, stormMask(u, v, spec, masks) * 0.55);
    case "aurora_ice":
      return mixHexColors("#000000", spec.palette.accent, auroraMask(u, v, spec, masks) * 0.72);
    case "bio_jungle":
      return mixHexColors("#000000", spec.palette.accent, bioMask(u, v, spec, masks) * 0.75);
    case "toxic_bloom":
      return mixHexColors("#000000", spec.palette.accent, masks.featureMask * 0.55);
    case "machine_grid":
      return mixHexColors("#000000", spec.palette.accent, mechanicalMask(u, v) * 0.72);
    default:
      return mixHexColors("#000000", spec.palette.accent, masks.featureMask * 0.18);
  }
}

export function createPlanetTexture(
  spec: PlanetSpec,
  { size = 768 }: TextureOptions = {}
): HTMLCanvasElement {
  const canvas = createCanvas(size);
  const context = getContext(canvas);
  const image = context.createImageData(size, size);
  const data = image.data;
  const grammar = getPlanetVisualGrammar(spec);

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const u = x / size;
      const v = y / size;
      const masks = sampleVisualMasks(spec, u, v);
      const finalColor = getSurfaceColor(spec, grammar.signature, masks, u, v);
      const index = (y * size + x) * 4;
      writePixel(data, index, finalColor);
    }
  }

  context.putImageData(image, 0, 0);
  return canvas;
}

export function createPlanetEmissiveTexture(
  spec: PlanetSpec,
  { size = 768 }: TextureOptions = {}
): HTMLCanvasElement {
  const canvas = createCanvas(size);
  const context = getContext(canvas);
  const image = context.createImageData(size, size);
  const data = image.data;
  const grammar = getPlanetVisualGrammar(spec);

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const u = x / size;
      const v = y / size;
      const masks = sampleVisualMasks(spec, u, v);
      const index = (y * size + x) * 4;
      writePixel(data, index, getEmissiveColor(spec, grammar.signature, masks, u, v));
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
  const grammar = getPlanetVisualGrammar(spec);
  const cloudColor =
    grammar.signature === "lava_forge"
      ? mixHexColors(spec.palette.clouds ?? "#6b5b54", spec.palette.accent, 0.18)
      : spec.palette.clouds ?? "#ffffff";

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const u = x / size;
      const v = y / size;
      const masks = sampleVisualMasks(spec, u, v);
      const cloudNoise = fractalNoise2D(
        u * (grammar.signature === "storm_ocean" ? 11 : 7),
        v * (grammar.signature === "lava_forge" ? 5 : 8),
        `${spec.seed}:clouds`,
        5
      );
      let alphaMask = smoothstep(1 - spec.clouds.density, 1, cloudNoise);
      let color = cloudColor;

      if (grammar.signature === "lava_forge") {
        alphaMask = clamp01(alphaMask * 0.78 + masks.bandMask * 0.18);
        color = mixHexColors(cloudColor, "#1b1717", masks.detailNoise * 0.62);
      } else if (grammar.signature === "storm_ocean") {
        const storm = stormMask(u, v, spec, masks);
        alphaMask = clamp01(alphaMask * 0.62 + storm * 0.62);
        color = mixHexColors(cloudColor, spec.palette.accent, storm * 0.34);
      } else if (grammar.signature === "aurora_ice") {
        alphaMask = clamp01(alphaMask * 0.38 + masks.polarMask * 0.3);
        color = mixHexColors(cloudColor, spec.palette.atmosphere, masks.polarMask * 0.42);
      } else if (grammar.signature === "bio_jungle") {
        const glow = bioMask(u, v, spec, masks);
        alphaMask = clamp01(alphaMask * 0.5 + glow * 0.22);
        color = mixHexColors(cloudColor, spec.palette.accent, glow * 0.22);
      }

      const index = (y * size + x) * 4;
      writePixel(data, index, color, Math.min(215, Math.round(alphaMask * 255)));
    }
  }

  context.putImageData(image, 0, 0);
  return canvas;
}
