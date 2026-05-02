import "server-only";

import {
  MORE_BEAUTIFUL_PROMPT,
  MORE_HOSTILE_PROMPT,
  PLANET_GENERATION_SYSTEM_PROMPT,
  REMIX_PROMPT,
  SIMULATE_1000_YEARS_PROMPT,
  resolveNvidiaRuntimeConfig,
  type NvidiaRuntimeConfig
} from "./nvidia-config";
import { parsePlanetSpecFromModelText } from "./nvidia-json";
import type { PlanetSpec } from "@/types/planet";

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

function logNvidiaDev(event: string, details: Record<string, unknown>): void {
  if (process.env.NODE_ENV !== "development") {
    return;
  }

  console.info(`[nvidia] ${event}`, details);
}

function getNvidiaConfig(): NvidiaRuntimeConfig & { readonly apiKey: string } {
  const config = resolveNvidiaRuntimeConfig();

  for (const warning of config.warnings) {
    logNvidiaDev("config-warning", { warning });
  }

  if (!config.apiKey) {
    throw new Error("NVIDIA_API_KEY no está configurada.");
  }

  return { ...config, apiKey: config.apiKey };
}

async function requestPlanetJson(messages: ReadonlyArray<ChatMessage>): Promise<PlanetSpec> {
  const { apiKey, baseUrl, model, timeoutMs, maxTokens, temperature } = getNvidiaConfig();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  const start = performance.now();

  logNvidiaDev("request-start", {
    model,
    timeoutMs,
    maxTokens,
    temperature
  });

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
        temperature,
        max_tokens: maxTokens,
        stream: false
      }),
      signal: controller.signal
    });

    if (!response.ok) {
      throw new Error(`La request a NVIDIA falló con status ${response.status}.`);
    }

    const data = (await response.json()) as NvidiaChatCompletionResponse;
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      throw new Error("La respuesta de NVIDIA no incluyó contenido.");
    }

    const planet = parsePlanetSpecFromModelText(content);
    logNvidiaDev("request-success", {
      source: "nvidia",
      durationMs: Math.round(performance.now() - start)
    });
    return planet;
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      logNvidiaDev("request-fallback", {
        reason: "timeout",
        durationMs: Math.round(performance.now() - start),
        timeoutMs
      });
      throw new Error("La request a NVIDIA agotó el tiempo de espera.");
    }

    logNvidiaDev("request-fallback", {
      reason: error instanceof Error ? error.message : "unknown",
      durationMs: Math.round(performance.now() - start)
    });
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

export function isNvidiaConfigured(): boolean {
  return Boolean(resolveNvidiaRuntimeConfig().apiKey);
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
