import type { PlanetSpec } from "@/types/planet";

import { samplePlanets } from "./sample-planets";

export const examplePrompts = [
  {
    label: "Emerald storm ocean",
    prompt: "Oceanic planet with green lightning storms and alien ruins.",
    seed: "virdis-thalassa-ruins"
  },
  {
    label: "Violet frozen underworld",
    prompt: "Frozen world with purple auroras and underground civilization.",
    seed: "orias-veil-aurora"
  },
  {
    label: "Industrial volcano forge",
    prompt: "Volcanic industrial planet with ash rain and mechanical cities.",
    seed: "ferrum-pyra-industry"
  },
  {
    label: "Bioluminescent jungle moon",
    prompt:
      "Bioluminescent jungle planet with fluorescent seas and fractured artificial moon.",
    seed: "luma-verdant-fractured-moon"
  }
] as const;

export function findPlanetBySeed(seed: string): PlanetSpec {
  return samplePlanets.find((planet) => planet.seed === seed) ?? samplePlanets[0];
}

export function pickPlanetForPrompt(prompt: string): PlanetSpec {
  const normalized = prompt.toLowerCase();

  if (normalized.includes("ice") || normalized.includes("frozen")) {
    return findPlanetBySeed("orias-veil-aurora");
  }

  if (
    normalized.includes("volcanic") ||
    normalized.includes("lava") ||
    normalized.includes("industrial")
  ) {
    return findPlanetBySeed("ferrum-pyra-industry");
  }

  if (
    normalized.includes("jungle") ||
    normalized.includes("bioluminescent") ||
    normalized.includes("fluorescent")
  ) {
    return findPlanetBySeed("luma-verdant-fractured-moon");
  }

  if (
    normalized.includes("ocean") ||
    normalized.includes("storm") ||
    normalized.includes("ruin")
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
