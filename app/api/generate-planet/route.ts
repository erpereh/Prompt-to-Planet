import { NextResponse } from "next/server";

import { generatePlanetSpec, evolvePlanetSpec, isNvidiaConfigured } from "@/lib/nvidia";
import {
  GeneratePlanetRequestSchema,
  getFallbackPlanetForRequest,
  type GeneratePlanetRequest
} from "@/lib/generate-planet-request";
import { PlanetSpecSchema } from "@/lib/planet-schema";
import type { PlanetSpec } from "@/types/planet";

type GeneratePlanetResponse =
  | {
      readonly planet: PlanetSpec;
      readonly source: "nvidia" | "fallback";
      readonly warning?: string;
    }
  | {
      readonly error: string;
    };

const MISSING_KEY_WARNING =
  "NVIDIA_API_KEY no está configurada. Usando fallback local.";

function logRouteDev(event: string, details: Record<string, unknown>): void {
  if (process.env.NODE_ENV !== "development") {
    return;
  }

  console.info(`[generate-planet] ${event}`, details);
}

function safeWarning(error: unknown): string {
  if (error instanceof Error) {
    return `La generación con NVIDIA falló. Usando fallback local. ${error.message}`;
  }

  return "La generación con NVIDIA falló. Usando fallback local.";
}

function jsonResponse(body: GeneratePlanetResponse, status = 200): NextResponse<GeneratePlanetResponse> {
  return NextResponse.json(body, { status });
}

async function getNvidiaPlanet(request: GeneratePlanetRequest): Promise<PlanetSpec> {
  if (request.action === "generate") {
    return generatePlanetSpec(request.prompt);
  }

  if (request.action === "remix") {
    return evolvePlanetSpec(request.currentSpec, "remix", request.prompt);
  }

  return evolvePlanetSpec(request.currentSpec, request.action);
}

export async function POST(request: Request): Promise<NextResponse<GeneratePlanetResponse>> {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ error: "El cuerpo de la request debe ser JSON válido." }, 400);
  }

  const parsed = GeneratePlanetRequestSchema.safeParse(payload);

  if (!parsed.success) {
    return jsonResponse({ error: "Payload inválido para generar planeta." }, 400);
  }

  const fallbackPlanet = getFallbackPlanetForRequest(parsed.data);

  if (!isNvidiaConfigured()) {
    logRouteDev("fallback", { source: "fallback", reason: "missing-api-key" });
    return jsonResponse({
      planet: fallbackPlanet,
      source: "fallback",
      warning: MISSING_KEY_WARNING
    });
  }

  try {
    const planet = await getNvidiaPlanet(parsed.data);
    logRouteDev("success", { source: "nvidia", action: parsed.data.action });
    return jsonResponse({ planet, source: "nvidia" });
  } catch (error) {
    try {
      const planet = PlanetSpecSchema.parse(fallbackPlanet);
      logRouteDev("fallback", {
        source: "fallback",
        action: parsed.data.action,
        reason: error instanceof Error ? error.message : "unknown"
      });
      return jsonResponse({
        planet,
        source: "fallback",
        warning: safeWarning(error)
      });
    } catch {
      return jsonResponse({ error: "La generación falló y no hubo fallback local válido." }, 502);
    }
  }
}
