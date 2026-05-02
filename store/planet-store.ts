"use client";

import { create } from "zustand";

import { findPlanetBySeed } from "@/lib/planet-presets";
import { DEFAULT_RENDER_QUALITY, type RenderQuality } from "@/lib/renderer-quality";
import { samplePlanets } from "@/lib/sample-planets";
import type { PlanetSpec } from "@/types/planet";

type PlanetSource = "local" | "nvidia" | "fallback";
type GenerateAction = "generate" | "remix" | "hostile" | "beautiful" | "future";

interface PlanetStoreState {
  readonly currentPlanet: PlanetSpec;
  readonly prompt: string;
  readonly isGenerating: boolean;
  readonly status: string;
  readonly renderQuality: RenderQuality;
  readonly source: PlanetSource;
  readonly warningMessage: string | null;
  readonly errorMessage: string | null;
  readonly setPrompt: (prompt: string) => void;
  readonly setRenderQuality: (quality: RenderQuality) => void;
  readonly selectPlanet: (seed: string) => void;
  readonly generatePlanet: () => Promise<void>;
  readonly randomExample: () => void;
  readonly remixPlanet: () => void;
  readonly makeMoreHostile: () => void;
  readonly makeMoreBeautiful: () => void;
  readonly simulateFuture: () => void;
  readonly savePlanet: () => void;
}

interface GeneratePlanetApiResponse {
  readonly planet?: PlanetSpec;
  readonly source?: "nvidia" | "fallback";
  readonly warning?: string;
  readonly error?: string;
}

function chooseRandomPlanet(): PlanetSpec {
  const index = Math.floor(Math.random() * samplePlanets.length);
  return samplePlanets[index] ?? samplePlanets[0];
}

async function requestGeneratedPlanet(
  payload:
    | { readonly action: "generate"; readonly prompt: string }
    | {
        readonly action: Exclude<GenerateAction, "generate">;
        readonly prompt?: string;
        readonly currentSpec: PlanetSpec;
      }
): Promise<GeneratePlanetApiResponse> {
  const response = await fetch("/api/generate-planet", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  const data = (await response.json()) as GeneratePlanetApiResponse;

  if (!response.ok || data.error) {
    throw new Error(data.error ?? "Planet generation failed.");
  }

  return data;
}

async function runPlanetRequest(
  set: (partial: Partial<PlanetStoreState>) => void,
  request: () => Promise<GeneratePlanetApiResponse>
): Promise<void> {
  set({
    isGenerating: true,
    status: "Contacting NVIDIA NIM",
    warningMessage: null,
    errorMessage: null
  });

  try {
    const data = await request();

    if (!data.planet || !data.source) {
      throw new Error("Generation response did not include a planet.");
    }

    set({
      currentPlanet: data.planet,
      source: data.source,
      warningMessage: data.warning ?? null,
      errorMessage: null,
      isGenerating: false,
      status:
        data.source === "nvidia"
          ? "Validated NVIDIA PlanetSpec"
          : "Using local fallback PlanetSpec"
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Planet generation failed.";
    set({
      isGenerating: false,
      errorMessage: message,
      warningMessage: "The renderer is still using the current local planet.",
      status: "Generation failed safely"
    });
  }
}

export const usePlanetStore = create<PlanetStoreState>()((set, get) => ({
  currentPlanet: samplePlanets[0],
  prompt: "",
  isGenerating: false,
  status: "Local renderer online",
  renderQuality: DEFAULT_RENDER_QUALITY,
  source: "local",
  warningMessage: null,
  errorMessage: null,
  setPrompt: (prompt) => set({ prompt }),
  setRenderQuality: (quality) =>
    set({
      renderQuality: quality,
      status: `Renderer quality set to ${quality}`
    }),
  selectPlanet: (seed) => {
    const planet = findPlanetBySeed(seed);
    set({
      currentPlanet: planet,
      source: "local",
      warningMessage: null,
      errorMessage: null,
      status: "Loaded local PlanetSpec"
    });
  },
  generatePlanet: () => {
    const prompt = get().prompt.trim();
    const requestPrompt = prompt.length > 0 ? prompt : "Create a cinematic procedural planet.";
    return runPlanetRequest(set, () =>
      requestGeneratedPlanet({ action: "generate", prompt: requestPrompt })
    );
  },
  randomExample: () => {
    const planet = chooseRandomPlanet();
    set({
      currentPlanet: planet,
      prompt: planet.lore.shortDescription,
      source: "local",
      warningMessage: null,
      errorMessage: null,
      status: "Random local example selected"
    });
  },
  remixPlanet: () => {
    const { currentPlanet, prompt } = get();
    return runPlanetRequest(set, () =>
      requestGeneratedPlanet({
        action: "remix",
        prompt: prompt.trim() || undefined,
        currentSpec: currentPlanet
      })
    );
  },
  makeMoreHostile: () => {
    const { currentPlanet } = get();
    return runPlanetRequest(set, () =>
      requestGeneratedPlanet({ action: "hostile", currentSpec: currentPlanet })
    );
  },
  makeMoreBeautiful: () => {
    const { currentPlanet } = get();
    return runPlanetRequest(set, () =>
      requestGeneratedPlanet({ action: "beautiful", currentSpec: currentPlanet })
    );
  },
  simulateFuture: () => {
    const { currentPlanet } = get();
    return runPlanetRequest(set, () =>
      requestGeneratedPlanet({ action: "future", currentSpec: currentPlanet })
    );
  },
  savePlanet: () =>
    set({
      status: "Save mock: persistence arrives in a later phase"
    })
}));
