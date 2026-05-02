import { describe, expect, it } from "vitest";

import { samplePlanets } from "../../../lib/sample-planets";
import { PlanetSpecSchema } from "../../../lib/planet-schema";

import {
  GeneratePlanetRequestSchema,
  getFallbackPlanetForRequest
} from "../../../lib/generate-planet-request";

describe("generate-planet route helpers", () => {
  it("accepts generate payloads", () => {
    expect(
      GeneratePlanetRequestSchema.safeParse({
        action: "generate",
        prompt: "a crystal ocean world"
      }).success
    ).toBe(true);
  });

  it("accepts evolution payloads with currentSpec", () => {
    for (const action of ["remix", "hostile", "beautiful", "future"] as const) {
      expect(
        GeneratePlanetRequestSchema.safeParse({
          action,
          prompt: action === "remix" ? "more oceanic" : undefined,
          currentSpec: samplePlanets[0]
        }).success
      ).toBe(true);
    }
  });

  it("rejects invalid action payloads", () => {
    expect(
      GeneratePlanetRequestSchema.safeParse({
        action: "hostile"
      }).success
    ).toBe(false);
  });

  it("selects valid fallbacks for supported actions", () => {
    const requests = [
      { action: "generate", prompt: "frozen aurora world" },
      { action: "remix", currentSpec: samplePlanets[0], prompt: "more jungle" },
      { action: "hostile", currentSpec: samplePlanets[0] },
      { action: "beautiful", currentSpec: samplePlanets[0] },
      { action: "future", currentSpec: samplePlanets[0] }
    ] as const;

    for (const request of requests) {
      const fallback = getFallbackPlanetForRequest(request);
      expect(() => PlanetSpecSchema.parse(fallback)).not.toThrow();
    }
  });
});
