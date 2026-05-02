"use client";

import { create } from "zustand";

import { findPlanetBySeed, pickNextPlanet, pickPlanetForPrompt } from "@/lib/planet-presets";
import { samplePlanets } from "@/lib/sample-planets";
import type { PlanetSpec } from "@/types/planet";

interface PlanetStoreState {
  readonly selectedPlanetSeed: string;
  readonly prompt: string;
  readonly isGenerating: boolean;
  readonly mockStatus: string;
  readonly setPrompt: (prompt: string) => void;
  readonly selectPlanet: (seed: string) => void;
  readonly generatePlanet: () => Promise<void>;
  readonly randomExample: () => void;
  readonly remixPlanet: () => void;
  readonly makeMoreHostile: () => void;
  readonly makeMoreBeautiful: () => void;
  readonly simulateFuture: () => void;
  readonly savePlanet: () => void;
}

function chooseRandomPlanet(): PlanetSpec {
  const index = Math.floor(Math.random() * samplePlanets.length);
  return samplePlanets[index] ?? samplePlanets[0];
}

export const usePlanetStore = create<PlanetStoreState>()((set, get) => ({
  selectedPlanetSeed: samplePlanets[0].seed,
  prompt: "",
  isGenerating: false,
  mockStatus: "Local renderer online",
  setPrompt: (prompt) => set({ prompt }),
  selectPlanet: (seed) =>
    set({
      selectedPlanetSeed: findPlanetBySeed(seed).seed,
      mockStatus: "Loaded local PlanetSpec"
    }),
  generatePlanet: async () => {
    const prompt = get().prompt.trim();
    set({ isGenerating: true, mockStatus: "Synthesizing local sample" });
    await new Promise((resolve) => {
      window.setTimeout(resolve, 520);
    });
    const planet = prompt.length > 0 ? pickPlanetForPrompt(prompt) : chooseRandomPlanet();
    set({
      selectedPlanetSeed: planet.seed,
      isGenerating: false,
      mockStatus: "Generated from local presets"
    });
  },
  randomExample: () => {
    const planet = chooseRandomPlanet();
    set({
      selectedPlanetSeed: planet.seed,
      prompt: planet.lore.shortDescription,
      mockStatus: "Random local example selected"
    });
  },
  remixPlanet: () => {
    const planet = pickNextPlanet(get().selectedPlanetSeed);
    set({
      selectedPlanetSeed: planet.seed,
      mockStatus: "Remix mocked with next preset"
    });
  },
  makeMoreHostile: () =>
    set({
      selectedPlanetSeed: "ferrum-pyra-industry",
      mockStatus: "Hostility mock: volcanic preset loaded"
    }),
  makeMoreBeautiful: () =>
    set({
      selectedPlanetSeed: "luma-verdant-fractured-moon",
      mockStatus: "Beauty mock: bioluminescent preset loaded"
    }),
  simulateFuture: () =>
    set({
      mockStatus: "Simulation mock: 1000 years advanced locally"
    }),
  savePlanet: () =>
    set({
      mockStatus: "Save mock: persistence arrives in a later phase"
    })
}));
