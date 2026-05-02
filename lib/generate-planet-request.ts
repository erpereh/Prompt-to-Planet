import { z } from "zod";

import { pickNextPlanet, pickPlanetForPrompt } from "./planet-presets";
import { PlanetSpecSchema } from "./planet-schema";
import { samplePlanets } from "./sample-planets";
import type { PlanetSpec } from "@/types/planet";

const GenerateRequestSchema = z.object({
  action: z.literal("generate"),
  prompt: z.string().min(1).max(1200)
});

const RemixRequestSchema = z.object({
  action: z.literal("remix"),
  prompt: z.string().max(1200).optional(),
  currentSpec: PlanetSpecSchema
});

const EvolutionRequestSchema = z.object({
  action: z.enum(["hostile", "beautiful", "future"]),
  currentSpec: PlanetSpecSchema
});

export const GeneratePlanetRequestSchema = z.discriminatedUnion("action", [
  GenerateRequestSchema,
  RemixRequestSchema,
  EvolutionRequestSchema
]);

export type GeneratePlanetRequest = z.infer<typeof GeneratePlanetRequestSchema>;

export function getFallbackPlanetForRequest(request: GeneratePlanetRequest): PlanetSpec {
  if (request.action === "generate") {
    return pickPlanetForPrompt(request.prompt);
  }

  if (request.action === "remix") {
    return request.prompt?.trim()
      ? pickPlanetForPrompt(request.prompt)
      : pickNextPlanet(request.currentSpec.seed);
  }

  if (request.action === "hostile") {
    return samplePlanets.find((planet) => planet.type === "volcanic") ?? samplePlanets[0];
  }

  if (request.action === "beautiful") {
    return samplePlanets.find((planet) => planet.type === "jungle") ?? samplePlanets[0];
  }

  return {
    ...request.currentSpec,
    seed: `${request.currentSpec.seed}-future-1000`,
    mood: `${request.currentSpec.mood} tras mil anios`,
    lore: {
      ...request.currentSpec.lore,
      history: `${request.currentSpec.lore.history} Durante los siguientes 1000 anios, la simulacion fallback local empujo este mundo hacia una version mas extrana y erosionada de si mismo.`
    }
  };
}
