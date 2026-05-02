import type { PlanetSpec, PlanetType } from "@/types/planet";

import { fractalNoise2D } from "./noise";

export type PlanetVisualSignature =
  | "storm_ocean"
  | "lava_forge"
  | "aurora_ice"
  | "bio_jungle"
  | "banded_gas"
  | "toxic_bloom"
  | "machine_grid"
  | "crystal_facets"
  | "dust_desert";

export interface PlanetVisualGrammar {
  readonly signature: PlanetVisualSignature;
  readonly bumpScale: number;
  readonly roughness: number;
  readonly metalness: number;
  readonly emissiveIntensity: number;
  readonly atmosphereRadius: number;
  readonly atmosphereOpacity: number;
  readonly cloudOpacity: number;
}

export interface VisualMasks {
  readonly baseNoise: number;
  readonly detailNoise: number;
  readonly ridgeMask: number;
  readonly oceanMask: number;
  readonly featureMask: number;
  readonly craterMask: number;
  readonly bandMask: number;
  readonly polarMask: number;
}

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

export function getTypeVisualSignature(type: PlanetType): PlanetVisualSignature {
  switch (type) {
    case "oceanic":
      return "storm_ocean";
    case "volcanic":
      return "lava_forge";
    case "ice":
      return "aurora_ice";
    case "jungle":
      return "bio_jungle";
    case "gas":
      return "banded_gas";
    case "toxic":
      return "toxic_bloom";
    case "mechanical":
      return "machine_grid";
    case "crystal":
      return "crystal_facets";
    case "desert":
      return "dust_desert";
  }
}

export function getPlanetVisualGrammar(spec: PlanetSpec): PlanetVisualGrammar {
  const signature = getTypeVisualSignature(spec.type);
  const cloudOpacity = 0.22 + spec.clouds.density * 0.52;

  switch (signature) {
    case "lava_forge":
      return {
        signature,
        bumpScale: 0.09 + spec.terrain.mountainIntensity * 0.08,
        roughness: 0.82,
        metalness: 0.16,
        emissiveIntensity: 0.72,
        atmosphereRadius: 1.76,
        atmosphereOpacity: 0.24,
        cloudOpacity: Math.max(0.62, cloudOpacity)
      };
    case "storm_ocean":
      return {
        signature,
        bumpScale: 0.05 + spec.terrain.mountainIntensity * 0.06,
        roughness: 0.48,
        metalness: 0.04,
        emissiveIntensity: 0.22,
        atmosphereRadius: 1.7,
        atmosphereOpacity: 0.2,
        cloudOpacity: Math.max(0.5, cloudOpacity)
      };
    case "aurora_ice":
      return {
        signature,
        bumpScale: 0.07 + spec.terrain.mountainIntensity * 0.07,
        roughness: 0.64,
        metalness: 0.02,
        emissiveIntensity: 0.26,
        atmosphereRadius: 1.82,
        atmosphereOpacity: 0.18,
        cloudOpacity: 0.32 + spec.clouds.density * 0.28
      };
    case "bio_jungle":
      return {
        signature,
        bumpScale: 0.06 + spec.terrain.mountainIntensity * 0.06,
        roughness: 0.56,
        metalness: 0.03,
        emissiveIntensity: 0.52,
        atmosphereRadius: 1.72,
        atmosphereOpacity: 0.2,
        cloudOpacity: 0.38 + spec.clouds.density * 0.36
      };
    case "machine_grid":
      return {
        signature,
        bumpScale: 0.04,
        roughness: 0.38,
        metalness: 0.5,
        emissiveIntensity: 0.42,
        atmosphereRadius: 1.62,
        atmosphereOpacity: 0.12,
        cloudOpacity
      };
    default:
      return {
        signature,
        bumpScale: 0.05 + spec.terrain.mountainIntensity * 0.05,
        roughness: 0.58,
        metalness: signature === "crystal_facets" ? 0.22 : 0.07,
        emissiveIntensity: signature === "toxic_bloom" ? 0.42 : 0.18,
        atmosphereRadius: 1.68,
        atmosphereOpacity: 0.16,
        cloudOpacity
      };
  }
}

export function sampleVisualMasks(spec: PlanetSpec, u: number, v: number): VisualMasks {
  const scale = spec.terrain.noiseScale;
  const latitudeFactor = Math.sin(v * Math.PI);
  const longitudeWarp = Math.sin(v * Math.PI) * 0.28;
  const baseNoise = fractalNoise2D(
    (u + longitudeWarp) * scale,
    v * scale,
    `${spec.seed}:base`,
    5
  );
  const detailNoise = fractalNoise2D(
    u * scale * 3.8,
    v * scale * 3.8,
    `${spec.seed}:detail`,
    4
  );
  const ridgeNoise = fractalNoise2D(
    u * scale * 2.4,
    v * scale * 2.4,
    `${spec.seed}:ridges`,
    4
  );
  const continentThreshold = 1 - spec.terrain.landRatio;
  const oceanThreshold = spec.ocean.enabled ? 1 - spec.ocean.coverage : 0;
  const oceanMask = spec.ocean.enabled
    ? clamp01((Math.max(continentThreshold, oceanThreshold) - baseNoise + 0.12) / 0.24)
    : 0;
  const ridgeMask = clamp01((ridgeNoise - 0.52) * (1.8 + spec.terrain.mountainIntensity));
  const craterNoise = fractalNoise2D(u * 24, v * 24, `${spec.seed}:craters`, 2);
  const craterMask = craterNoise > 1 - spec.terrain.craterDensity * 0.42 ? craterNoise : 0;
  const bandWave = Math.sin((v * 16 + detailNoise * 2.8) * Math.PI);
  const bandMask = clamp01((bandWave + 1) * 0.5);
  const polarMask = clamp01((Math.abs(v - 0.5) - 0.26) * 3.8);
  const featureMask = clamp01(
    ridgeMask * 0.48 +
      craterMask * 0.28 +
      bandMask * 0.16 +
      detailNoise * 0.18 * latitudeFactor
  );

  return {
    baseNoise,
    detailNoise,
    ridgeMask,
    oceanMask,
    featureMask,
    craterMask,
    bandMask,
    polarMask
  };
}
