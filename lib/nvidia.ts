import "server-only";

import { parsePlanetSpecFromModelText } from "./nvidia-json";
import type { PlanetSpec } from "@/types/planet";

const DEFAULT_MODEL = "minimaxai/minimax-m2.7";
const DEFAULT_BASE_URL = "https://integrate.api.nvidia.com/v1";
const REQUEST_TIMEOUT_MS = 30_000;

const PLANET_GENERATION_SYSTEM_PROMPT = `You are a worldbuilding engine for a 3D procedural planet generator.

Your job is to transform the user's creative planet prompt into a strict JSON object that matches the PlanetSpec schema.

Rules:
- Return ONLY valid JSON.
- Do not use markdown.
- Do not include comments.
- Do not include explanations.
- All colors must be valid hex colors.
- Numbers must stay inside the required ranges.
- Generate a short, memorable planet name.
- Generate a deterministic-looking seed string.
- Max 3 moons.
- Max 5 points of interest.
- The JSON must be visually useful for a procedural 3D renderer.
- The palette should be cinematic and coherent.
- Terrain values should reflect the planet type.
- The lore should be imaginative but concise.
- If the user prompt is vague, make creative assumptions.

PlanetSpec schema:

{
  "name": "string",
  "seed": "string",
  "type": "oceanic | volcanic | ice | desert | jungle | gas | toxic | mechanical | crystal",
  "mood": "string",
  "palette": {
    "primary": "hex",
    "secondary": "hex",
    "accent": "hex",
    "atmosphere": "hex",
    "ocean": "hex optional",
    "clouds": "hex optional"
  },
  "terrain": {
    "landRatio": 0-1,
    "mountainIntensity": 0-1,
    "craterDensity": 0-1,
    "noiseScale": 0.5-8
  },
  "ocean": {
    "enabled": boolean,
    "type": "water | lava | toxic | glowing_ocean | ice",
    "coverage": 0-1
  },
  "clouds": {
    "enabled": boolean,
    "density": 0-1,
    "speed": 0-1
  },
  "rings": {
    "enabled": boolean,
    "color": "hex optional",
    "density": 0-1 optional
  },
  "moons": [
    {
      "name": "string",
      "size": 0.05-0.5,
      "distance": 2-6,
      "broken": boolean optional
    }
  ],
  "features": ["string"],
  "habitability": 0-100,
  "dangerLevel": 0-100,
  "lore": {
    "shortDescription": "string",
    "history": "string",
    "species": ["string"],
    "pointsOfInterest": [
      {
        "name": "string",
        "type": "string",
        "description": "string",
        "latitude": -90 to 90,
        "longitude": -180 to 180
      }
    ]
  }
}`;

const SIMULATE_1000_YEARS_PROMPT = `You are simulating the future evolution of a fictional procedural planet.

Given the current PlanetSpec JSON, create a new PlanetSpec representing the same planet 1000 years later.

Rules:
- Return ONLY valid JSON.
- Keep the same planet identity but evolve its state.
- The result must still match the PlanetSpec schema.
- Change visual parameters if the history implies climate change, war, terraforming, collapse, alien influence, industrialization, ecological recovery, or catastrophe.
- Update lore.history to explain what happened during the 1000 years.
- Update features, habitability, dangerLevel, pointsOfInterest, species, moons or rings only if narratively justified.
- Preserve the seed but append "-future-1000".`;

const MORE_HOSTILE_PROMPT = `Transform this planet into a more hostile, dangerous, cinematic version of itself.

Rules:
- Return ONLY valid JSON.
- Keep the same general identity and name style.
- Increase dangerLevel.
- Usually decrease habitability unless the concept suggests otherwise.
- Make colors, weather, terrain, lore and points of interest more threatening.
- Keep the JSON valid according to PlanetSpec.`;

const MORE_BEAUTIFUL_PROMPT = `Transform this planet into a more beautiful, awe-inspiring, cinematic version of itself.

Rules:
- Return ONLY valid JSON.
- Keep the same general identity and name style.
- Improve palette harmony.
- Add more visually spectacular features.
- Do not necessarily make it safer; beauty can still be dangerous.
- Keep the JSON valid according to PlanetSpec.`;

const REMIX_PROMPT = `Remix this fictional procedural planet according to the user's new direction.

Rules:
- Return ONLY valid JSON.
- Preserve the core identity if possible, but adapt the world to the user's requested change.
- Update visual parameters, lore, features, dangerLevel and habitability when appropriate.
- Keep the JSON valid according to PlanetSpec.
- Preserve the seed but append a short remix suffix.`;

type EvolutionAction = "future" | "hostile" | "beautiful" | "remix";

interface ChatMessage {
  readonly role: "system" | "user";
  readonly content: string;
}

interface NvidiaChatCompletionResponse {
  readonly choices?: ReadonlyArray<{
    readonly message?: {
      readonly content?: string;
    };
  }>;
}

function getNvidiaConfig(): {
  readonly apiKey: string;
  readonly baseUrl: string;
  readonly model: string;
} {
  const apiKey = process.env.NVIDIA_API_KEY;

  if (!apiKey) {
    throw new Error("NVIDIA_API_KEY is not configured.");
  }

  return {
    apiKey,
    baseUrl: process.env.NVIDIA_BASE_URL ?? DEFAULT_BASE_URL,
    model: process.env.NVIDIA_MODEL ?? DEFAULT_MODEL
  };
}

async function requestPlanetJson(messages: ReadonlyArray<ChatMessage>): Promise<PlanetSpec> {
  const { apiKey, baseUrl, model } = getNvidiaConfig();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(`${baseUrl.replace(/\/$/, "")}/chat/completions`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.72,
        max_tokens: 2200,
        stream: false
      }),
      signal: controller.signal
    });

    if (!response.ok) {
      throw new Error(`NVIDIA request failed with status ${response.status}.`);
    }

    const data = (await response.json()) as NvidiaChatCompletionResponse;
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      throw new Error("NVIDIA response did not include message content.");
    }

    return parsePlanetSpecFromModelText(content);
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("NVIDIA request timed out.");
    }

    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

export function isNvidiaConfigured(): boolean {
  return Boolean(process.env.NVIDIA_API_KEY);
}

export async function generatePlanetSpec(prompt: string): Promise<PlanetSpec> {
  return requestPlanetJson([
    { role: "system", content: PLANET_GENERATION_SYSTEM_PROMPT },
    { role: "user", content: prompt }
  ]);
}

export async function evolvePlanetSpec(
  spec: PlanetSpec,
  action: EvolutionAction,
  extraPrompt?: string
): Promise<PlanetSpec> {
  const systemPrompt =
    action === "future"
      ? SIMULATE_1000_YEARS_PROMPT
      : action === "hostile"
        ? MORE_HOSTILE_PROMPT
        : action === "beautiful"
          ? MORE_BEAUTIFUL_PROMPT
          : REMIX_PROMPT;

  const direction =
    action === "remix" && extraPrompt?.trim()
      ? `\n\nUser remix direction:\n${extraPrompt.trim()}`
      : "";

  return requestPlanetJson([
    { role: "system", content: `${PLANET_GENERATION_SYSTEM_PROMPT}\n\n${systemPrompt}` },
    {
      role: "user",
      content: `Current PlanetSpec JSON:\n${JSON.stringify(spec)}${direction}`
    }
  ]);
}
