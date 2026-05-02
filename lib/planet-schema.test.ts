import { describe, expect, it } from "vitest";

import { samplePlanets } from "./sample-planets";
import { PlanetSpecSchema } from "./planet-schema";
import { findPlanetBySeed } from "./planet-presets";

describe("PlanetSpecSchema", () => {
  it("accepts all local sample planets", () => {
    expect(samplePlanets).toHaveLength(4);

    for (const planet of samplePlanets) {
      expect(() => PlanetSpecSchema.parse(planet)).not.toThrow();
    }
  });

  it("rejects out-of-range numeric values", () => {
    const invalid = {
      ...samplePlanets[0],
      terrain: {
        ...samplePlanets[0].terrain,
        landRatio: 1.4
      },
      habitability: 120
    };

    const result = PlanetSpecSchema.safeParse(invalid);
    expect(result.success).toBe(false);
  });

  it("rejects invalid color strings", () => {
    const invalid = {
      ...samplePlanets[0],
      palette: {
        ...samplePlanets[0].palette,
        primary: "storm green"
      }
    };

    const result = PlanetSpecSchema.safeParse(invalid);
    expect(result.success).toBe(false);
  });

  it("falls back to the first sample planet when seed is unknown", () => {
    expect(findPlanetBySeed("missing-seed")).toEqual(samplePlanets[0]);
  });
});
