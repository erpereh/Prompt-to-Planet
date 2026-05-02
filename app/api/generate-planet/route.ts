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

const MISSING_KEY_WARNING = "NVIDIA_API_KEY is not configured. Using local fallback.";

function safeWarning(error: unknown): string {
  if (error instanceof Error) {
    return `NVIDIA generation failed. Using local fallback. ${error.message}`;
  }

  return "NVIDIA generation failed. Using local fallback.";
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
    return jsonResponse({ error: "Request body must be valid JSON." }, 400);
  }

  const parsed = GeneratePlanetRequestSchema.safeParse(payload);

  if (!parsed.success) {
    return jsonResponse({ error: "Invalid generate-planet request payload." }, 400);
  }

  const fallbackPlanet = getFallbackPlanetForRequest(parsed.data);

  if (!isNvidiaConfigured()) {
    return jsonResponse({
      planet: fallbackPlanet,
      source: "fallback",
      warning: MISSING_KEY_WARNING
    });
  }

  try {
    const planet = await getNvidiaPlanet(parsed.data);
    return jsonResponse({ planet, source: "nvidia" });
  } catch (error) {
    try {
      const planet = PlanetSpecSchema.parse(fallbackPlanet);
      return jsonResponse({
        planet,
        source: "fallback",
        warning: safeWarning(error)
      });
    } catch {
      return jsonResponse({ error: "Planet generation failed and no valid fallback was available." }, 502);
    }
  }
}
