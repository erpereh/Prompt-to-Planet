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

const DEFAULT_CLIENT_GENERATE_TIMEOUT_MS = 95_000;
const LONG_MODEL_NOTICE =
  "MiniMax puede tardar hasta 90 segundos. Mantendremos visible el planeta actual.";
const LOADING_STAGES = [
  { delayMs: 0, status: "Contactando con NVIDIA NIM..." },
  { delayMs: 2_400, status: "Interpretando tu mundo..." },
  { delayMs: 6_000, status: "Generando PlanetSpec..." },
  { delayMs: 10_000, status: "Validando el planeta..." },
  { delayMs: 14_000, status: "Preparando el render procedural..." },
  { delayMs: 30_000, status: LONG_MODEL_NOTICE }
] as const;
const QUALITY_STATUS_LABELS: Record<RenderQuality, string> = {
  low: "baja",
  medium: "media",
  high: "alta"
};

function getClientGenerateTimeoutMs(): number {
  const value = process.env.NEXT_PUBLIC_GENERATE_TIMEOUT_MS;

  if (!value) {
    return DEFAULT_CLIENT_GENERATE_TIMEOUT_MS;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0
    ? Math.round(parsed)
    : DEFAULT_CLIENT_GENERATE_TIMEOUT_MS;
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
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), getClientGenerateTimeoutMs());

  try {
    const response = await fetch("/api/generate-planet", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    const data = (await response.json()) as GeneratePlanetApiResponse;

    if (!response.ok || data.error) {
      throw new Error(data.error ?? "La generación del planeta falló.");
    }

    return data;
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("La generación tardó demasiado y se canceló en el cliente.");
    }

    throw error;
  } finally {
    window.clearTimeout(timeout);
  }
}

async function runPlanetRequest(
  set: (partial: Partial<PlanetStoreState>) => void,
  request: () => Promise<GeneratePlanetApiResponse>
): Promise<void> {
  set({
    isGenerating: true,
    status: "Contactando con NVIDIA NIM...",
    warningMessage: LONG_MODEL_NOTICE,
    errorMessage: null
  });

  const loadingTimers = LOADING_STAGES.map(({ delayMs, status }) =>
    window.setTimeout(() => {
      set({ status });
    }, delayMs)
  );

  try {
    const data = await request();

    if (!data.planet || !data.source) {
      throw new Error("La respuesta de generación no incluyó un planeta.");
    }

    set({
      currentPlanet: data.planet,
      source: data.source,
      warningMessage: data.warning ?? null,
      errorMessage: null,
      isGenerating: false,
      status:
        data.source === "nvidia"
          ? "PlanetSpec validado. Preparando el render procedural..."
          : "Usando fallback local..."
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "La generación del planeta falló.";
    set({
      isGenerating: false,
      errorMessage: message,
      warningMessage: "El render mantiene visible el planeta actual.",
      status: "La generación con NVIDIA falló"
    });
  } finally {
    for (const timer of loadingTimers) {
      window.clearTimeout(timer);
    }
  }
}

export const usePlanetStore = create<PlanetStoreState>()((set, get) => ({
  currentPlanet: samplePlanets[0],
  prompt: "",
  isGenerating: false,
  status: "Render local listo",
  renderQuality: DEFAULT_RENDER_QUALITY,
  source: "local",
  warningMessage: null,
  errorMessage: null,
  setPrompt: (prompt) => set({ prompt }),
  setRenderQuality: (quality) =>
    set({
      renderQuality: quality,
      status: `Calidad del render: ${QUALITY_STATUS_LABELS[quality]}`
    }),
  selectPlanet: (seed) => {
    const planet = findPlanetBySeed(seed);
    set({
      currentPlanet: planet,
      source: "local",
      warningMessage: null,
      errorMessage: null,
      status: "PlanetSpec local cargado"
    });
  },
  generatePlanet: () => {
    const prompt = get().prompt.trim();
    const requestPrompt = prompt.length > 0 ? prompt : "Crea un planeta procedural cinematográfico.";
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
      status: "Ejemplo local aleatorio seleccionado"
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
      status: "Guardado simulado: la persistencia llegará en una fase posterior"
    })
}));
