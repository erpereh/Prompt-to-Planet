import type { PlanetSpec } from "@/types/planet";

import { samplePlanets } from "./sample-planets";

export const examplePrompts = [
  {
    label: "Oceano de tormentas esmeralda",
    prompt: "Planeta oceanico con tormentas de rayos verdes y ruinas alienigenas.",
    seed: "virdis-thalassa-ruins"
  },
  {
    label: "Inframundo helado violeta",
    prompt: "Mundo congelado con auroras purpuras y civilizacion subterranea.",
    seed: "orias-veil-aurora"
  },
  {
    label: "Forja volcanica industrial",
    prompt: "Planeta volcanico industrial con lluvia de ceniza y ciudades mecanicas.",
    seed: "ferrum-pyra-industry"
  },
  {
    label: "Jungla bioluminiscente lunar",
    prompt:
      "Planeta selvatico bioluminiscente con mares fluorescentes y una luna artificial fracturada.",
    seed: "luma-verdant-fractured-moon"
  }
] as const;

export function findPlanetBySeed(seed: string): PlanetSpec {
  return samplePlanets.find((planet) => planet.seed === seed) ?? samplePlanets[0];
}

export function pickPlanetForPrompt(prompt: string): PlanetSpec {
  const normalized = prompt.toLowerCase();

  if (
    normalized.includes("ice") ||
    normalized.includes("frozen") ||
    normalized.includes("hielo") ||
    normalized.includes("helado") ||
    normalized.includes("congelado")
  ) {
    return findPlanetBySeed("orias-veil-aurora");
  }

  if (
    normalized.includes("volcanic") ||
    normalized.includes("lava") ||
    normalized.includes("industrial") ||
    normalized.includes("volcanico") ||
    normalized.includes("volcánico") ||
    normalized.includes("ceniza")
  ) {
    return findPlanetBySeed("ferrum-pyra-industry");
  }

  if (
    normalized.includes("jungle") ||
    normalized.includes("bioluminescent") ||
    normalized.includes("fluorescent") ||
    normalized.includes("selva") ||
    normalized.includes("jungla") ||
    normalized.includes("bioluminiscente")
  ) {
    return findPlanetBySeed("luma-verdant-fractured-moon");
  }

  if (
    normalized.includes("ocean") ||
    normalized.includes("storm") ||
    normalized.includes("ruin") ||
    normalized.includes("oceano") ||
    normalized.includes("océano") ||
    normalized.includes("tormenta") ||
    normalized.includes("ruina")
  ) {
    return findPlanetBySeed("virdis-thalassa-ruins");
  }

  const index = Math.abs(prompt.length) % samplePlanets.length;
  return samplePlanets[index];
}

export function pickNextPlanet(currentSeed: string): PlanetSpec {
  const currentIndex = samplePlanets.findIndex(
    (planet) => planet.seed === currentSeed
  );
  const nextIndex = currentIndex >= 0 ? currentIndex + 1 : 0;
  return samplePlanets[nextIndex % samplePlanets.length];
}
